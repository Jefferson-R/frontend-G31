import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DevicesPage from './pages/DevicesPage';
import DeviceDetailPage from './pages/DeviceDetailPage';

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">

        <Navbar />

        <main className="container mx-auto px-4 py-8 flex-1">

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/devices" element={<DevicesPage />} />
            <Route path="/devices/:id" element={<DeviceDetailPage />} />
          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;