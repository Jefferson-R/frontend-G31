import { useState, useEffect } from 'react';

import DeviceForm from '../components/DeviceForm';
import DeviceCard from '../components/DeviceCard';

import {
  getDevices,
  createDevice,
  updateDevice,
  deleteDevice
} from '../services/devicesService';


function DevicesPage() {

  // Lista de equipos
  const [devices, setDevices] = useState([]);

  // Estado de carga
  const [loading, setLoading] = useState(false);

  // Estado para errores
  const [error, setError] = useState(null);

  // Equipo que estamos editando
  const [editingDevice, setEditingDevice] = useState(null);


  // ==========================================
  // READ - OBTENER EQUIPOS DE APIBOX
  // ==========================================

  useEffect(() => {

    const loadDevices = async () => {

      try {

        setLoading(true);
        setError(null);

        const data = await getDevices();

        setDevices(data);

      } catch (error) {

        console.log(error);

        setError('Error al cargar los equipos');

      } finally {

        setLoading(false);

      }

    };

    loadDevices();

  }, []);


  // ==========================================
  // CREATE / UPDATE
  // ==========================================

  const handleSaveDevice = async (deviceData) => {

    try {

      setLoading(true);
      setError(null);


      // =========================
      // EDITAR
      // =========================

      if (editingDevice) {

        await updateDevice(
          editingDevice.id,
          deviceData
        );

        // Dejamos de editar
        setEditingDevice(null);

      } else {

        // =========================
        // CREAR
        // =========================

        await createDevice(deviceData);

      }


      // ==========================================
      // VOLVER A CONSULTAR APIBOX
      // ==========================================

      const updatedDevices = await getDevices();

      setDevices(updatedDevices);


    } catch (error) {

      console.log(error);

      setError('Error al guardar el equipo');

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // SELECCIONAR EQUIPO PARA EDITAR
  // ==========================================

  const handleEdit = (device) => {

    setEditingDevice(device);

  };


  // ==========================================
  // DELETE - ELIMINAR
  // ==========================================

  const handleDelete = async (id) => {

    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este equipo?'
    );


    if (!confirmar) {
      return;
    }


    try {

      setLoading(true);
      setError(null);

      // Eliminamos en APIBox
      await deleteDevice(id);


      // Volvemos a consultar APIBox
      const updatedDevices = await getDevices();

      // Actualizamos la pantalla
      setDevices(updatedDevices);


    } catch (error) {

      console.log(error);

      setError('Error al eliminar el equipo');

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // INTERFAZ
  // ==========================================

  return (

    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Inventario de equipos
      </h1>


      {/* FORMULARIO */}
      <DeviceForm
        onSave={handleSaveDevice}
        editingDevice={editingDevice}
      />


      {/* CARGANDO */}
      {loading && (

        <p className="mt-4 text-blue-400">
          Procesando...
        </p>

      )}


      {/* ERROR */}
      {error && (

        <p className="mt-4 text-red-500">
          {error}
        </p>

      )}


      {/* LISTA DE EQUIPOS */}
      <div className="grid gap-4 mt-6">

        {devices.map((device) => (

          <DeviceCard
            key={device.id}
            device={device}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        ))}

      </div>

    </div>

  );

}


export default DevicesPage;