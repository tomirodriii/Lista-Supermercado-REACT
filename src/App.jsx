import { useState } from 'react'
import Item from './item'
import './App.css'

function App() {
  const [id, setId] = useState(0)
  const [producto, setProducto] = useState({
    id: 0,
    nombre: '',
    precio: 0,
    categoria: 'Cereales',
    comprado: false,
  })
  const [lista, setLista] = useState([])
  const [total, setTotal] = useState(0)

  const EliminarProd = (id) => {
    setLista(lista.filter((producto) => producto.id !== id))
  }

  const ComprarProd = (id) => {
    setLista(
      lista.map((prod) =>
        prod.id === id ? { ...prod, comprado: true } : prod
      )
    )
  setTotal(

    
  )
  }

  const Cambiar = (e) => {
    setProducto({ ...producto, [e.target.name]: e.target.value })
  }

  const AgregarProd = (e) => {
    e.preventDefault()
    const nuevoProducto = {
      id: id,
      nombre: producto.nombre,
      precio: parseFloat(producto.precio),
      categoria: producto.categoria,
      comprado: false,
    }

    setLista([...lista, nuevoProducto])
    setId(id + 1)
    setProducto({
      id: 0,
      nombre: '',
      precio: 0,
      categoria: 'Cereales',
      comprado: false,
    })
  }

  const precios = lista.filter(p => p.comprado).map(p => p.precio)
  let total = 0
  for (let i = 0; i < precios.length; i++) {
    total += precios[i]
  }
console.log('Lista actual:', lista) 
  return (
    <div id="Todo">
      <h1>Lista de Supermercado:</h1>

      <div className="contenedor">
        <div className="card form-card">
          <h2>Agregar Producto :</h2>
          <form onSubmit={AgregarProd}>
            <div>
              <h3>Nombre del producto:</h3>
              <input type="text" name="nombre" value={producto.nombre} placeholder="Ingrese el nombre del Producto" onChange={Cambiar}/>
            </div>

            <div>
              <h3>Precio del producto: ($):</h3>
              <input type="number" name="precio" value={producto.precio} placeholder="Ingrese un precio" onChange={Cambiar}/>
            </div>

            <div>
              <h3>Categoria del producto:</h3>
              <select name="categoria" value={producto.categoria} onChange={Cambiar}>
                <option value="Cereales">Cereales</option>
                <option value="Liquidos">Líquidos</option>
                <option value="Enlatados">Enlatados</option>
                <option value="Carnes">Carnes</option>
              </select>
            </div>

            <button type="submit">Agregar</button>
          </form>
        </div>

        <div className="divisor"></div>

        <div className="card lista-card">
          <h2>Productos pendientes:</h2>
          {lista
            .filter((p) => !p.comprado).map((p) => (
              <Item key={p.id} producto={p} EliminarProd={EliminarProd} ComprarProd={ComprarProd}/>
            ))}

          <h2>Productos comprados:</h2>
          {lista
            .filter((p) => p.comprado).map((p) => (
              <Item key={p.id} producto={p} EliminarProd={EliminarProd} ComprarProd={ComprarProd}/>
            ))}

          <div className="total">
            <h2>Total de la compra: ${total}</h2>
          </div>
        </div>
      </div>
    </div>
  )
  
}

export default App
