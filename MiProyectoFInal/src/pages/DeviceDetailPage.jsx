import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function DeviceDetailPage() {

  const { id } = useParams();

  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {

    const loadDevice = async () => {

      try {

        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://apibox.vercel.app/1gb3WtHJatGSQNdtdCM0vdJKs6cll0iu/api/devices/${id}`
        );

        if (!response.ok) {
          throw new Error('No se pudo obtener el equipo');
        }

        const data = await response.json();

        setDevice(data);

      } catch (error) {

        console.log(error);
        setError('Error al cargar los detalles del equipo');

      } finally {

        setLoading(false);

      }

    };


    loadDevice();

  }, [id]);


  // CARGANDO
  if (loading) {
    return (
      <div className="max-w-md mx-auto bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg">
        <p className="text-blue-400">
          Cargando equipo...
        </p>
      </div>
    );
  }


  // ERROR
  if (error) {
    return (
      <div className="max-w-md mx-auto bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg">

        <p className="text-red-400 mb-6">
          {error}
        </p>

        <Link
          to="/devices"
          className="text-indigo-400 hover:underline text-sm font-medium"
        >
          ← Volver al inventario
        </Link>

      </div>
    );
  }


  // DETALLE DEL EQUIPO
  return (

    <div className="max-w-md mx-auto bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg">

      <h2 className="text-2xl font-bold mb-4 text-indigo-300">
        Detalles del Equipo
      </h2>


      {device ? (

        <div className="space-y-3 text-slate-300 mb-6">

          <p>
            <strong className="text-white">
              ID:
            </strong>{' '}
            {device.id}
          </p>

          <p>
            <strong className="text-white">
              Nombre:
            </strong>{' '}
            {device.name}
          </p>

          <p>
            <strong className="text-white">
              Categoría:
            </strong>{' '}
            {device.category}
          </p>

          <p>
            <strong className="text-white">
              Stock:
            </strong>{' '}
            {device.stock} unidades
          </p>

          <p>
            <strong className="text-white">
              Precio:
            </strong>{' '}
            ${device.price}
          </p>

        </div>

      ) : (

        <p className="text-slate-400 mb-6">
          No se encontró el equipo.
        </p>

      )}


      <Link
        to="/devices"
        className="text-indigo-400 hover:underline text-sm font-medium"
      >
        ← Volver al inventario
      </Link>

    </div>

  );
}