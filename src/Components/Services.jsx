import React from 'react';
import "../ComponentsCSS/Services.css";
import Faq from './Faq';
import Cards from './Cards';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div>


      {/* Services Headline */}
      <div className="headline my-5">
        <h1>Services</h1>
        <p>Home / Services</p>
      </div>


      {/* Our Expertise */}

      <div className="container my-5 px-5 expertise">
        <div className="row align-items-center">

          <div className="col-lg-6 col-md-12 col-sm-12 img">
            <img src="https://plus.unsplash.com/premium_photo-1668383778557-d71c562fdb4b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWJvdXQlMjB1c3xlbnwwfHwwfHx8MA%3D%3D" className='img-fluid' alt="About Our Company" />
          </div>


          <div className="col-lg-6 col-md-12 col-sm-12 my-3">
            <h1>Our Expertise</h1>
            <p>Our company boasts extensive expertise in ERP, technology, outsourcing, and digital marketing.We excel in optimizing business operations, leveraging cutting-edge technology, and crafting compelling digital strategies. Whether it's streamlining processes through ERP systems, harnessing the power of outsourcing for efficiency, or driving growth through targeted digital marketing campaigns, our team stands ready to deliver exceptional results tailored to your unique needs.</p>
            <Link to="/team" type='button'>Meet Our Team</Link>
          </div>

        </div>
      </div>


      {/* Services we Offer */}
      <Cards />


<Faq/>

    </div>
  );
}

export default Services;
