
import './About.css'

function About() {
  return (
    <section className="about-section py-5" id="about">
      <div className="container-fluid px-4 py-4">
        <div className="text-center mb-4">
        <h2 className="section-title">About Us</h2>
        <div className="row align-items-center g-4">

          {/* Image Side */}
          <div className="col-lg-6">
            <div className="about-image">
              <img
                src="/src/images/about.jpg"
                alt="BookNest Library"
                className="img-fluid w-100"
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="col-lg-6">
            <div className="about-content">

              <h2 className="about-heading">
                A Place Where
                <span> Every Story Begins</span>
              </h2>

              <p className="about-description">
                Welcome to BookNest, your perfect destination
                for discovering amazing books and exploring
                new worlds through reading.
              </p>

              <p className="about-description">
                We believe that every book has a story to tell
                and every reader deserves to find something
                inspiring. Discover books that educate,
                entertain and inspire you to dream bigger.
              </p>

            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default About
