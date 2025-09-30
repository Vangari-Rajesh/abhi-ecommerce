import React, {useState,useEffect} from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar(){
  const [scrolled,setScrolled]=useState(false);
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>40);
    window.addEventListener('scroll',onScroll);
    return ()=>window.removeEventListener('scroll',onScroll);
  },[]);
  return (
    <header className={`header ${scrolled?'scrolled':''}`}>
      <div className='nav-inner'>
        <div className='brand'><NavLink to='/'>ShopFlow</NavLink></div>
        <nav className={`nav ${open ? 'open':''}`}>
          <NavLink to='/' end className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Home</NavLink>
          <NavLink to='/products' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Products</NavLink>
          <NavLink to='/solutions' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Solutions</NavLink>
          <NavLink to='/innovatives' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Innovatives</NavLink>
          <NavLink to='/careers' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Careers</NavLink>
          <NavLink to='/sales' className={({isActive})=>isActive ? 'active' : ''} onClick={()=>setOpen(false)}>Sales</NavLink>
       <NavLink to='/support' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Support</NavLink>
          <NavLink to='/contact' className={({isActive})=>isActive?'active':''} onClick={()=>setOpen(false)}>Contact</NavLink>
        </nav>
        <button className='burger' onClick={()=>setOpen(!open)} aria-label='menu'>
          <span/><span/><span/>
        </button>
      </div>
    </header>
  );
}
