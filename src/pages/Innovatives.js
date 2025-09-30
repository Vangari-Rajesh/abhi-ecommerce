import React from 'react';
import './Innovatives.css';
export default function Innovatives(){
  const items = [
    {id:1,name:'Autonomous Picker',img:'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Robotic system for automated order picking.'},
    {id:2,name:'Smart Shelf',img:'https://images.pexels.com/photos/449214/pexels-photo-449214.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'IoT-enabled shelving for stock visibility.'},
    {id:3,name:'Vision QA',img:'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Computer vision for quality checks.'},
    {id:4,name:'AR Try-On',img:'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Augmented reality for product try-on.'},
    {id:5,name:'Packing Arm',img:'https://images.pexels.com/photos/375576/pexels-photo-375576.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Flexible robotic packing.'},
    {id:6,name:'Delivery Drone',img:'https://images.pexels.com/photos/256408/pexels-photo-256408.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Last-mile delivery with drones.'}
  ];
  return (
    <div className='innov-page'>
      <header data-aos='fade-up'><h1>Innovatives</h1><p>Showcasing future-facing projects and tech we explore.</p></header>
      <div className='innov-grid'>
        {items.map((it,idx)=>(
          <article className='innov-card' key={it.id} data-aos='zoom-in' data-aos-delay={idx*80}>
            <div className='thumb'><img src={it.img} alt={it.name} /></div>
            <div className='info'><h4>{it.name}</h4><p>{it.desc}</p><a className='link' href='#'>Learn more</a></div>
          </article>
        ))}
      </div>
    </div>
  );
}
