let grafo = {
    nodos: [],
    aristas: []
};

// BFS adaptado
function bfs(inicio, objetivo = null) {
    const ady = {};
    grafo.nodos.forEach(n => ady[n] = []);
    grafo.aristas.forEach(a => {
        ady[a.origen].push(a.destino);
        ady[a.destino].push(a.origen);
    });

    const visitados = new Set([inicio]);
    const cola = [[inicio, [inicio]]];

    while (cola.length > 0) {
        const [nodo, ruta] = cola.shift();
        if (nodo === objetivo) {
            return { ruta, distancia: ruta.length - 1 };
        }
        ady[nodo].forEach(v => {
            if (!visitados.has(v)) {
                visitados.add(v);
                cola.push([v, [...ruta, v]]);
            }
        });
    }
    return { ruta: null, distancia: null };
}

// Función para ejecutar BFS con datos del usuario
function ejecutarBFS() {
    // Leer nodos y aristas desde inputs
    const nodos = document.getElementById('nodosInput').value.split(',').map(n => n.trim());
    const aristasRaw = document.getElementById('aristasInput').value.split(';').map(a => a.trim());

    const aristas = aristasRaw.map(a => {
        const [origen, destino] = a.split(',').map(n => n.trim());
        if (!nodos.includes(origen) || !nodos.includes(destino)) {
            alert(`Error: ambos nodos de la arista deben existir en el grafo (${origen},${destino})`);
        }
        return { origen, destino };
    });

    grafo.nodos = nodos;
    grafo.aristas = aristas;

    const inicio = document.getElementById('inicioInput').value.trim();
    const objetivo = document.getElementById('objetivoInput').value.trim() || null;

    if (!nodos.includes(inicio)) {
        alert('El nodo de inicio no existe en el grafo.');
        return;
    }
    if (objetivo && !nodos.includes(objetivo)) {
        alert('El nodo objetivo no existe en el grafo.');
        return;
    }

    const resultado = bfs(inicio, objetivo);
    let output = `Ruta BFS: ${resultado.ruta ? resultado.ruta.join(' → ') : 'No encontrada'}\n`;
    output += `Distancia: ${resultado.distancia ?? '∞'} saltos`;
    document.getElementById('bfsResultado').textContent = output;
}

