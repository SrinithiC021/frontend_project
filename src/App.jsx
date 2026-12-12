
import './App.css';
import { Route, Routes } from 'react-router-dom';

import Products from './Products.jsx';
import Home from './Home';
import Signup from './Signup';
import Pricing from './Pricing';
import About from './About';
import Support from './Support';
import Header from './Header';

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </>
  );
}

export default App;
