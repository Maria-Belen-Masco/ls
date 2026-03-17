function prim() {
    const ady = {};
    grafo.nodos.forEach(n => ady[n] = []);
    grafo.aristas.forEach(a => {
        ady[a.origen].push({ destino: a.destino, peso: a.peso });
        ady[a.destino].push({ destino: a.origen, peso: a.peso });
    });

    const visitados = new Set();
    const mst = [];
    let costo = 0;

    const inicio = grafo.nodos[0];
    visitados.add(inicio);
    let candidatos = [...ady[inicio]];

    while (candidatos.length > 0 && mst.length < grafo.nodos.length - 1) {
        candidatos.sort((a, b) => a.peso - b.peso);
        const arista = candidatos.shift();
        if (!visitados.has(arista.destino)) {
            visitados.add(arista.destino);
            mst.push({ origen: arista.origen ?? inicio, destino: arista.destino, peso: arista.peso });
            costo += arista.peso;
            ady[arista.destino].forEach(v => {
                if (!visitados.has(v.destino)) {
                    candidatos.push({ origen: arista.destino, destino: v.destino, peso: v.peso });
                }
            });
        }
    }
    return { mst, costo };
}

function compararAlgoritmos() {
    const k = kruskal();
    const p = prim();

    let output = "🌳 Kruskal:\n";
    k.mst.forEach((a, i) => output += `${i + 1}° ${a.origen}-${a.destino} (${a.peso})\n`);
    output += `Costo total: ${k.costo}\n\n`;

    output += "🌲 Prim:\n";
    p.mst.forEach((a, i) => output += `${i + 1}° ${a.origen}-${a.destino} (${a.peso})\n`);
    output += `Costo total: ${p.costo}`;

    document.getElementById("comparisonResults").textContent = output;
    mostrarComparacion(k.mst, p.mst);
}

function mostrarComparacion(mstK, mstP) {
    const width = 800, height = 500;
    const svg = d3.select('#networkGraph').html('')
        .append('svg').attr('width', width).attr('height', height);

    const centerX = width / 2, centerY = height / 2, radius = 200;
    const nodePositions = {};
    grafo.nodos.forEach((n, i) => {
        const angle = (2 * Math.PI * i) / grafo.nodos.length;
        nodePositions[n] = { x: centerX + radius * Math.cos(angle), y: centerY + radius * Math.sin(angle) };
    });

    svg.selectAll('.edge')
        .data(grafo.aristas)
        .enter()
        .append('line')
        .attr('x1', d => nodePositions[d.origen].x)
        .attr('y1', d => nodePositions[d.origen].y)
        .attr('x2', d => nodePositions[d.destino].x)
        .attr('y2', d => nodePositions[d.destino].y)
        .attr('stroke', d => {
            const enK = mstK.find(a =>
                (a.origen === d.origen && a.destino === d.destino) ||
                (a.origen === d.destino && a.destino === d.origen));
            const enP = mstP.find(a =>
                (a.origen === d.origen && a.destino === d.destino) ||
                (a.origen === d.destino && a.destino === d.origen));
            if (enK && enP) return 'blue';
            if (enK) return 'green';
            if (enP) return 'orange';
            return '#999';
        })
        .attr('stroke-width', 3);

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

