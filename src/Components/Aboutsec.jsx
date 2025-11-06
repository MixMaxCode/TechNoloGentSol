import React from 'react';
import "../ComponentsCSS/Aboutsec.css"
import { Link } from 'react-router-dom';


const Aboutsec = () => {
    return (
        <>
            {/* About Section */}
            <div className="container-fluid py-5 about-sec d-flex align-items-center justify-content-center">

                <div className="container py-5">
                    <div className="row align-items-center justify-content-center">

                        {/* Left side Content */}

                        <div className="col-sm-12 col-lg-6 col-md-6 about-us order-2 order-md-1">
                            <h5 className='py-3'><span>→</span> About us</h5>
                            <h1 className='py-2'>Trusted By Worldwide Clients Since <span>2019</span></h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat debitis adipisci atque reiciendis nemo dolor molestias molestiae quam. Sunt, corrupti.</p>
                            <ul className='py-3'>
                                <li className='py-2'>First On Field</li>
                                <li className='py-2'>Easy To Reach</li>
                                <li className='py-2'>Worldwide Services</li>
                                <li className='py-2'>24/7 Support</li>
                            </ul>
                            <Link to="/contact" type='button'>Get in Touch</Link>
                        </div>

                        {/* Right Side Image */}
                        <div className=' col-md-6 col-sm-12 col-lg-6 d-flex align-items-center justify-content-center order-1 order-md-2'>
                        <div className="aboutsec-img">
                            <img src="./Images/aboutsec.png" alt="" />
                        </div>
                        </div>

                    </div>
                </div>

            </div>

        </>
    );
}

export default Aboutsec;
