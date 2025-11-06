import React from 'react';
import "../ComponentsCSS/Whychoose.css"
import { Link } from 'react-router-dom';
const Whychoose = () => {
  return (
    <>


            {/* Why Choose Us */}
            <div className="container-fluid choose-sec d-flex align-items-center justify-content-center">

                <div className="container py-5">
                    <div className="row align-items-center justify-content-center">


                        {/* Left Side Image */}
                        <div className=' col-md-6 col-sm-12 col-lg-6 d-flex align-items-center justify-content-center'>
                        <div className="choosesec-img">
                            <img src="./Images/whychoose.png" alt="" />
                        </div>
                        </div>
                        {/* Right Side Content */}

                        <div className="col-sm-12 col-lg-6 col-md-6 choose-us">
                            <h5 className='py-3'><span>→</span> Why Choose us</h5>
                            <h1 className='py-2'>Why our Customers choose <span>working</span> with us</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat debitis adipisci atque reiciendis nemo dolor molestias molestiae quam. Sunt, corrupti.</p>
                            <ol className='py-3'>
                                <li className='py-2'>Expertise</li>
                                <p className='mb-3'>With a proven track record in ERP, technology, outsourcing, and digital marketing, we bring a wealth of knowledge and experience to every project, ensuring high-quality results and client satisfaction.</p>
                                <li className='py-2'>Customized Solutions</li>
                                <p className='mb-3'>We understand that every business is unique, which is why we tailor our services to meet the specific needs and goals of each client. Our personalized approach ensures that you receive solutions that are perfectly aligned with your objectives.</p>
                                <li className='my-2'>Innovation</li>
                                <p>In a rapidly evolving business landscape, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and commitment to leveraging the latest technologies and strategies to drive success for our clients.</p>
                            </ol>
                            <Link to="/contact" type='button'>Get in Touch</Link>
                        </div>

                    </div>
                </div>

            </div>

    </>
  );
}

export default Whychoose;
