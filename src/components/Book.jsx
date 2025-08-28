import "./Style/Book.css"
import { Link } from "react-router-dom"

const Book = () => {
  return (
    <div className="book">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-top">
            <div className="contact-info">
              <span>(414) 857 - 0107</span>
              <span>yummy@bistrobliss</span>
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
              <a href="home" className="nav-link">
                Home
              </a>
              <a href="about" className="nav-link">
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
            <button className="book-btn active">Book A Table</button>
          </div>
        </div>
      </header>

      {/* Booking Section */}
      <section className="booking-section">
        <div className="map-background">
          <div className="map-overlay"></div>
        </div>
        <div className="container">
          <div className="booking-content">
            <div className="booking-header">
              <h1>Book A Table</h1>
              <p>
                We consider all the drivers of change gives you the components you need to change to create a truly
                happens.
              </p>
            </div>
            <div className="booking-form-container">
              <form className="booking-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <div className="input-wrapper">
                      <input type="date" id="date" name="date" defaultValue="2021-01-04" />
                      <span className="input-icon">📅</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="time">Time</label>
                    <div className="select-wrapper">
                      <select id="time" name="time" defaultValue="18:30">
                        <option value="17:00">05:00 PM</option>
                        <option value="17:30">05:30 PM</option>
                        <option value="18:00">06:00 PM</option>
                        <option value="18:30">06:30 PM</option>
                        <option value="19:00">07:00 PM</option>
                        <option value="19:30">07:30 PM</option>
                        <option value="20:00">08:00 PM</option>
                        <option value="20:30">08:30 PM</option>
                        <option value="21:00">09:00 PM</option>
                      </select>
                      <span className="select-arrow">▼</span>
                    </div>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Enter your name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" placeholder="x-xxx-xxx-xxxx" />
                  </div>
                </div>
                <div className="form-group full-width">
                  <label htmlFor="persons">Total Person</label>
                  <div className="select-wrapper">
                    <select id="persons" name="persons" defaultValue="1">
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4 Persons</option>
                      <option value="5">5 Persons</option>
                      <option value="6">6 Persons</option>
                      <option value="7">7 Persons</option>
                      <option value="8">8 Persons</option>
                    </select>
                    <span className="select-arrow">▼</span>
                  </div>
                </div>
                <button type="submit" className="submit-btn">
                  Book A Table
                </button>
              </form>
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
              <h4>Follow Us On Instagram</h4>
              <div className="instagram-grid">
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

export default Book
