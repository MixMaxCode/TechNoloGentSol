import React from "react";
import "../ComponentsCSS/Cards.css";
import { Link } from "react-router-dom";

const Cards = () => {
  return (
    <>
      <div className="container-fluid services py-2">
        {/* Services Top Content */}
        <div
          className="container align-items-center justify-content-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="row align-items-center d-flex justify-content-center">
            <div className="services-content col-md-8 col-lg-9 col-sm-12">
              <h5 className="py-3">
                <span>→</span> Services
              </h5>
              <h1 className="py-1">Services we Offer</h1>
              <p>
                We are providing all kinds of{" "}
                <span> Tech Solution Services. </span>Explore Our Services.
              </p>
            </div>
            <div className="view-all col-md-4 col-sm-12 col-lg-3 d-flex justify-content-start">
              <Link to="/services" type="button">
                View all Services <span> →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="container d-flex justify-content-center align-items-center">
          <div className="row text-center d-flex align-items-center justify-content-center">
            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title py-2">Oracle APEX</h1>
                  <p className="card-text py-2">
                    At Technologent Solutions, we excel in Oracle APEX
                    development, offering robust and scalable web applications.
                    Our expertise ensures efficient database management and
                    seamless integration with existing systems. We create
                    user-friendly interfaces and dynamic reporting tools to
                    enhance your business operations. Trust us to deliver
                    tailor-made solutions that meet your specific needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title">ERP</h1>
                  <p className="card-text">
                    Technologent Solutions provides comprehensive ERP solutions
                    that streamline your business processes and improve
                    efficiency. Our ERP systems integrate various functions like
                    finance, HR, and supply chain into a cohesive system. We
                    customize ERP platforms to suit your unique requirements,
                    ensuring a smooth transition and improved operational
                    control. Enhance productivity and decision-making with our
                    ERP services.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title">Desktop App Development</h1>
                  <p className="card-text">
                    Our desktop app development services are designed to create
                    powerful and intuitive applications for your business. We
                    specialize in building cross-platform desktop apps that
                    offer rich functionality and seamless performance. Whether
                    you need a standalone application or a complex system, we
                    deliver solutions that enhance productivity and user
                    experience. Let us bring your desktop application vision to
                    life with advanced features and usability.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title">Web Development</h1>
                  <p className="card-text">
                    We offer top-notch web development services to help you
                    establish a strong online presence. Our team creates
                    responsive, dynamic, and visually appealing websites
                    tailored to your business goals. We use the latest
                    technologies and best practices to ensure your website is
                    fast, secure, and user-friendly. Boost your online
                    visibility and engagement with our expert web development
                    solutions that drive results.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title">Database Administration</h1>
                  <p className="card-text">
                    Our database administration services ensure your data is
                    managed securely and efficiently. We offer comprehensive
                    support, including installation, configuration, performance
                    tuning, and backup solutions. Our experienced DBAs work with
                    various database systems to keep your data accessible and
                    safe. Maintain the integrity and availability of your
                    critical business data with our expert database management.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mt-5 mb-5 col-lg-4 col-sm-12 d-flex justify-content-center">
              <div className="card align-items-center">
                <div className="layer"></div>
                <div className="card-body">
                  <img src="" className="card-img-top img-fluid" alt="" />
                  <h1 className="card-title">Digital Marketing</h1>
                  <p className="card-text">
                    We offer effective digital marketing services to help you
                    reach your target audience and grow your brand. Our services
                    include SEO, PPC, social media marketing, and content
                    marketing. We create tailored strategies aligned with your
                    business objectives, ensuring maximum online visibility and
                    engagement. Achieve your marketing goals and boost your
                    digital presence with our comprehensive digital marketing
                    solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
          z
        </div>
      </div>
    </>
  );
};

export default Cards;
