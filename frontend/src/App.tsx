import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.js';
import Services from './pages/Services.js';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
