
import './App.css'
import { useEffect } from 'react'

import hero from './assets/hero.png'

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

    <p className="hero-label">
      INDONESIAN NATURAL STONE
    </p>

    <h1>
      NATURE
      <br />
      <span>CRAFTED</span>
      <br />
      FOR ARCHITECTURE
    </h1>

    <p className="hero-description">
      Premium natural stone from Indonesia,
      selected for timeless architectural
      and interior applications.
    </p>

    <a href="#products" className="hero-button">
      EXPLORE COLLECTION
      <span>→</span>
    </a>

  </div>

</section>

{/* ABOUT */}

<section id="about" className="about">

  <div className="about-container hidden">

    <div className="about-text">

      <p className="section-label">
        ABOUT INDONESIA NATURE STONE
      </p>

      <h2>
        Natural Stone,
        <br />
        <span>Timeless Character.</span>
      </h2>

      <p className="about-description">
        Indonesia Nature Stone is a natural stone supplier
        from Indonesia, providing carefully selected stone
        for architectural, interior, and landscape projects.
      </p>

      <p className="about-description">
        From the unique character of Indonesian stone to
        carefully prepared finishes, we focus on quality,
        consistency, and reliable service for every project.
      </p>

      <div className="about-stats">

        <div>
          <strong>01</strong>
          <span>Indonesian Origin</span>
        </div>

        <div>
          <strong>05+</strong>
          <span>Natural Stone Products</span>
        </div>

        <div>
          <strong>100%</strong>
          <span>Natural Character</span>
        </div>

      </div>

    </div>

    <div className="about-image">

      <div className="about-image-frame">

        <img
          src={hero}
          alt="Indonesia Natural Stone"
        />

      </div>

      <span className="about-image-label">
        INDONESIA / NATURAL STONE
      </span>

    </div>

  </div>

</section>

{/* PRODUCTS */}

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


    {/* 01 — ANDESITE PLAIN */}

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
          Premium Indonesian andesite stone
          featuring a clean plain surface with
          a distinctive flame finished texture.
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


    {/* 02 — ANDESITE SPECKLED */}

    <article className="product-card">

      <img
        src={andesiteSpeckled}
        alt="Andesite Stone Speckled Flame Finished"
        className="real-product-image"
      />

      <div className="product-content">

        <span className="product-number">
          02 / ANDESITE STONE
        </span>

        <h3>
          ANDESITE STONE
          <br />
          SPECKLED FLAME FINISHED
        </h3>

        <p>
          Natural Indonesian andesite stone
          with distinctive speckled patterns
          and a flame finished surface.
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


    {/* 03 — LIMESTONE IVORY WHITE */}

    <article className="product-card">

      <img
        src={limestoneIvory}
        alt="Limestone Ivory White"
        className="real-product-image"
      />

      <div className="product-content">

        <span className="product-number">
          03 / LIMESTONE
        </span>

        <h3>
          LIMESTONE
          <br />
          IVORY WHITE
        </h3>

        <p>
          Elegant ivory white limestone with
          a soft natural appearance, ideal for
          modern architectural applications.
        </p>

        <div className="product-footer">

          <span>
            Limestone
          </span>

          <a href="#contact">
            REQUEST QUOTATION →
          </a>

        </div>

      </div>

    </article>


    {/* 04 — LIMESTONE GOLDEN */}

    <article className="product-card">

      <img
        src={limestoneGolden}
        alt="Limestone Golden"
        className="real-product-image"
      />

      <div className="product-content">

        <span className="product-number">
          04 / LIMESTONE
        </span>

        <h3>
          LIMESTONE
          <br />
          GOLDEN
        </h3>

        <p>
          Warm golden limestone with natural
          character, suitable for elegant
          interior and exterior applications.
        </p>

        <div className="product-footer">

          <span>
            Limestone
          </span>

          <a href="#contact">
            REQUEST QUOTATION →
          </a>

        </div>

      </div>

    </article>


    {/* 05 — SUKABUMI GREEN */}

    <article className="product-card">

      <img
        src={sukabumiGreen}
        alt="Sukabumi Green Stone"
        className="real-product-image"
      />

      <div className="product-content">

        <span className="product-number">
          05 / NATURAL STONE
        </span>

        <h3>
          SUKABUMI
          <br />
          GREEN STONE
        </h3>

        <p>
          Distinctive natural green stone from
          Sukabumi, Indonesia, known for its
          unique color and natural character.
        </p>

        <div className="product-footer">

          <span>
            Green Stone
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