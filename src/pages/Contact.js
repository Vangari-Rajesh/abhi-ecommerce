// import React, {useState} from 'react';
// import './Contact.css';
// export default function Contact(){
//   const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [subject,setSubject]=useState(''); const [msg,setMsg]=useState('');
//   function submit(e){ e.preventDefault(); alert('Form filled. This demo shows an alert. Replace with API later.'); setName('');setEmail('');setSubject('');setMsg(''); }
//   return (
//     <div className='contact-page'>
//       <h1 data-aos='fade-up'>Contact</h1>
//       <form className='contact-form' onSubmit={submit} data-aos='fade-up'>
//         <div className='row'><label>Name<input required value={name} onChange={e=>setName(e.target.value)} /></label><label>Email<input required type='email' value={email} onChange={e=>setEmail(e.target.value)} /></label></div>
//         <label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} /></label>
//         <label>Message<textarea required value={msg} onChange={e=>setMsg(e.target.value)} /></label>
//         <div className='form-actions'><button className='btn primary' type='submit'>Send</button><button className='btn' type='button' onClick={()=>{setName('');setEmail('');setSubject('');setMsg('')}}>Reset</button></div>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <form action={`mailto:test@example.com`} method="post" encType="text/plain" className="contact-form">
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
