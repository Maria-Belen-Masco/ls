function dfs(inicio, objetivo = null) {
    const ady = {};
    grafo.nodos.forEach(n => ady[n] = []);
    grafo.aristas.forEach(a => {
        ady[a.origen].push(a.destino);
        ady[a.destino].push(a.origen);
    });

    const visitados = new Set();
    const recorrido = [];
    const stack = [inicio];

    while (stack.length > 0) {
        const nodo = stack.pop();
        if (!visitados.has(nodo)) {
            visitados.add(nodo);
            recorrido.push(nodo);

            if (nodo === objetivo) break;

            ady[nodo].sort().reverse().forEach(vecino => {
                if (!visitados.has(vecino)) stack.push(vecino);
            });
        }
    }
    return { recorrido, existe: objetivo ? visitados.has(objetivo) : false };
}

function ejecutarDFS() {
    const resultado = dfs('A', 'G');
    let output = `Recorrido DFS: ${resultado.recorrido.join(' → ')}\n`;
    output += `¿Existe camino A-G?: ${resultado.existe ? 'SÍ' : 'NO'}`;
    document.getElementById('dfsResultado').textContent = output;
    mostrarGrafo();
}
