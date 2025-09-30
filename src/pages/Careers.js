// import React, {useState} from 'react';
// import './Careers.css';
// export default function Careers(){
//   const roles = [
//     {id:1,title:'Frontend Engineer',loc:'Bengaluru',qual:'B.Tech CS',desc:'Build SPA interfaces and collaborate on UX.'},
//     {id:2,title:'ML Engineer',loc:'Remote',qual:'M.Tech/BS',desc:'Prototype models for product recommendations.'},
//     {id:3,title:'Operations Lead',loc:'Hyderabad',qual:'Exp in logistics',desc:'Manage fulfillment and vendor relations.'}
//   ];
//   const [open,setOpen]=useState(null);
//   return (
//     <div className='careers-page'>
//       <h1 data-aos='fade-up'>Careers</h1>
//       <p data-aos='fade-up'>Open roles. Click to expand details. Apply button is non-functional.</p>
//       <div className='jobs-grid'>
//         {roles.map(r=>(
//           <div className='job-card' key={r.id} data-aos='fade-up' onClick={()=>setOpen(open===r.id?null:r.id)}>
//             <div className='job-head'><h3>{r.title}</h3><div className='meta'>{r.loc}</div></div>
//             <div className={`job-body ${open===r.id?'open':''}`}><p><strong>Qualification:</strong> {r.qual}</p><p>{r.desc}</p><div className='apply'><button className='btn primary'>Apply</button></div></div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import './Careers.css';

const jobsData = [
  { title: 'Frontend Developer', type: 'Fulltime', location: 'Remote' },
  { title: 'Backend Developer', type: 'Intern', location: 'Hyderabad' },
  { title: 'UI/UX Designer', type: 'Part-time', location: 'Bangalore' },
  { title: 'Product Manager', type: 'Fulltime', location: 'Hyderabad' },
  { title: 'Data Analyst', type: 'Intern', location: 'Remote' },
];

const Careers = () => {
  const [filterType, setFilterType] = useState('');
  const [filterloc, setFilterloc] = useState('');
  const [filterTitle, setFilterTitle] = useState('');

  const filteredJobs = jobsData.filter(job =>
    job.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
    (filterType === '' || job.type === filterType) && (filterloc === '' || job.location === filterloc)
  );

  return (
    <div className="careers-container">
      <h2>Careers</h2>
      <div className="filter-box">
        <input
          type="text"
          placeholder="Search by title..."
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
        />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="">All Types</option>
          <option value="Fulltime">Fulltime</option>
          <option value="Part-time">Part-time</option>
          <option value="Intern">Intern</option>
          <option value="Remote">Remote</option>
        </select>
        <select value={filterloc} onChange={(e) => setFilterloc(e.target.value)}>
          <option value="">All Types</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          
          <option value="Remote">Remote</option>
        </select>
      </div>
      <div className="jobs-grid">
        {filteredJobs.map((job, index) => (
          <div key={index} className="job-card">
            <h3>{job.title}</h3>
            <p>Type: {job.type}</p>
            <p>Location: {job.location}</p>
            <button>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Careers;
