import "./Style/about.css"
import { Link } from "react-router-dom"
const About = () => {
  return (
    <div className="about">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-top">
            <div className="contact-info">
              <span>(414) 857 - 0107</span>
              <span>yummy.food@bistroBliss.com</span>
            </div>
            <div className="social-links">
              <a href="#" aria-label="Twitter">
                🐦
              </a>
              <a href="#" aria-label="Facebook">
                📘
              </a>
              <a href="#" aria-label="Instagram">
                📷
              </a>
              <a href="#" aria-label="GitHub">
                🐙
              </a>
            </div>
          </div>
          <div className="header-main">
            <div className="logo">
              <span>🍽️</span>
              <span className="logo-text">
                <span className="bistro">Bistro</span> Bliss
              </span>
            </div>
            <nav className="nav">
              <a href="/" className="nav-link">
                Home
              </a>
              <a href="about" className="nav-link active">
                About
              </a>
              <a href="menu" className="nav-link">
                Menu
              </a>
              <a href="pages" className="nav-link">
                Pages
              </a>
              <a href="contact" className="nav-link">
                Contact
              </a>
            </nav>
            <Link to="/Book">
            <button className="book-btn">Book A Table</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-image">
              <img src="/placeholder.svg?height=400&width=300" alt="Delicious breakfast" />
              <div className="contact-card">
                <h3>Come and visit us</h3>
                <div className="contact-item">
                  <span className="icon">📞</span>
                  <span>(414) 857 - 0107</span>
                </div>
                <div className="contact-item">
                  <span className="icon">✉️</span>
                  <span>happytummy@restaurant.com</span>
                </div>
                <div className="contact-item">
                  <span className="icon">📍</span>
                  <span>837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles</span>
                </div>
              </div>
            </div>
            <div className="hero-text">
              <h1>We provide healthy food for your family.</h1>
              <p>
                Our story began with a vision to create a unique dining experience that merges fine dining, exceptional
                service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots
                while infusing a global palate.
              </p>
              <p>
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="video-overlay">
          <div className="container">
            <div className="video-content">
              <button className="play-button">
                <span className="play-icon">▶</span>
              </button>
              <h2>Feel the authentic & original taste from us</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🍽️</div>
              <h3>Multi Cuisine</h3>
              <p>In the new era of technology we look in the future with certainty life.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>Easy To Order</h3>
              <p>In the new era of technology we look in the future with certainty life.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>In the new era of technology we look in the future with certainty life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="information">
        <div className="container">
          <div className="info-content">
            <div className="info-text">
              <h2>A little information for our valuable guest</h2>
              <p>
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
              <div className="stats-grid">
                <div className="stat">
                  <h3>3</h3>
                  <p>Locations</p>
                </div>
                <div className="stat">
                  <h3>1995</h3>
                  <p>Founded</p>
                </div>
                <div className="stat">
                  <h3>65+</h3>
                  <p>Staff Members</p>
                </div>
                <div className="stat">
                  <h3>100%</h3>
                  <p>Satisfied Customers</p>
                </div>
              </div>
            </div>
            <div className="info-image">
              <img src="/placeholder.svg?height=400&width=350" alt="Chef preparing food" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <h3>"The best restaurant"</h3>
              <p>
                Last night, we dined at place and were simply blown away. From the moment we stepped in, we were
                enveloped in an inviting atmosphere and greeted with warm smiles.
              </p>
              <div className="customer">
                <img src="/placeholder.svg?height=50&width=50" alt="Sophire Robson" />
                <div className="customer-info">
                  <strong>Sophire Robson</strong>
                  <span>Los Angeles, CA</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <h3>"Simply delicious"</h3>
              <p>
                Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect
                venue for our anniversary dinner. Each dish was prepared and beautifully presented.
              </p>
              <div className="customer">
                <img src="/placeholder.svg?height=50&width=50" alt="Matt Cannon" />
                <div className="customer-info">
                  <strong>Matt Cannon</strong>
                  <span>San Diego, CA</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <h3>"One of a kind restaurant"</h3>
              <p>
                The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short
                of extraordinary. The food was the highlight of our evening. Highly recommended.
              </p>
              <div className="customer">
                <img src="/placeholder.svg?height=50&width=50" alt="Andy Smith" />
                <div className="customer-info">
                  <strong>Andy Smith</strong>
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-info">
              <div className="footer-logo">
                <span>🍽️</span>
                <span className="logo-text">
                  <span className="bistro">Bistro</span> Bliss
                </span>
              </div>
              <p>In the new era of technology we look in the future with certainty and pride for our company and.</p>
              <div className="social-links">
                <a href="#" aria-label="Twitter">
                  🐦
                </a>
                <a href="#" aria-label="Facebook">
                  📘
                </a>
                <a href="#" aria-label="Instagram">
                  📷
                </a>
                <a href="#" aria-label="GitHub">
                  🐙
                </a>
              </div>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Pages</h4>
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Menu</a>
                <a href="#">Pricing</a>
                <a href="#">Blog</a>
                <a href="#">Contact</a>
                <a href="#">Delivery</a>
              </div>
              <div className="link-group">
                <h4>Utility Pages</h4>
                <a href="#">Start Here</a>
                <a href="#">Styleguide</a>
                <a href="#">Password Protected</a>
                <a href="#">404 Not Found</a>
                <a href="#">Licenses</a>
                <a href="#">Changelog</a>
                <a href="#">View More</a>
              </div>
            </div>
            <div className="footer-images">
              <h4>Follow us on Instagram</h4>
              <div className="instagram-grid">
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
                <img src="/placeholder.svg?height=80&width=80" alt="Food" />
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>Copyright © 2023 Hashtag Developer. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default About
