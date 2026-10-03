const API_URL =
  'https://apibox.vercel.app/1gb3WtHJatGSQNdtdCM0vdJKs6cll0iu/api/devices';


// ===============================
// GET - OBTENER TODOS
// ===============================
export const getDevices = async () => {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Error al obtener los equipos');
  }

  const data = await response.json();

  return data;
};


// ===============================
// POST - CREAR
// ===============================
export const createDevice = async (deviceData) => {

  const response = await fetch(API_URL, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify(deviceData),
  });

  if (!response.ok) {
    throw new Error('Error al crear el equipo');
  }

  const data = await response.json();

  return data;
};


// ===============================
// PUT - ACTUALIZAR
// ===============================
export const updateDevice = async (id, deviceData) => {

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify(deviceData),
  });

  if (!response.ok) {
    throw new Error('Error al actualizar el equipo');
  }

  const data = await response.json();

  return data;
};


// ===============================
// DELETE - ELIMINAR
// ===============================
export const deleteDevice = async (id) => {

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Error al eliminar el equipo');
  }

  const data = await response.json();

  return data;
};