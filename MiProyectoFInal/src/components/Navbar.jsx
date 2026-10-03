import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-slate-800 border-b border-slate-700 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <span className="font-bold text-lg text-indigo-400">💻 TechInventory MS</span>
        <div className="space-x-6">
          <Link to="/" className="hover:text-indigo-400 transition">Inicio</Link>
          <Link to="/devices" className="hover:text-indigo-400 transition">Inventario (CRUD)</Link>
        </div>
      </div>
    </nav>
  );
}