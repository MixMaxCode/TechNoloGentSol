import React from 'react';
import { Link } from 'react-router-dom';
import "../ComponentsCSS/Contact.css"

const Contact = () => {
    return (
        <>

            {/* About Headline */}
            <div className="contact my-5">
                <h1>Contact Us</h1>
                <p>Home / Contact Us</p>
            </div>

            {/* Contact  Page  */}
            <div className="contacts mt-5">

                <div className="container">
                    <div className="row">
                        {/* Left Side Content */}
                        <div className="Content col-md-12 col-sm-12 col-lg-6">
                            <h1>get in touch</h1>
                            <p className='Contact-des'>Feel free to contact us with any questions or concerns. You can use the form on our website, whatsApp us, call us or email us directly. We appreciate your interest and look forward to hearing from you.</p>
                            <h2>Email</h2>
                            <Link to="#">welcome@technologentsol.com</Link>
                            <h2>Phone</h2>
                            <Link to="#">+92 332 4778457</Link>
                            <h2>Address</h2>
                            <Link to="#">167-E2 AWT Ph 2 Near A d a P l o t , Raiwind Road,Lahore, Pakistan</Link>
                        </div>
                        {/* Right Side Content */}
                        <div className="contact-form col-md-6 col-sm-12">
                            <h1>Write a Message to Our Experts</h1>
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="Enter Your Full Name" />
                            <label htmlFor="email">Email</label>
                            <input type="text" id="contact" placeholder="Enter Your Email Address" />
                            <label htmlFor="phone">Phone</label>
                            <input type="text" id="phone" placeholder="Enter Your Phone Number" />
                            <label htmlFor="message">Message</label>
                            <textarea rows={7} cols={10} name="message" id="message" placeholder="How can we help you?"></textarea>
                            <Link to="#"><button>Send Message</button></Link>
                        </div>


                    </div>
                </div>
            </div>
{/* Free Consultation  */}  
            <div className='free-consultation py-5'>
                <div className='container-fluid py-5 align-items-center px-5'>
                    <div className="row align-items-center justify-content-center d-flex">

                        <div className="col-md-10 align-items-center">
                            <h1>Get Free Consultation Now! We Are Ready To Help Your Business
                            </h1>
                        </div>
                        <div className="col-md-2">
                            <a href="" type='button'>Get Free Consulting</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Location  */}
            <div className="location py-5 my-5 px-4">
                <div className="container-fluid">
                    <div className="row">

                        <div className="location-content col-md-6 col-lg-4 col-sm-12 mb-5">
                            <h1>Visit Us</h1>

                            <h2 className='mt-3'>Hours</h2>
                            <p className='mt-3'>Monday - Saturday</p>
                            <p className='mt-3'>09:00AM - 9:30PM</p>

                            <h2>Contacts</h2>
                            <Link className='text-decoration-none text-black mt-3' to="">+92 332 4778457</Link>
                            <Link className='text-decoration-none text-black mt-3' to="">welcome@technologentsol.com</Link>
                        </div>

                        {/* Map */}
                        <div className="col-md-6 col-sm-12 col-lg-8 map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d1577.0580358530797!2d-122.4334225614853!3d37.7638764850267!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1729152643379!5m2!1sen!2sus"
                                width="600"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>

                    </div>
                </div>
            </div>




        </>
    );
}

export default Contact;
