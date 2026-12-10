const buscarDados = async()=>{
 const data = await fetch('http://localhost:3000/api/clientes');
  const clientes = await data.json()
  console.log(clientes)

  return clientes
}




export default
buscarDados

