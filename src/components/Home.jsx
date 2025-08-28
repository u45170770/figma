"use client"

import { Link } from "react-router-dom"
import "./Style/home.css"
import Aka from "../assets/Images/Aka.png"
import uka from "../assets/Images/uka.png"
import rasm from "../assets/Images/rasm.png"
import opa from "../assets/Images/opa.png"
import { useEffect, useState } from "react"

function Home() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/comments/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Serverdan xatolik keldi")
        }
        return response.json()
      })
      .then((data) => {
        setComments(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <h1>Yuklanmoqda.....</h1>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <h1>Ma'lumot yuklashda xatolik berdi: {error}</h1>
      </div>
    )
  }

  return (
    <div className="home">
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
              <Link to="/" className="nav-link active">
                Home
              </Link>
              <Link to="/about" className="nav-link">
                About
              </Link>
              <Link to="/menu" className="nav-link">
                Menu
              </Link>
              <Link to="/blog" className="nav-link">
                Pages
              </Link>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </nav>
            <Link to="/book">
              <button className="book-btn">Book A Table</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Best food for your taste</h1>
              <p>Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.</p>
              <div className="hero-buttons">
                <Link to="/book">
                  <button className="btn-primary">Book A Table</button>
                </Link>
                <Link to="/menu">
                  <button className="btn-secondary">Explore Menu</button>
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <img src={Aka || "/placeholder.svg"} alt="Delicious food preparation" />
            </div>
          </div>
        </div>
      </section>

      {/* Browse Menu Section */}
      <section className="browse-menu">
        <div className="container">
          <h2>Browse Our Menu</h2>
          <div className="menu-grid">
            <div className="menu-card">
              <div className="menu-icon">🍳</div>
              <h3>Breakfast</h3>
              <p>In the new era of technology we look in the future with certainty and pride for our life.</p>
              <Link to="/menu" className="explore-link">
                Explore Menu
              </Link>
            </div>
            <div className="menu-card">
              <div className="menu-icon">🍽️</div>
              <h3>Main Dishes</h3>
              <p>In the new era of technology we look in the future with certainty and pride for our life.</p>
              <Link to="/menu" className="explore-link">
                Explore Menu
              </Link>
            </div>
            <div className="menu-card">
              <div className="menu-icon">🥤</div>
              <h3>Drinks</h3>
              <p>In the new era of technology we look in the future with certainty and pride for our life.</p>
              <Link to="/menu" className="explore-link">
                Explore Menu
              </Link>
            </div>
            <div className="menu-card">
              <div className="menu-icon">🍰</div>
              <h3>Desserts</h3>
              <p>In the new era of technology we look in the future with certainty and pride for our life.</p>
              <Link to="/menu" className="explore-link">
                Explore Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Healthy Food Section */}
      <section className="healthy-food">
        <div className="container">
          <div className="healthy-content">
            <div className="healthy-image">
              <img src={uka || "/placeholder.svg"} alt="Healthy Food" />
            </div>
            <div className="healthy-text">
              <h2>We provide healthy food for your family.</h2>
              <p>
                Our story began with a vision to create a unique dining experience that merges fine dining, exceptional
                service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots
                while infusing a global palate.
              </p>
              <p>
                At place, we believe that dining is not just about food, but also about the overall experience. Our
                staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.
              </p>
              <Link to="/about">
                <button className="btn-secondary">More About Us</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="events">
        <div className="container">
          <h2>We also offer unique services for your events</h2>
          <div className="events-grid">
            <div className="event-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Caterings" />
              <h3>Caterings</h3>
              <p>In the new era of technology we look in the future with certainty for our life.</p>
            </div>
            <div className="event-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Birthdays" />
              <h3>Birthdays</h3>
              <p>In the new era of technology we look in the future with certainty for our life.</p>
            </div>
            <div className="event-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Weddings" />
              <h3>Weddings</h3>
              <p>In the new era of technology we look in the future with certainty for our life.</p>
            </div>
            <div className="event-card">
              <img src="/placeholder.svg?height=200&width=300" alt="Events" />
              <h3>Events</h3>
              <p>In the new era of technology we look in the future with certainty for our life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="delivery">
        <div className="container">
          <div className="delivery-content">
            <div className="delivery-images">
              <img src={rasm || "/placeholder.svg"} alt="Chef" className="chef-img" />
              <img src={opa || "/placeholder.svg"} alt="Food" className="food-img" />
            </div>
            <div className="delivery-text">
              <h2>Fastest Food Delivery in City</h2>
              <p>
                Our visual designer lets you quickly and of drag a down your way to customapps for both keep desktop.
              </p>
              <div className="delivery-features">
                <div className="feature">
                  <span className="feature-icon">🕐</span>
                  <span>Delivery within 30 minutes</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">💰</span>
                  <span>Best Offer & Prices</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🛒</span>
                  <span>Online Services Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Comments Section */}
      <section className="customer-comments">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="comments-grid">
            {comments.map((comment) => (
              <div key={comment.id} className="comment-card">
                <div className="comment-image">
                  <img src={comment.images || "/placeholder.svg"} alt={comment.title} />
                </div>
                <div className="comment-content">
                  <h3>"{comment.title}"</h3>
                  <p>{comment.description}</p>
                  <div className="customer-info">
                    <div className="customer-details">
                      <strong>{comment.full_name}</strong>
                      <span>{new Date(comment.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog">
        <div className="container">
          <div className="blog-header">
            <h2>Our Blog & Articles</h2>
            <Link to="/blog">
              <button className="btn-primary">Read All Articles</button>
            </Link>
          </div>
          <div className="blog-grid">
            <div className="blog-card main-article">
              <img src="/placeholder.svg?height=300&width=400" alt="Burger" />
              <div className="blog-content">
                <span className="blog-date">January 3, 2023</span>
                <h3>The secret tips & tricks to prepare a perfect burger & pizza for our customers</h3>
                <p>
                  Lorem ipsum dolor sit amet consectetur of a adipiscing elitilmim semper adipiscing massa gravida nisi
                  cras enim quis nibholm varius amet gravida ut facilisis neque egestas.
                </p>
              </div>
            </div>
            <div className="blog-sidebar">
              <div className="blog-card small">
                <img src="/placeholder.svg?height=100&width=150" alt="Salad" />
                <div>
                  <span className="blog-date">January 3, 2023</span>
                  <h4>How to prepare the perfect french fries in an air fryer</h4>
                </div>
              </div>
              <div className="blog-card small">
                <img src="/placeholder.svg?height=100&width=150" alt="Meat" />
                <div>
                  <span className="blog-date">January 3, 2023</span>
                  <h4>How to prepare delicious chicken tenders</h4>
                </div>
              </div>
              <div className="blog-card small">
                <img src="/placeholder.svg?height=100&width=150" alt="Dessert" />
                <div>
                  <span className="blog-date">January 3, 2023</span>
                  <h4>7 delicious cheesecake recipes you can prepare</h4>
                </div>
              </div>
              <div className="blog-card small">
                <img src="/placeholder.svg?height=100&width=150" alt="Pizza" />
                <div>
                  <span className="blog-date">January 3, 2023</span>
                  <h4>5 great pizza restaurants you should visit this city</h4>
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
              <p>In the new era of technology we look a future with certainty and pride to for our company and.</p>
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
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/contact">Contact</Link>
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
            <div className="footer-admin">
              <h4>Admin Access</h4>
              <Link to="/admin" className="admin-link">
                🔐 Admin Panel
              </Link>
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

export default Home
