// import React from 'react';
// import './Sales.css';
// export default function Sales(){
//   return (
//     <div className='sales'>
//       <h1 data-aos='fade-up'>Sales</h1>
//       <p data-aos='fade-up'>Seasonal campaigns, partner programs and bulk pricing.</p>
//       <div className='sales-hero' data-aos='fade-up'>
//         <div className='left'><h3>Partner with us</h3><p>Grow your reach with our merchant program.</p><a className='btn primary' href='/contact'>Get in touch</a></div>
//         <div className='right'><img src='https://picsum.photos/id/1035/800/500' alt='sales'/></div>
//       </div>
//     </div>
//   );
// }

import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Sales.css';

const salesData = [
  { month: 'Jan', revenue: 4000, profit: 2400 },
  { month: 'Feb', revenue: 3000, profit: 1398 },
  { month: 'Mar', revenue: 2000, profit: 9800 },
  { month: 'Apr', revenue: 2780, profit: 3908 },
  { month: 'May', revenue: 1890, profit: 4800 },
];

const Sales = () => {
  return (
    <div className="sales-container">
      <h2>Sales Overview</h2>
      <div className="chart-box">
        <h3>Revenue & Profit (Bar Chart)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#007bff" />
            <Bar dataKey="profit" fill="#28a745" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>Revenue Trend (Line Chart)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#007bff" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="profit" stroke="#28a745" strokeWidth={2} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Sales;
