const grafo = {
    nodos: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
    aristas: [
        { origen: 'A', destino: 'B', peso: 4 },
        { origen: 'A', destino: 'C', peso: 3 },
        { origen: 'B', destino: 'C', peso: 1 },
        { origen: 'B', destino: 'D', peso: 2 },
        { origen: 'C', destino: 'D', peso: 4 },
        { origen: 'C', destino: 'E', peso: 5 },
        { origen: 'D', destino: 'E', peso: 1 },
        { origen: 'D', destino: 'F', peso: 6 },
        { origen: 'E', destino: 'F', peso: 2 },
        { origen: 'E', destino: 'G', peso: 3 },
        { origen: 'F', destino: 'G', peso: 4 }
    ]
};

let posiciones = {};
let svg;

function mostrarGrafo() {
    document.getElementById('networkGraph').innerHTML = '';
    const width = 800, height = 500;
    svg = d3.select('#networkGraph').append('svg').attr('width', width).attr('height', height);
    const centerX = width/2, centerY = height/2, radius = 200;
    posiciones = {};
    grafo.nodos.forEach((n,i) => {
        const angle = (2*Math.PI*i)/grafo.nodos.length;
        posiciones[n] = { x:centerX+radius*Math.cos(angle), y:centerY+radius*Math.sin(angle)};
    });
    svg.selectAll('line').data(grafo.aristas).enter().append('line')
        .attr('class','edge')
        .attr('x1',d=>posiciones[d.origen].x).attr('y1',d=>posiciones[d.origen].y)
        .attr('x2',d=>posiciones[d.destino].x).attr('y2',d=>posiciones[d.destino].y)
        .attr('stroke','#888').attr('stroke-width',2);
    svg.selectAll('circle').data(grafo.nodos).enter().append('circle')
        .attr('class','node')
        .attr('cx',d=>posiciones[d].x).attr('cy',d=>posiciones[d].y)
        .attr('r',25).attr('fill','#3498db').attr('stroke','#2c3e50').attr('stroke-width',3);
    svg.selectAll('text').data(grafo.nodos).enter().append('text')
        .attr('x',d=>posiciones[d].x).attr('y',d=>posiciones[d].y)
        .attr('text-anchor','middle').attr('dy','.35em')
        .attr('fill','white').attr('font-size','16px').style('font-weight','bold').text(d=>d);
}

function resaltar(nodos=[], aristas=[]) {
    svg.selectAll('.node').attr('fill','#3498db');
    svg.selectAll('.edge').attr('stroke','#888').attr('stroke-width',2);
    svg.selectAll('.node').filter(d=>nodos.includes(d)).attr('fill','#f39c12');
    svg.selectAll('.edge').filter(d=>aristas.some(a=>(a.origen===d.origen && a.destino===d.destino)||(a.origen===d.destino && a.destino===d.origen)))
        .attr('stroke','#e74c3c').attr('stroke-width',4);
}
