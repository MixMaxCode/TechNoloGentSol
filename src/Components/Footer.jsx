import React from 'react';
import "../ComponentsCSS/Footer.css"
import { Link } from 'react-router-dom';


const Footer = () => {
    return (
        <>
            {/* <!-- Footer Section  --> */}
            <footer class="footer mt-3 pt-5">

                <div class="container align-items-center justify-content-center d-flex">
                    <div className="row align-items-center justify-content-center">

                    <div class="col-md-6 col-lg-4 col-sm-12 logo align-items-center">
                        <img src="./Images/footerlogo.png"
                            alt="" />
                        <p>At Technologent solutions, whether you’re an SME or a large-scale business, expect unparalleled attention and service that surpasses your expectations.</p>
                        <h2>NewsLetter</h2>
                        <div class="input-group mb-3">
                            <input type="email" class="form-control" placeholder="Email" aria-label="Email" aria-describedby="button-addon2" />
                            <button class="btn btn-primary" type="button" id="button-addon2">Submit</button>
                        </div>
                    </div>

                    <div class="col-md-6 col-lg-2 col-sm-12 px-4 align-items-center">
                        <div class="info">
                            <h1>Info</h1>
                            <Link to="/">Home</Link>
                            <Link to="/about">About us</Link>
                            <Link to="/team">Team</Link>
                            <Link to="/services">Services</Link>
                            <Link to="/contact">Contact Us</Link>
                        </div>
                    </div>

                    <div class="col-md-6 col-lg-3 col-sm-12 px-4 align-items-center">
                        <div class="Services">
                            <h1>Services</h1>
                            <Link to="/services">Oracle Apex</Link>
                            <Link to="/services">ERP</Link>
                            <Link to="/services">Web Development</Link>
                            <Link to="/services">Digital Marketing</Link>
                            <Link to="/services">Desktop App Developemt</Link>
                        </div>

                    </div>

                    <div class="col-lg-3 col-md-6 col-sm-12 px-4 align-items-center">
                        <div class="Contact-info">
                            <h1>Contact Info</h1>
                            <Link to="#"><i class="fa fa-map-marker" ></i>
                            167-E2 AWT Ph 2 Near A d a P l o t , Raiwind Road,Lahore, Pakistan</Link>
                            <Link to="#"> <i class="fa fa-envelope" ></i>
                            welcome@technologentsol.com</Link>
                            <Link to="#"> <i class="fa fa-phone" ></i> +92 332 4778457</Link>
                        </div>
                    </div>

                </div>
            </div>

        </footer >



        </>
    );
}

export default Footer;
