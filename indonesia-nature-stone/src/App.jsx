import './App.css'
import { useEffect } from 'react'

export default function App() {

  useEffect(() => {
    const elements = document.querySelectorAll('.hidden')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
        }
      })
    }, {
      threshold: 0.2
    })

    elements.forEach(el => observer.observe(el))
  }, [])

  return (
    <>
    <a
  href="https://wa.me/6281234567890"
  className="whatsapp-float"
  target="_blank"
  rel="noreferrer"
>
  💬
</a>
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* HERO */}
      <section id="home" className="hero hidden">
        <div className="hero-content">
          <h1>INDONESIA NATURAL STONE</h1>
          <p>Premium Natural Stone for Modern Design</p>
          <button className="btn">Explore</button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about hidden">
        <div className="about-container">
          <div className="about-text">
            <h1>About Us</h1>
            <p>Kami supplier batu alam premium dari Indonesia.</p>
            <p>Kualitas tinggi untuk rumah, hotel, dan proyek besar.</p>
          </div>

          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6" />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="products hidden">
        <h1>Our Products</h1>

        <div className="product-grid">
          <div className="card">
            <h3>Green Stone</h3>
            <p>Natural stone premium</p>
          </div>

          <div className="card">
            <h3>White Marble</h3>
            <p>Elegant interior design</p>
          </div>

          <div className="card">
            <h3>Black Lava</h3>
            <p>Strong outdoor material</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="gallery hidden">
        <h1>Gallery</h1>

        <div className="gallery-grid">
          <div className="img-box">Stone 1</div>
          <div className="img-box">Stone 2</div>
          <div className="img-box">Stone 3</div>
          <div className="img-box">Stone 4</div>
          <div className="img-box">Stone 5</div>
          <div className="img-box">Stone 6</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact hidden">
        <h1>Contact Us</h1>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send</button>
        </form>
      </section>
    </>
  )
}
