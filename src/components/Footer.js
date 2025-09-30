import React from 'react';
import './Footer.css';
export default function Footer(){
  return (
    <footer className='site-footer'>
      <div className='f-inner'>
        <div className='f-col'>
          <div className='logo'>ShopFlow</div>
          <p className='muted'>Modern ecommerce front inspired by sleek corporate pages.</p>
        </div>
        <div className='f-col links'>
          <a href='/products'>Products</a>
          <a href='/innovatives'>Innovatives</a>
          <a href='/careers'>Careers</a>
          <a href='/contact'>Contact</a>
        </div>
        <div className='f-col'>
          <div className='muted'>Follow</div>
          <div className='socials'>
            <a href='#'>Twitter</a>
            <a href='#'>LinkedIn</a>
            <a href='#'>GitHub</a>
          </div>
        </div>
      </div>
      <div className='copy'>© {new Date().getFullYear()} ShopFlow</div>
    </footer>
  );
}
