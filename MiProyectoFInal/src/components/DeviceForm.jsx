import { useState, useEffect } from 'react';

export default function DeviceForm({ onSave, editingDevice, cancelEdit }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laptop');
  const [stock, setStock] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (editingDevice) {
      setName(editingDevice.name);
      setCategory(editingDevice.category);
      setStock(editingDevice.stock);
      setPrice(editingDevice.price);
    } else {
      setName('');
      setCategory('Laptop');
      setStock('');
      setPrice('');
    }
  }, [editingDevice]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || stock === '' || price === '') return;
    
    onSave({
      name,
      category,
      stock: Number(stock),
      price: Number(price)
    });

    setName('');
    setCategory('Laptop');
    setStock('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm text-slate-300 mb-1">Nombre del Equipo</label>
        <input
          type="text"
          placeholder="Ej. Teclado Mecánico RGB"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 px-3 py-2 rounded text-white focus:outline-none focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm text-slate-300 mb-1">Categoría</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 px-3 py-2 rounded text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="Laptop">Laptop</option>
          <option value="Monitor">Monitor</option>
          <option value="Periférico">Periférico</option>
          <option value="Componente">Componente</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-slate-300 mb-1">Stock disponible</label>
        <input
          type="number"
          placeholder="Ej. 10"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 px-3 py-2 rounded text-white focus:outline-none focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm text-slate-300 mb-1">Precio Unitario ($)</label>
        <input
          type="number"
          placeholder="Ej. 150"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 px-3 py-2 rounded text-white focus:outline-none focus:border-indigo-500"
          required
        />
      </div>

      <div className="sm:col-span-2 flex gap-3 mt-2">
        <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded font-medium hover:bg-indigo-500 transition">
          {editingDevice ? 'Actualizar Equipo' : 'Registrar Equipo'}
        </button>
        {editingDevice && (
          <button type="button" onClick={cancelEdit} className="bg-slate-700 px-4 py-2 rounded hover:bg-slate-600 transition">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}