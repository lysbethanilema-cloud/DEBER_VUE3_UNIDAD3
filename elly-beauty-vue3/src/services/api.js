const API_URL = import.meta.env.VITE_API_URL

export async function obtenerProductos(signal) {
const respuesta = await fetch(`${API_URL}/productos`, { signal })

  if (!respuesta.ok) {
    throw new Error('Error al obtener los productos')
  }

  const datos = await respuesta.json()

  return datos.map(producto => ({
    id: producto.id,
    title: producto.nombre,
    price: producto.precio,
    thumbnail: producto.imagen
      ? `${API_URL}/uploads/${producto.imagen}`
      : '',
    description: producto.descripcion || 'Producto de maquillaje'
  }))
}
