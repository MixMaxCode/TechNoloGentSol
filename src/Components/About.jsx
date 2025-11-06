import React from 'react';
import "../ComponentsCSS/About.css"
import Aboutsec from './Aboutsec';
import Whychoose from './Whychoose';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <>
            {/* About Headline */}
            <div className="about mt-5">
                <h1>About Us</h1>
                <p>Home / About Us</p>
            </div>

            {/* About Our Company */}

            <div className="container-fluid my-4 px-5 about-company">
                <div className="row">

                    <div className="col-lg-6 col-md-6 col-sm-12 img order-1 order-md-1">
                        <img src="https://plus.unsplash.com/premium_photo-1668383778557-d71c562fdb4b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWJvdXQlMjB1c3xlbnwwfHwwfHx8MA%3D%3D" className='img-fluid' alt="About Our Company" />
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 my-3 order-2 order-md-2">
                        <h1>About Our Company</h1>
                        <p>Established in 2019 and registered with the Securities and Exchange Commission of Pakistan, Technologent Solutions aims to be the premier provider of Next-Gen Technological solutions. Our vision is to deliver innovative solutions that dramatically enhance business performance and create substantial value for our clients.</p>
                        <p>Our team, with its extensive expertise in business management system design, development, implementation, documentation, and maintenance, is dedicated to transforming businesses with cutting-edge technology.</p>
                        <p>At Technologent Solutions, we ensure your company's success by leveraging our deep industry knowledge and experience to offer customized solutions that drive efficiency, productivity, and profitability. Our commitment to excellence is reflected in our meticulous attention to detail and our unwavering dedication to client satisfaction.</p>
                        <p>We pride ourselves on our ability to perform and deliver results. By thoroughly understanding your business needs, we develop strategic solutions that not only meet but exceed expectations, ensuring your company’s success.</p>
                        <p>Partner with Technologent Solutions and experience the transformation of your business with our advanced technological solutions and unwavering commitment to your success.</p>
                        <Link to="/team" type='button'>Meet Our Team</Link>
                    </div>

                </div>
            </div>



            {/* About Us  Progress*/}
            <div className="container about-page py-5">
                <div className="row align-items-center my-5">

                    <div className="about-content col-md-12 col-lg-6 col-sm-12 order-2 order-md-1">
                        <h1>We are here to <span> IT Solution</span> with <span>20</span> Year of Experience</h1>
                        <p className="mt-4 mb-4">
                            We Are Increasing Business Over 15 years working in IT services developing software applications
                            and mobile apps for clients all over the world with Technology.
                        </p>
                        <h6>Oracle Apex</h6>
                        <div className="progress p-b">
                            <div className="progress-bar line" role="progressbar" style={{ width: '45%' }} aria-valuenow="45" aria-valuemin="0" aria-valuemax="100">
                                45%
                            </div>
                        </div>
                        <h6>ERP</h6>
                        <div className="progress p-b">
                            <div className="progress-bar line" role="progressbar" style={{ width: '85%' }} aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                                85%
                            </div>
                        </div>
                        <h6>Desktop App Development</h6>
                        <div className="progress p-b">
                            <div className="progress-bar line" role="progressbar" style={{ width: '65%' }} aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">
                                65%
                            </div>
                        </div>
                        <h6>Database Administration</h6>
                        <div className="progress p-b">
                            <div className="progress-bar line" role="progressbar" style={{ width: '75%' }} aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                                75%
                            </div>
                        </div>
                        <h6>Digital Marketing</h6>
                        <div className="progress p-b">
                            <div className="progress-bar line" role="progressbar" style={{ width: '75%' }} aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                                75%
                            </div>
                        </div>
                    </div>



                    <div className="about-img col-md-12 col-lg-6 my-5 col-sm-12 order-1 order-md-1">
                        <img src="./Images/experience.png" alt="" />
                    </div>

                </div>
            </div>

            <Aboutsec />

            {/* Lets Discuess You Projects */}
            <div className="container-fluid align-items-center d-flex justify-content-center py-5 discuss">
                <div className="row align-items-center justify-content-center text-center">
                    <div className="content">
                        <h1 className='mb-3'>Let's Discuss Your Projects</h1>
                        <p className='my-4'>We pride ourselves with our ability to perform and deliver results. Use the form below to discuss your project needs with our team, we will get back asap</p>
                        <Link className='my-3 text-decoration-none' to="/contact" type='button'>Contact Us</Link>
                    </div>
                </div>
            </div>

            <Whychoose />

            {/* Vision & Mission & Strategies */}

            <div className="vision mt-5 mb-5">
                <h1>Vision & Mission</h1>
                <div className="container mt-5">

                    {/* Vision CArd */}

                    <div className="vision-card container my-5">
                        <div className="row">
                            {/* Text Content Section */}
                            <div className="col-md-12 col-sm-12">
                                <h2 className="vision-title fw-bold text-uppercase">Vision</h2>
                                <p className="vision-description">
                                    Our Vision is to lead the technological landscape by delivering cutting-edge solutions that empower businesses to achieve their utmost potential. We envision a future where every corporation harnesses the power of technology to drive innovation and excellence.
                                </p>
                                <ul>
                                    <li>Empowering businesses with advanced technological tools.</li>
                                    <li>Pioneering innovative solutions that set industry benchmarks.</li>
                                    <li>Fostering sustainable growth through technological advancements.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Mission Card */}
                    <div className="mission-card container my-5">
                        <div className="row">
                            {/* Text Content Section */}
                            <div className="col-md-12 col-sm-12">
                                <h2 className="strategies-title fw-bold text-uppercase">Mission</h2>
                                <p className="strategies-description">
                                Our mission is to offer management and financial services to corporations, guiding policy formulation to attain strategic financial and sustainable goals. We are committed to more than just numbers; we strive for strategic development that brings those numbers to fruition.</p>
                                <ul>
                                    <li>Providing comprehensive management and financial services.</li>
                                    <li>Guiding policy formulation to achieve strategic goals.</li>
                                    <li>Fostering strategic development to transform financial plans into reality.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    {/* Strategies Card */}
                    <div className="strategies-card container my-5">
                        <div className="row">
                            {/* Text Content Section */}
                            <div className="col-md-12 col-sm-12">
                                <h2 className="strategies-title fw-bold text-uppercase">Strategies</h2>
                                <p className="strategies-description">
                                Our strategy focuses on leveraging state-of-the-art technology to streamline operations, enhance productivity, and drive growth. We aim to transform businesses by integrating innovative solutions that align with their strategic goals.</p>
                                <ul>
                                    <li>Integrating technology to optimize business processes.</li>
                                    <li>Developing tailored solutions that address unique challenges.</li>
                                    <li>Implementing sustainable practices to ensure long-term success.</li>
                                </ul>
                            </div>
                        </div>
                    </div>



                </div>
            </div>





        </>
    );
}

export default About;
