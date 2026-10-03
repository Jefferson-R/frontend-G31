import { Link } from 'react-router-dom';

export default function DeviceCard({ device, onDelete, onEdit }) {

  return (
    <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl shadow flex flex-col justify-between">

      <div>

        <div className="flex justify-between items-start mb-2">

          {/* NOMBRE DEL EQUIPO */}
          <Link
            to={`/devices/${device.id}`}
            className="font-semibold text-lg text-indigo-400 hover:underline"
          >
            {device.name}
          </Link>

          {/* CATEGORÍA */}
          <span className="text-xs bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full">
            {device.category}
          </span>

        </div>


        {/* STOCK */}
        <p className="text-sm text-slate-400">
          Stock:{' '}
          <span className="text-slate-200 font-bold">
            {device.stock}
          </span>{' '}
          un.
        </p>


        {/* PRECIO */}
        <p className="text-sm text-slate-400">
          Precio:{' '}
          <span className="text-emerald-400 font-bold">
            ${device.price}
          </span>
        </p>

      </div>


      {/* BOTONES */}
      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-700">

        {/* VER DETALLE */}
        <Link
          to={`/devices/${device.id}`}
          className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-500 transition"
        >
          Ver detalle
        </Link>


        {/* EDITAR */}
        <button
          onClick={() => onEdit(device)}
          className="text-xs bg-amber-600/80 text-white px-3 py-1.5 rounded hover:bg-amber-600 transition"
        >
          Editar
        </button>


        {/* ELIMINAR */}
        <button
          onClick={() => onDelete(device.id)}
          className="text-xs bg-rose-600/80 text-white px-3 py-1.5 rounded hover:bg-rose-600 transition"
        >
          Eliminar
        </button>

      </div>

    </div>
  );
}