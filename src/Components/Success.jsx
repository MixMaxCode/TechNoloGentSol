import React, { useState } from 'react';
import '../ComponentsCSS/Success.css';

const tabs = [
  { id: 1, title: 'Healthcare', content: 'Healthcare solutions for modern needs.' },
  { id: 2, title: 'E-Commerce', content: 'Develop powerful e-commerce platforms.' },
  { id: 3, title: 'Education', content: 'Educational technology for learning and teaching.' },
  { id: 4, title: 'Real Estate', content: 'Real estate management solutions.' },
  { id: 5, title: 'LifeStyle', content: 'Lifestyle apps to improve daily habits.' },
  { id: 6, title: 'Social Networking', content: 'Social networking for the digital age.' },
  { id: 7, title: 'Travel & Tourism', content: 'Travel and tourism industry solutions.' },
  { id: 8, title: 'On-Demand Services', content: 'On-demand services for various needs.' },
];

const App = () => {
  const [activeTab, setActiveTab] = useState(3); // Default active tab is 'Education'

  return (
    <div className="app-container">
      {/* Heading tabs */}
      <div className="tabs-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Main content that changes based on the active tab */}
      <div className="content-container">
        <h2>{tabs.find((tab) => tab.id === activeTab).title}</h2>
        <p>{tabs.find((tab) => tab.id === activeTab).content}</p>
        {/* Add more UI elements here as needed */}
        <div className="sample-image-container">
          <img
            src="https://via.placeholder.com/150"
            alt="Sample content"
            className="responsive-image"
          />
        </div>
      </div>
    </div>
  );
};

export default App;
