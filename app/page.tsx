import { Suspense } from "react";
import buscarDados from "./listaClientes";

import Header from "./_components/Header/page";
import TabelaLancamentos from "./_components/TabelaLancamentos/page";
import buscarLancamentos from "./listaAgendamentos";


 async function  Listar() {
   const clientes = await buscarDados()
    const lancamentos = await buscarLancamentos()
    console.log(lancamentos)

    return(
  <>
 
    <div className=" grid grid-cols-2 gap-10 p-10">
    
<ul className="text-white ">
  {clientes.map((c)=>(
    <li className="p-2" key={c.id}>{c.nome}</li>
  ))}
</ul>
 
      {/* {lancamentos.map((a)=>(
        
          <TabelaLancamentos key={a.id} nome={a.cliente.nome} descricao={a.descricao} apelido={a.apelido} valor={a.valor} pago={a.pago}/>
      ))} */}
    </div>
  </>
    )
 }

export default function Home() {

  return (
    <div className="flex flex-col bg-gray-950 w-full h-screen gap-10">
     <Header/>
      
     <Suspense fallback={<p>carregando...</p>}>
<Listar/>
     </Suspense>
     <section>
  
     </section>
    </div>
  );
}
