import React, {useEffect} from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Solutions from './pages/Solutions';
import Innovatives from './pages/Innovatives';
import Careers from './pages/Careers';
import Sales from './pages/Sales';
import Contact from './pages/Contact';
import Support from './pages/Support';
import './App.css';

export default function App(){
  useEffect(()=>{ AOS.init({duration:700, once:true}); },[]);
  return (
    <BrowserRouter>
      <div className='app'>
        <Navbar />
        <main className='main'>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/products' element={<Products/>} />
            <Route path='/solutions' element={<Solutions/>} />
            <Route path='/innovatives' element={<Innovatives/>} />
            <Route path='/careers' element={<Careers/>} />
            <Route path='/sales' element={<Sales/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/support' element={<Support/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
