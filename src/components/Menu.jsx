import "./Style/home.css"

const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: "Fried Eggs",
      price: 9.99,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "breakfast",
    },
    {
      id: 2,
      name: "Hawaiian Pizza",
      price: 15.99,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "main",
    },
    {
      id: 3,
      name: "Martinez Cocktail",
      price: 7.25,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "drinks",
    },
    {
      id: 4,
      name: "Butterscotch Cake",
      price: 20.99,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "desserts",
    },
    {
      id: 5,
      name: "Mint Lemonade",
      price: 5.89,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "drinks",
    },
    {
      id: 6,
      name: "Chocolate Icecream",
      price: 18.05,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "desserts",
    },
    {
      id: 7,
      name: "Cheese Burger",
      price: 12.55,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "main",
    },
    {
      id: 8,
      name: "Classic Waffles",
      price: 12.99,
      description: "Made with eggs, lettuce, salt, oil and other ingredients.",
      image: "/placeholder.svg?height=200&width=200",
      category: "breakfast",
    },
  ]

  return (
    <div className="menu">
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
              <a href="menu" className="nav-link active">
                Menu
              </a>
              <a href="pages" className="nav-link">
                Pages
              </a>
              <a href="contact" className="nav-link">
                Contact
              </a>
            </nav>
            <button className="book-btn">Book A Table</button>
          </div>
        </div>
      </header>

      {/* Menu Hero */}
      <section className="menu-hero">
        <div className="container">
          <h1>Our Menu</h1>
          <p>
            We consider all the drivers of change gives you the components you need to change to create a truly happens.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="menu-categories">
        <div className="container">
          <div className="category-tabs">
            <button className="tab-btn active">All</button>
            <button className="tab-btn">Breakfast</button>
            <button className="tab-btn">Main Dishes</button>
            <button className="tab-btn">Drinks</button>
            <button className="tab-btn">Desserts</button>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="menu-items">
        <div className="container">
          <div className="menu-grid">
            {menuItems.map((item) => (
              <div key={item.id} className="menu-card">
                <div className="menu-image">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} />
                </div>
                <div className="menu-content">
                  <div className="menu-price">${item.price}</div>
                  <h3 className="menu-name">{item.name}</h3>
                  <p className="menu-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Apps */}
      <section className="delivery-apps">
        <div className="container">
          <div className="delivery-content">
            <div className="delivery-text">
              <h2>You can order through apps</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit enim bibendum sed et aliquet aliquet risus tempor
                semper.
              </p>
            </div>
            <div className="apps-grid">
              <div className="app-logo">
                <span className="uber-eats">UberEats</span>
              </div>
              <div className="app-logo">
                <span className="grubhub">GRUBHUB</span>
              </div>
              <div className="app-logo">
                <span className="postmates">Postmates</span>
              </div>
              <div className="app-logo">
                <span className="doordash">🚪 DoorDash</span>
              </div>
              <div className="app-logo">
                <span className="foodpanda">🐼 foodpanda</span>
              </div>
              <div className="app-logo">
                <span className="deliveroo">🛵 deliveroo</span>
              </div>
              <div className="app-logo">
                <span className="instacart">🥕 Instacart</span>
              </div>
              <div className="app-logo">
                <span className="just-eat">JUST EAT</span>
              </div>
              <div className="app-logo">
                <span className="didi-food">🍜 DiDi Food</span>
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

export default Menu
