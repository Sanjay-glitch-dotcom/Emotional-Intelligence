import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ConversationPage from './pages/ConversationPage';
import SimulatorPage from './pages/SimulatorPage';
import Learn from './pages/Learn';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conversation" element={<ConversationPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
        <Route path="/learn" element={<Learn />} />
      </Routes>
    </BrowserRouter>
  );
}
