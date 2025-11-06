import React from 'react';
import "../ComponentsCSS/Faq.css"

const Faq = () => {
    return (
        <>

            {/* FAQ Section */}

            <div className="container mt-5 mb-5 faq">
                <div className="row align-items-center ">

                    {/* Left side Image Section */}
                    <h1 className='my-3'>Frequently Asked Questions</h1>
                    <p>As a matter of fact the unification of the coherent software provides a strict control over The Accomplishment of Intended Estimation</p>
                    <div className="col-md-4 faq-img col-sm-12">
                        <img src="./Images/faq.svg" alt="" />
                    </div>

                    {/* Right Side FAQ's */}

                    <div className="col-md-8 col-sm-12 faq-content mt-5 mb-5">
                        <div class="accordion accordion-flush" id="accordionFlushExample">
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingOne">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                                        Can I just get my designs done without committing to your software development services?
                                    </button>
                                </h2>
                                <div id="flush-collapseOne" class="accordion-collapse collapse" aria-labelledby="flush-headingOne" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">Ans: Yes, absolutely! At Technologent Solutions, we understand that not all clients require our full-stack development services. That's why we offer standalone design services as well. Our team of experienced designers can work with you to bring your vision to life, whether you're looking to refresh your brand's visual identity, design a new website or mobile app, or create custom graphics.
                                    </div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingTwo">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                                        What are your working models for software development?
                                    </button>
                                </h2>
                                <div id="flush-collapseTwo" class="accordion-collapse collapse" aria-labelledby="flush-headingTwo" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">Our agency offers multiple engagement models for custom software development:

                                        <ul>
                                            <li>Dedicated Team: Hire a devoted team for full control over your resources.</li>
                                            <li>Project Based: Let our experts handle your MVP with a fixed budget.</li>
                                            <li>Hourly Model: Hire developer(s) on an hourly basis for your desired project.</li>
                                            <li>Staff Augmentation: Hire the right skills on a contractual basis for long term projects.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingThree">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                                        What services do you provide in the maintenance phase?
                                    </button>
                                </h2>
                                <div id="flush-collapseThree" class="accordion-collapse collapse" aria-labelledby="flush-headingThree" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">Once your software product has been deployed, we offer 30 days of free support. After that, our maintenance services are available for a fee. It includes bug fixes, updates, and enhancements to ensure the smooth operation of your product.</div>
                                </div>
                            </div>


                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingFour">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFour" aria-expanded="false" aria-controls="flush-collapseFour">
                                        How do you test the security of the software you develop?
                                    </button>
                                </h2>
                                <div id="flush-collapseFour" class="accordion-collapse collapse" aria-labelledby="flush-headingFour" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">Ensuring the security of the software we develop is a top priority at Technologent Solutions. Our experienced security experts follow industry-standard best practices to identify potential risks. To do so, we use a combination of manual and automated testing methods, such as penetration testing and vulnerability scanning.</div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingFive">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFive" aria-expanded="false" aria-controls="flush-collapseFive">
                                        Who owns the IP after my product is launched?
                                    </button>
                                </h2>
                                <div id="flush-collapseFive" class="accordion-collapse collapse" aria-labelledby="flush-headingFive" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">Maintaining our clients' complete ownership of their intellectual property after launch is a core value at Technologent Solutions. As such, we transfer the IP ownership to our clients upon the launch of their software product, as per the IP clause included in all of our agreements.</div>
                                </div>
                            </div>


                            <div class="accordion-item">
                                <h2 class="accordion-header" id="flush-headingSix">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseSix" aria-expanded="false" aria-controls="flush-collapseSix">
                                        How am I kept in the loop when your team is working on my product?
                                    </button>
                                </h2>
                                <div id="flush-collapseSix" class="accordion-collapse collapse" aria-labelledby="flush-headingSix" data-bs-parent="#accordionFlushExample">
                                    <div class="accordion-body">At Technologent Solutions, we prioritize transparent communication with our clients throughout the development process. A dedicated project manager, team lead or developer will work closely with you and provide regular updates on the progress of your project. They ensure your desired outcomes are met, and any concerns are addressed promptly. Expect timely and transparent communication from our team.</div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Faq;


