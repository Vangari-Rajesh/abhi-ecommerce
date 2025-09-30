import React from 'react';
import './Products.css';
export default function Products(){
  const products = [
    {id:1,title:'Comfy T-Shirt',price:799,img:'https://picsum.photos/id/21/600/400',desc:'Soft cotton T-shirt'},
    {id:2,title:'Urban Backpack',price:2199,img:'https://picsum.photos/id/1005/600/400',desc:'Laptop compartment'},
    {id:3,title:'Wireless Headset',price:3499,img:'https://picsum.photos/id/1070/600/400',desc:'Noise-cancelling'},
    {id:4,title:'Running Shoes',price:4599,img:'https://picsum.photos/id/102/600/400',desc:'Comfort for runs'},
    {id:5,title:'Minimal Watch',price:5499,img:'https://picsum.photos/id/1062/600/400',desc:'Classic design'},
    {id:6,title:'Desk Lamp',price:1299,img:'https://picsum.photos/id/1080/600/400',desc:'Adjustable brightness'}
  ];
  return (
    <div className='products-page'>
      <header className='p-head' data-aos='fade-up'><h1>Products</h1><p>Static list stored in component for easy backend swap later.</p></header>
      <div className='products-grid'>
        {products.map(p=>(
          <article className='product-card' key={p.id} data-aos='fade-up'>
            <div className='media'><img src={p.img} alt={p.title} /></div>
            <div className='body'><h3>{p.title}</h3><p className='desc'>{p.desc}</p><div className='foot'><div className='price'>₹{p.price}</div><div className='actions'><button className='btn'>Details</button><button className='btn primary'>Buy</button></div></div></div>
          </article>
        ))}
      </div>
    </div>
  );
}
