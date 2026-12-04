import heroImage from '../images/hero.jpg.png'
import './Hero.css'

function Hero() {
  return (
    <section
  className="hero-section"
  style={{
    backgroundImage: `linear-gradient(
      rgba(74, 41, 48, 0.55),
      rgba(74, 41, 48, 0.55)
    ), url(${heroImage})`
  }}
>

      <div className="container">
        <div className="hero-content">

          <span className="hero-tag">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Discover Our Latest
            <span> Book Collections</span>
          </h1>

          <p>
            Explore a world of stories, knowledge and
            inspiration. Find your next favorite read
            with BookNest.
          </p>

          <a href="#collections" className="explore-btn">
            Explore Books
          </a>

        </div>
      </div>
    </section>
  )
}

export default Hero