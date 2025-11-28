import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productosService, type Producto } from "../../services/ecommerce/productos.services";

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        if (!id) return;
        const data = await productosService.obtenerProductoPorId(Number(id));
        setProducto(data);
      } catch (error) {
        console.error("Error al cargar producto:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  if (loading) return <p className="text-center py-5">Cargando...</p>;
  if (!producto) return <p className="text-center py-5">Producto no encontrado</p>;

  return (
    <div className="container py-5">
      <div className="row">

        <div className="col-md-6">
          <img 
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h1>{producto.nombre}</h1>
          <p className="text-muted">{producto.descripcion}</p>
          <span className="badge bg-info text-capitalize">{producto.categoria}</span>
          <h3 className="text-primary mt-3">${producto.precio.toFixed(2)}</h3>

          <button className="btn btn-primary btn-lg mt-4">
            Agregar al carrito
          </button>
        </div>

      </div>
    </div>
  );
}
