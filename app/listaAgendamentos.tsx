
const buscarLancamentos = async()=>{
 const data = await fetch('http://localhost:3000/api/lancamentos');
  const lancamentos = await data.json()
  console.log(lancamentos[0].cliente.nome)

  return lancamentos
}

export default buscarLancamentos