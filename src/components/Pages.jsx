import "./Style/Page.css"
import { Link } from "react-router-dom"

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How to prepare a delicious gluten free sushi",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      title: "Exclusive baking lessons from the pastry king",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      title: "How to prepare the perfect fries in an air fryer",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 4,
      title: "How to prepare delicious chicken tenders",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 5,
      title: "5 great cooking gadgets you can buy to save time",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 6,
      title: "The secret tips & tricks to prepare a perfect burger",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 7,
      title: "7 delicious cheesecake recipes you can prepare",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 8,
      title: "5 great pizza restaurants you should visit this city",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 9,
      title: "5 great cooking gadgets you can buy to save time",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 10,
      title: "How to prepare a delicious gluten free sushi",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 11,
      title: "Top 20 simple and quick desserts for kids",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 12,
      title: "Top 20 simple and quick desserts for kids",
      date: "January 3, 2023",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="blog">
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
              <a href="pages" className="nav-link active">
                Pages
              </a>
              <a href="contact" className="nav-link">
                Contact
                 </a>
            </nav>
            <Link to="/
            Book">
            <button className="book-btn">Book A Table</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Blog Hero */}
      <section className="blog-hero">
        <div className="container">
          <h1>Our Blog & Articles</h1>
          <p>
            We consider all the drivers of change gives you the components you need to change to create a truly happens.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="blog-posts">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-image">
                  <img src={post.image || "/placeholder.svg"} alt={post.title} />
                </div>
                <div className="blog-content">
                  <span className="blog-date">{post.date}</span>
                  <h3 className="blog-title">{post.title}</h3>
                </div>
              </article>
            ))}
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

export default Blog
