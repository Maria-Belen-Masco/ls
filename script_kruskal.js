function kruskal() {
    const aristasOrdenadas = [...grafo.aristas].sort((a, b) => a.peso - b.peso);
    const padre = {};
    grafo.nodos.forEach(n => padre[n] = n);

    function find(n) {
        if (padre[n] !== n) padre[n] = find(padre[n]);
        return padre[n];
    }

    function union(u, v) {
        const ru = find(u), rv = find(v);
        if (ru !== rv) {
            padre[rv] = ru;
            return true;
        }
        return false;
    }

    const mst = [];
    let costo = 0;
    for (const a of aristasOrdenadas) {
        if (union(a.origen, a.destino)) {
            mst.push(a);
            costo += a.peso;
        }
    }
    return { mst, costo };
}

function ejecutarKruskal() {
    const resultado = kruskal();
    let output = "Árbol de Expansión Mínima (Kruskal):\n";
    resultado.mst.forEach((a, i) => {
        output += `${i + 1}° ${a.origen}-${a.destino} (${a.peso})\n`;
    });
    output += `Costo total: ${resultado.costo}`;
    document.getElementById('kruskalResultado').textContent = output;
    mostrarGrafo(resultado.mst);
}
