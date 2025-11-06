import React from 'react';
import "../ComponentsCSS/Team.css"

const Team = () => {
  return (
    <>


      {/* Services Headline */}
      <div className="team my-5">
        <h1>Team</h1>
        <p>Home / Team</p>
      </div>

      {/* What Saying Our CEO */}
      <div className="container ceo align-items-center my-5 d-flex justify-content-center">
        <div className="row">

          <h1 className='text-center my-5'>Meet Our CEO</h1>
          <div className="text-center d-flex flex-column ceo-img align-items-center col-md-12 col-lg-6 col-sm-12">
            <img src="./Images/ceo.png" className='img-fluid mb-4' alt="" />
            <div className="mt-3">
              <h5 className='fw-bold'>CEO</h5>
              <h1>Salman Saboor</h1>
              <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
            </div>
          </div>

          <div className="ceo-msg col-sm-12 col-lg-6 col-md-12">

            <h1 className='mb-4'>Message From Our CEO</h1>
            <p>Our CEO, <span>Mr. Salman</span>, emphasizes the importance of innovation and customer satisfaction in our company's mission. He states, "At <span>Technologent Solutions</span>, we are dedicated to pushing the boundaries of what is possible. Our commitment to excellence and our unwavering focus on meeting the needs of our customers drive everything we do. We believe that by fostering a culture of creativity and collaboration, we can deliver solutions that not only meet but exceed our clients' expectations. Together, we will continue to lead the way in our industry and set new standards of success."</p>
            <p>Furthermore, <span>Mr. Salman</span> highlights the significance of building a strong, motivated team. He asserts that a company's success is deeply rooted in the well-being and growth of its employees. At <span>Technologent Solutions</span>, there is a strong emphasis on continuous learning and professional development. This not only enhances the skills of the workforce but also fosters a sense of belonging and purpose among team members. By creating a positive and inclusive work environment, the company ensures that every employee feels valued and empowered to contribute their best.</p>

          </div>

        </div>
      </div>

      <hr />

      {/* Team Members */}
      <div className="container team-members align-items-center justify-content-center">
        <div className="row">
          <h1 className="text-center">Team Members</h1>

          <div className="team1 mt-5 col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
            <div className="card1">
              <div className="image">
                <img src="./Images/tayyab.png" className='img-fluid' alt="Team Member Image" />
              </div>
              <div className="content">
                <h3 className='py-2'>Muhammad Tayyab</h3>
                <p>Software Developer</p>
                <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
              </div>
            </div>
          </div>

          <div className="team1 mt-5 col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
            <div className="card1">
              <div className="image">
                <img src="./Images/mudasir.png" className='img-fluid' alt="Team Member Image" />
              </div>
              <div className="content">
                <h3 className='py-2'>Mudasir Murtaza</h3>
                <p>Web Devleoper</p>
                <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
              </div>
            </div>
          </div>

          <div className="team1 mt-5 col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
            <div className="card1">
              <div className="image">
                <img src="./Images/minhaal.png" className='img-fluid' alt="Team Member Image" />
              </div>
              <div className="content">
                <h3 className='py-2'>Minhaal</h3>
                <p>Web Developer</p>
                <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
              </div>
            </div>
          </div>


          <div className="team1 mt-5 col-lg-8 col-md-6 col-sm-12 d-flex justify-content-center">
            <div className="card1">
              <div className="image">
                <img src="https://png.pngtree.com/png-clipart/20221207/ourmid/pngtree-business-man-avatar-png-image_6514640.png" className='img-fluid' alt="Team Member Image" />
              </div>
              <div className="content">
                <h3 className='py-2'>Shahroz Ubaid</h3>
                <p>Web Developer</p>
                <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
              </div>
            </div>
          </div>


          <div className="team1 mt-5 col-lg-3 col-md-6 col-sm-12 d-flex justify-content-center">
            <div className="card1">
              <div className="image">
                <img src="https://png.pngtree.com/png-clipart/20221207/ourmid/pngtree-business-man-avatar-png-image_6514640.png" className='img-fluid' alt="Team Member Image" />
              </div>
              <div className="content">
                <h3 className='py-2'>Sherbano Zaheer</h3>
                <p>Web Developer</p>
                <p>Visit <a href=""><img src="./Images/linkedin.png" className='img-fluid' alt="" /></a> Profile</p>
              </div>
            </div>
          </div>


        </div>
      </div>
    </>
  );
}

export default Team;
