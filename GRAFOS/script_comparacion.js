        function prim(){
            const ady={}, pesos={};
            grafo.nodos.forEach(n=>ady[n]=[]);
            grafo.aristas.forEach(a=>{
                ady[a.origen].push(a.destino);
                ady[a.destino].push(a.origen);
                pesos[`${a.origen}-${a.destino}`]=a.peso;
                pesos[`${a.destino}-${a.origen}`]=a.peso;
            });
            const visit=new Set(), mst=[], heap=[];
            let costo=0, start=grafo.nodos[0];
            visit.add(start);
            ady[start].forEach(v=>heap.push({peso:pesos[`${start}-${v}`],origen:start,destino:v}));
            while(heap.length && visit.size<grafo.nodos.length){
                heap.sort((a,b)=>a.peso-b.peso);
                const e=heap.shift();
                if(!visit.has(e.destino)){
                    visit.add(e.destino); mst.push(e); costo+=e.peso;
                    ady[e.destino].forEach(v=>{
                        if(!visit.has(v)) heap.push({peso:pesos[`${e.destino}-${v}`],origen:e.destino,destino:v});
                    });
                }
            }
            return {mst,costoTotal:costo};
        }

        function compararAlgoritmos(){
            const k=kruskal(), p=prim();
            let o1="Kruskal:\n"; k.mst.forEach(a=>o1+=`${a.origen}-${a.destino} (${a.peso})\n`);o1+=`Costo=${k.costoTotal}`;
            let o2="Prim:\n"; p.mst.forEach(a=>o2+=`${a.origen}-${a.destino} (${a.peso})\n`);o2+=`Costo=${p.costoTotal}`;
            document.getElementById('kruskalComparison').textContent=o1;
            document.getElementById('primComparison').textContent=o2;
        }
