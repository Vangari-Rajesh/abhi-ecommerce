import React from 'react';
import './Home.css';
export default function Home(){
  return (
    <div className='home-page'>
      <section className='hero' style={{backgroundImage:'linear-gradient(rgba(3,7,18,0.35),rgba(3,7,18,0.35)), url(https://images.unsplash.com/photo-1529335620791-2d8a5a2f9b0b?auto=format&fit=crop&w=1600&q=60)'}} data-aos='fade-up'>
        <div className='hero-inner'>
          <h1>Engineering modern shopping experiences</h1>
          <p>Design-led products, robust checkout and intelligent operations.</p>
          <div className='cta'>
            <a className='btn primary' href='/products'>Explore products</a>
            <a className='btn ghost' href='/innovatives'>Innovatives</a>
          </div>
        </div>
      </section>

      <section className='about' data-aos='fade-up'>
        <div className='split'>
          <div className='text'>
            <h2>About ShopFlow</h2>
            <p>We blend human-centered design with scalable engineering to build delightful online shopping experiences.</p>
            <ul className='bullets'>
              <li>Design-first storefronts</li>
              <li>Flexible integrations</li>
              <li>Analytics & growth tooling</li>
            </ul>
          </div>
          <div className='image'>
            <img src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=60' alt='about' />
          </div>
        </div>
      </section>

      <section className='features' data-aos='fade-up'>
        <h3>What we offer</h3>
        <div className='grid'>
          <div className='card'><img src='https://picsum.photos/id/1011/600/400' alt='' /><h4>Fast delivery</h4><p>Optimized logistics and shipping partners.</p></div>
          <div className='card'><img src='https://picsum.photos/id/1050/600/400' alt='' /><h4>Secure payments</h4><p>PCI-ready integrations and tokenized payments.</p></div>
          <div className='card'><img src='https://picsum.photos/id/1015/600/400' alt='' /><h4>Merchant tools</h4><p>Inventory, orders and analytics in one place.</p></div>
        </div>
      </section>
    </div>
  );
}
