function Item({ producto, EliminarProd, ComprarProd }) {
  return (
    <div className="producto">
      <div className="id">Id: {producto.id}</div>
      <div className="nombre">Nombre: {producto.nombre}</div>
      <div className="precio">Precio: {producto.precio}</div>
      <div className="categoria">Categoria: {producto.categoria}</div>
      <div className="Estado">
        Estado: {producto.comprado ? 'Comprado' : 'Pendiente'}
      </div>

      <button className="boton" onClick={() => EliminarProd(producto.id)}>
        Eliminar
      </button>

      {!producto.comprado && (
        <button className="boton" onClick={() => ComprarProd(producto.id)}>
          Comprar
        </button>
      )}
    </div>
  )
}

export default Item
