
import './App.css'
import { useEffect } from 'react'

import andesitePlain from './assets/andesite-plain.png'
import andesiteSpeckled from './assets/andesite-speckled.png'
import limestoneIvory from './assets/limestone-ivory.png'
import limestoneGolden from './assets/limestone-golden.png'
import sukabumiGreen from './assets/sukabumi-green.png'
export default function App() {

  useEffect(() => {
    const elements = document.querySelectorAll('.hidden')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
        }
      })
    }, {
      threshold: 0.2
    })

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          <span>INDONESIA</span>
          <small>NATURE STONE</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>


      {/* HERO */}

      <section id="home" className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content hidden">

          <p className="hero-small">
            PREMIUM NATURAL STONE FROM INDONESIA
          </p>

          <h1>
            Nature's Beauty.
            <br />
            <span>Crafted to Last.</span>
          </h1>

          <p className="hero-description">
            Premium natural stone supplier from Indonesia,
            delivering timeless materials for residential,
            hospitality, and architectural projects worldwide.
          </p>

          <div className="hero-buttons">

            <a href="#products" className="btn">
              Explore Products
            </a>

            <a href="#contact" className="btn-outline">
              Contact Us
            </a>

          </div>

        </div>

        <div className="scroll-down">
          ↓
        </div>

      </section>


      {/* ABOUT */}

      <section id="about" className="about">

        <div className="about-container hidden">

          <div className="about-image">

            <img
              src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6"
              alt="Natural stone"
            />

          </div>

          <div className="about-text">

            <p className="section-label">
              WHO WE ARE
            </p>

            <h2>
              Natural Stone.
              <br />
              <span>Natural Elegance.</span>
            </h2>

            <p>
              Indonesia Nature Stone is a natural stone supplier
              dedicated to providing premium materials sourced
              from Indonesia.
            </p>

            <p>
              Our products combine natural beauty, durability,
              and timeless character — perfect for modern
              architecture and interior design.
            </p>

            <a href="#contact" className="text-link">
              Learn More →
            </a>

          </div>

        </div>

      </section>


      {/* PRODUCTS */}

      ```jsx id="n8q4vb"
{/* PRODUCTS */}

{/* ANDESITE STONE PLAIN FLAME FINISHED */}

<article className="product-card">

  <img
    src={andesitePlain}
    alt="Andesite Stone Plain Flame Finished"
    className="real-product-image"
  />

  <div className="product-content">

    <span className="product-number">
      01 / ANDESITE STONE
    </span>

    <h3>
      ANDESITE STONE
      <br />
      PLAIN FLAME FINISHED
    </h3>

    <p>
      Premium Indonesian andesite stone with
      a distinctive plain surface and flame
      finished texture.
    </p>

    <div className="product-footer">

      <span>
        Natural Stone
      </span>

      <a href="#contact">
        REQUEST QUOTATION →
      </a>

    </div>

  </div>

</article>

<section id="products" className="products">

  <div className="section-heading hidden">

    <p className="section-label">
      OUR COLLECTION
    </p>

    <h2>
      Natural Stone Collection
    </h2>

    <p>
      Carefully selected natural stone from Indonesia,
      prepared for architectural and interior projects.
    </p>

  </div>


  <div className="product-grid hidden">


  {/* GREEN STONE */}

<article className="product-card">

  <img
    src={andesitePlain}
    alt="Andesite Stone Plain"
    className="real-product-image"
  />

  <div className="product-content">

    <span className="product-number">
      01 / NATURAL STONE
    </span>

    <h3>
      Andesite Stone
    </h3>

    <p>
      Plain surface with flame finished texture,
      suitable for architectural applications.
    </p>

    <div className="product-footer">

      <span>
        Architecture
      </span>

      <a href="#contact">
        REQUEST QUOTATION →
      </a>

    </div>

  </div>

</article>


    {/* WHITE MARBLE */}

    <article className="product-card">

      <div className="product-image white-marble">

        <span className="product-tag">
          ELEGANT
        </span>

      </div>

      <div className="product-content">

        <span className="product-number">
          02 / MARBLE
        </span>

        <h3>
          White Marble
        </h3>

        <p>
          Elegant natural marble with refined
          tones and timeless character for
          sophisticated spaces.
        </p>

        <div className="product-footer">

          <span>
            Interior
          </span>

          <a href="#contact">
            REQUEST QUOTATION →
          </a>

        </div>

      </div>

    </article>


    {/* BLACK LAVA */}

    <article className="product-card">

      <div className="product-image black-lava">

        <span className="product-tag">
          DURABLE
        </span>

      </div>

      <div className="product-content">

        <span className="product-number">
          03 / VOLCANIC
        </span>

        <h3>
          Black Lava Stone
        </h3>

        <p>
          Strong volcanic stone with a bold
          natural texture suitable for outdoor
          and architectural applications.
        </p>

        <div className="product-footer">

          <span>
            Outdoor
          </span>

          <a href="#contact">
            REQUEST QUOTATION →
          </a>

        </div>

      </div>

    </article>

  </div>

</section>


      {/* GALLERY */}

      <section id="gallery" className="gallery">

        <div className="section-heading hidden">

          <p className="section-label">
            OUR WORK
          </p>

          <h2>
            Inspired by Nature
          </h2>

        </div>


        <div className="gallery-grid hidden">

          <div className="gallery-item gallery-one">
            <span>Natural Stone</span>
          </div>

          <div className="gallery-item gallery-two">
            <span>Architecture</span>
          </div>

          <div className="gallery-item gallery-three">
            <span>Interior</span>
          </div>

          <div className="gallery-item gallery-four">
            <span>Landscape</span>
          </div>

        </div>

      </section>


      {/* CONTACT */}

      <section id="contact" className="contact">

        <div className="contact-container hidden">

          <div className="contact-info">

            <p className="section-label">
              GET IN TOUCH
            </p>

            <h2>
              Let's Create
              <br />
              <span>Something Timeless.</span>
            </h2>

            <p>
              Looking for premium natural stone
              for your next project?
              Let's talk.
            </p>

            <div className="contact-details">

              <p>📍 Indonesia</p>

              <p>
                ✉ info@indonesianaturestone.com
              </p>

              <p>
                ☎ +62 812 3456 7890
              </p>

            </div>

          </div>


          <form
            className="contact-form"
            onSubmit={(e) => e.preventDefault()}
          >

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              placeholder="Tell us about your project..."
            ></textarea>

            <button type="submit">
              SEND MESSAGE →
            </button>

          </form>

        </div>

      </section>


      {/* FOOTER */}

      <footer>

        <div className="footer-logo">
          INDONESIA NATURE STONE
        </div>

        <p>
          Premium Natural Stone from Indonesia
        </p>

        <div className="footer-line"></div>

        <small>
          © 2026 Indonesia Nature Stone. All Rights Reserved.
        </small>

      </footer>


      {/* WHATSAPP */}

      <a
        href="https://wa.me/6281234567890"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
      >
        💬
      </a>

    </>
  )
}