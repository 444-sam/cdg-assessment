import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Wizard from './pages/Wizard';
import Shortlist from './pages/Shortlist';

import CarDetails from './pages/CarDetails';

function App() {
  return (
    <Router>
      <Navbar />
      <Toaster position="bottom-center" toastOptions={{ style: { background: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0' } }} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/car/:id" element={<CarDetails />} />
          <Route path="/wizard" element={<div className="container py-8"><Wizard /></div>} />
          <Route path="/shortlist" element={<div className="container py-8"><Shortlist /></div>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
