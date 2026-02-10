import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Header from './components/Header/Header';
import ProductListing from './ProductListing';
import Home from './Home'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:category/*" element={<ProductListing />}/>
      </Routes>
    </BrowserRouter>

  )
}

export default App