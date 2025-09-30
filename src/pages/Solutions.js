import React from 'react';
import './Solutions.css';

const solutionsData = [
  {
    title: 'AI & Automation',
    desc: 'Automate processes and enhance efficiency with smart AI solutions tailored for your business.',
    img: 'https://images.unsplash.com/photo-1581091215361-2c6b8ffdb6d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
  },
  {
    title: 'Robotics',
    desc: 'Implement advanced robotic systems to improve precision, productivity, and safety across industries.',
    img: 'https://images.unsplash.com/photo-1616597049070-79a68812f6bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
  },
  {
    title: 'Cloud Services',
    desc: 'Scalable and secure cloud solutions that streamline resource management and collaboration.',
    img: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
  },
  {
    title: 'Data Analytics',
    desc: 'Turn data into insights with our analytics solutions, enabling smarter business decisions.',
    img: 'https://images.unsplash.com/photo-1581090700227-7d9110cf2a5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
  },
];

const Solutions = () => {
  return (
    <div className="solutions-container">
      <h2>Our Solutions</h2>
      <div className="solutions-list">
        {solutionsData.map((item, index) => (
          <div key={index} className="solution-card" data-aos="fade-up">
            <img src={item.img} alt={item.title} />
            <div className="solution-text">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Solutions;
