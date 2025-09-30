import React, {useState} from 'react';
import './Support.css';
export default function Support(){
  const faqs=[{q:'How to return an item?',a:'Returns accepted within 14 days. Pack securely.'},{q:'Shipping times?',a:'Standard 4-7 business days.'},{q:'Warranty?',a:'Manufacturer warranties vary.'}];
  const [open,setOpen]=useState(null);
  return (
    <div className='support-page'>
      <h1 data-aos='fade-up'>Support</h1>
      <p data-aos='fade-up'>Help and resources.</p>
      <div className='faq-list'>{faqs.map((f,i)=>(<div className={'faq-item '+(open===i?'open':'')} key={i}><button className='q' onClick={()=>setOpen(open===i?null:i)}>{f.q}</button><div className='a'>{f.a}</div></div>))}</div>
    </div>
  );
}
