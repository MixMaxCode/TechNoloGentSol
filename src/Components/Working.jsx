import React from 'react';
import "../ComponentsCSS/Working.css"

const Working = () => {
    return (
        <>


            {/* OUr Working Process */}
            <div className='working-process text-center my-5'>

                <h5>Our Working</h5>
                <h1>Our Working Process - How</h1>
                <h1> we work for our Customers</h1>
            </div>

            {/* Cards Section */}
            <div className="container-fluid ">
                <div className="row text-center d-flex align-items-center justify-content-center">

                    <div className="col-12 col-md-6 mt-5 mb-5 col-lg-3 col-sm-12 ">
                        <div className="align-items-center justify-content-center">
                            <div className="discovery-card">
                                <img src="./Images/discovery.svg" className='p-5 card-img-top img-fluid' alt="" />
                                <h1 className='overlay'><span>Discovery</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-6 mt-5 mb-5 col-lg-3 col-sm-12 ">
                        <div className="align-items-center justify-content-center">
                            <div className="planning-card">
                                <img src="./Images/discovery.svg" className='p-5 card-img-top img-fluid' alt="" />
                                <h1 className='overlay'><span>Planning</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-6 mt-5 mb-5 col-lg-3 col-sm-12 ">
                        <div className="align-items-center justify-content-center">
                            <div className="development-card">
                                <img src="./Images/discovery.svg" className='p-5 card-img-top img-fluid' alt="" />
                                <h1 className='overlay'><span>Development</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-6 mt-5 mb-5 col-lg-3 col-sm-12 ">
                        <div className="align-items-center justify-content-center">
                            <div className="handover-card">
                                <img src="./Images/discovery.svg" className='p-5 card-img-top img-fluid' alt="" />
                                <h1 className='overlay'><span>Handover</span></h1>
                            </div>
                        </div>
                    </div>


                </div>
            </div>


        </>
    );
}

export default Working;
