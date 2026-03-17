// Grafo vacío al inicio
const grafo = {
    nodos: [],
    aristas: []
};

// Mostrar info
function actualizarInfo() {
    const info = document.getElementById("grafoInfo");
    if (grafo.nodos.length === 0) {
        info.innerHTML = "<p>No hay nodos ni aristas. Agregue datos.</p>";
        return;
    }
    info.innerHTML = `
        <p><strong>Nodos:</strong> ${grafo.nodos.join(', ')}</p>
        <p><strong>Aristas:</strong></p>
        <ul>${grafo.aristas.map(a => `<li>${a.origen}-${a.destino} (${a.peso})</li>`).join('')}</ul>
    `;
}
actualizarInfo();

// Agregar nodo
function agregarNodo() {
    const nuevo = document.getElementById("nuevoNodo").value.trim().toUpperCase();
    if (nuevo && !grafo.nodos.includes(nuevo)) {
        grafo.nodos.push(nuevo);
        actualizarInfo();
        mostrarGrafo();
    } else {
        alert("Nodo inválido o ya existe");
    }
    document.getElementById("nuevoNodo").value = "";
}

// Agregar arista
function agregarArista() {
    const origen = document.getElementById("origen").value.trim().toUpperCase();
    const destino = document.getElementById("destino").value.trim().toUpperCase();
    const peso = parseInt(document.getElementById("peso").value);

    if (!grafo.nodos.includes(origen) || !grafo.nodos.includes(destino)) {
        alert("Ambos nodos deben existir en el grafo");
        return;
    }
    if (isNaN(peso) || peso <= 0) {
        alert("El peso debe ser un número positivo");
        return;
    }

    grafo.aristas.push({ origen, destino, peso });
    actualizarInfo();
    mostrarGrafo();

    document.getElementById("origen").value = "";
    document.getElementById("destino").value = "";
    document.getElementById("peso").value = "";
}

// Dibujar grafo
function mostrarGrafo(mst = []) {
    const width = 800;
    const height = 500;
    const svg = d3.select('#networkGraph')
        .html('')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    if (grafo.nodos.length === 0) return;

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 200;
    const nodePositions = {};

    grafo.nodos.forEach((nodo, i) => {
        const angle = (2 * Math.PI * i) / grafo.nodos.length;
        nodePositions[nodo] = {
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        };
    });

    svg.selectAll('.edge')
        .data(grafo.aristas)
        .enter()
        .append('line')
        .attr('x1', d => nodePositions[d.origen].x)
        .attr('y1', d => nodePositions[d.origen].y)
        .attr('x2', d => nodePositions[d.destino].x)
        .attr('y2', d => nodePositions[d.destino].y)
        .attr('stroke', d =>
            mst.find(a =>
                (a.origen === d.origen && a.destino === d.destino) ||
                (a.origen === d.destino && a.destino === d.origen)
            ) ? 'green' : '#999'
        )
        .attr('stroke-width', 3);

    svg.selectAll('.weight')
        .data(grafo.aristas)
        .enter()
        .append('text')
        .attr('x', d => (nodePositions[d.origen].x + nodePositions[d.destino].x) / 2)
        .attr('y', d => (nodePositions[d.origen].y + nodePositions[d.destino].y) / 2)
        .attr('text-anchor', 'middle')
        .attr('dy', '-0.3em')
        .attr('fill', '#e74c3c')
        .attr('font-weight', 'bold')
        .text(d => d.peso);

    svg.selectAll('.node')
        .data(grafo.nodos)
        .enter()
        .append('circle')
        .attr('cx', d => nodePositions[d].x)
        .attr('cy', d => nodePositions[d].y)
        .attr('r', 20)
        .attr('fill', '#3498db')
        .attr('stroke', '#2980b9')
        .attr('stroke-width', 2);

    svg.selectAll('.label')
        .data(grafo.nodos)
        .enter()
        .append('text')
        .attr('x', d => nodePositions[d].x)
        .attr('y', d => nodePositions[d].y)
        .attr('text-anchor', 'middle')
        .attr('dy', '.3em')
        .attr('fill', 'white')
        .attr('font-weight', 'bold')
        .text(d => d);
}
