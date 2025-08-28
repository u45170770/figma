import "./Style/BlogDetails.css"

import { Link } from "react-router-dom"
const BlogDetails = () => {
  const relatedPosts = [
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
  ]

  return (
    <div className="blog-details">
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
            <Link to="/Book">
            <button className="book-btn">Book A Table</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Blog Article */}
      <article className="blog-article">
        <div className="container">
          <header className="article-header">
            <h1>The secret tips & tricks to prepare a perfect burger & pizza for our customers</h1>
          </header>

          <div className="article-image">
            <img src="/placeholder.svg?height=400&width=600" alt="Delicious noodle bowl with meat and vegetables" />
          </div>

          <div className="article-content">
            <section className="content-section">
              <h2>What do you need to prepare a home-made burger?</h2>
              <p>
                Creating the perfect burger and pizza is an art, combining ingredients, techniques, and passion to craft
                dishes that truly delight the palate. Today, we'll unveil some closely guarded secrets and insider tips
                for mastering these beloved staples of the culinary world.
              </p>
              <ol>
                <li>
                  <strong>Quality Beef:</strong> The heart of a perfect burger is top-notch beef. Opt for fresh,
                  high-quality ground beef with a fat content of about 20% for the juiciest, most flavorful results.
                </li>
                <li>
                  <strong>Seasoning:</strong> Simplicity is key here. A generous pinch of salt and black pepper just
                  before cooking will enhance the beef's natural flavors without overwhelming them.
                </li>
                <li>
                  <strong>Don't Overwork the Meat:</strong> When forming your patties, be gentle. Overworking the meat
                  can lead to dense, tough burgers. You want a patty that's firm enough to hold together, but not
                  compressed.
                </li>
                <li>
                  <strong>Cooking:</strong> High heat is crucial. Whether you're grilling or pan-searing, make sure your
                  cooking surface is hot enough to form a nice crust on the patty, sealing in those delicious juices.
                </li>
                <li>
                  <strong>Resting:</strong> Allow your cooked burgers to rest for a few minutes before serving. This
                  lets the juices redistribute throughout the patty, ensuring a moist and flavorful bite.
                </li>
              </ol>
            </section>

            <section className="content-section">
              <h2>What are the right ingredients to make it delicious?</h2>
              <p>
                Creating the perfect burger and pizza is an art, combining ingredients, techniques, and passion to craft
                dishes that truly delight the palate. Today, we'll unveil some closely guarded secrets and insider tips
                for mastering these beloved staples of the culinary world.
              </p>
              <ol>
                <li>
                  <strong>Quality Beef:</strong> The heart of a perfect burger is top-notch beef. Opt for fresh,
                  high-quality ground beef with a fat content of about 20% for the juiciest, most flavorful results.
                </li>
                <li>
                  <strong>Seasoning:</strong> Simplicity is key here. A generous pinch of salt and black pepper just
                  before cooking will enhance the beef's natural flavors without overwhelming them.
                </li>
                <li>
                  <strong>Don't Overwork the Meat:</strong> When forming your patties, be gentle. Overworking the meat
                  can lead to dense, tough burgers. You want a patty that's firm enough to hold together, but not
                  compressed.
                </li>
                <li>
                  <strong>Cooking:</strong> High heat is crucial. Whether you're grilling or pan-searing, make sure your
                  cooking surface is hot enough to form a nice crust on the patty, sealing in those delicious juices.
                </li>
                <li>
                  <strong>Resting:</strong> Allow your cooked burgers to rest for a few minutes before serving. This
                  lets the juices redistribute throughout the patty, ensuring a moist and flavorful bite.
                </li>
              </ol>
            </section>

            <div className="article-image">
              <img src="/placeholder.svg?height=400&width=600" alt="Burger with fries and salad on a plate" />
            </div>

            <section className="content-section">
              <h2>What are the right ingredients to make it delicious?</h2>
              <p>
                Prom facilibus nec mauris a sodales, sed elementum mi tincidunt. Sed eget viverra egestas nec in
                consequat. Fusce sodales ligula a lacinia tellus facilibus, in ligula porttitor ac, consectetur nec,
                bibendum ac, lorem. Lorem ipsum dolor sit amet, consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet, consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet
                consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem
                ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna adipiscing praesent velit
                viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit lobortis arcu enim urna
                adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet consectetur adipiscing elit
                lobortis arcu enim urna adipiscing praesent velit viverra sit semper lorem ipsum dolor sit amet.
              </p>
            </section>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="related-articles">
        <div className="container">
          <h2>Read More Articles</h2>
          <p>
            We consider all the drivers of change gives you the components you need to change to create a truly happens.
          </p>
          <div className="related-grid">
            {relatedPosts.map((post) => (
              <article key={post.id} className="related-card">
                <div className="related-image">
                  <img src={post.image || "/placeholder.svg"} alt={post.title} />
                </div>
                <div className="related-content">
                  <span className="related-date">{post.date}</span>
                  <h3 className="related-title">{post.title}</h3>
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

export default BlogDetails
