import './Design/App.css';
import Hai from './pages/about';
import Contact from './pages/contact';
import Home from './pages/home';
import NavbarContent from './component/nav';
import { Route, Routes } from 'react-router-dom';
import Displayfooter from './component/footer';

function App() {
  return (
    <div className="app">
      <NavbarContent />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Hai />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Displayfooter />
    </div>
  );
}

export default App;
