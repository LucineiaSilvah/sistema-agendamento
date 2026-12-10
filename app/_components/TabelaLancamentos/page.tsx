

export default function TabelaAgendamento({nome,descricao,apelido,valor,pago}) {
  return (
    <div className="flex gap-10 justify-content-between text-white  p-4 bg-gray-800 rounded-lg justify-content-between h-full">
        <div className=" text-3xl">
           R$ {valor}
        </div>
        <div>
            <p>{nome} : {apelido}</p>
            <p>{descricao}</p>
        </div>
        <div className="flex justify-content-center items-center gap-6">
          
                <p className="bg-gray-600 w-30 rounded-full text-center">{pago}</p>
            <select name="status" id="">
                <option className="text-red-600 bg-black" value="pendente">pendente</option>
                <option className="text-green-600 bg-black" value="pago">pago</option>
                <option className="text-orange-600 bg-black" value="parcialmente">parcialmente pago</option>
            </select>
        </div>
    </div>
  )
}
