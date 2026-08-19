
import './App.css'
import { useEffect, useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'


import hero from './assets/hero.png'

import andesitePlain from './assets/andesite-plain.png'
import andesiteSpeckled from './assets/andesite-speckled.png'
import limestoneIvory from './assets/limestone-ivory.png'
import limestoneGolden from './assets/limestone-golden.png'
import sukabumiGreen from './assets/sukabumi-green.png'
import andesitePlainFacade from './assets/inspirations-web/andesite-plain-facade-01.jpg'
import andesitePlainGarden1 from './assets/inspirations-web/andesite-plain-garden-paving-01.jpg'
import andesitePlainGarden2 from './assets/inspirations-web/andesite-plain-garden-paving-02.jpg'
import andesitePlainWall1 from './assets/inspirations-web/andesite-plain-wall-cladding-01.jpg'
import andesitePlainWall2 from './assets/inspirations-web/andesite-plain-wall-cladding-02.jpg'
import andesiteSpeckledFacade from './assets/inspirations-web/andesite-speckled-facade-01.jpg'
import andesiteSpeckledGarden1 from './assets/inspirations-web/andesite-speckled-garden-paving-01.jpg'
import andesiteSpeckledGarden2 from './assets/inspirations-web/andesite-speckled-garden-paving-02.jpg'
import andesiteSpeckledWall1 from './assets/inspirations-web/andesite-speckled-wall-cladding-01.jpg'
import andesiteSpeckledWall2 from './assets/inspirations-web/andesite-speckled-wall-cladding-02.jpg'
import limestoneGoldenFacade1 from './assets/inspirations-web/limestone-golden-facade-01.jpg'
import limestoneGoldenFacade2 from './assets/inspirations-web/limestone-golden-facade-02.jpg'
import limestoneGoldenWall1 from './assets/inspirations-web/limestone-golden-wall-cladding-01.jpg'
import limestoneGoldenWall2 from './assets/inspirations-web/limestone-golden-wall-cladding-02.jpg'
import limestoneGoldenWall3 from './assets/inspirations-web/limestone-golden-wall-cladding-03.jpg'
import limestoneGoldenWall4 from './assets/inspirations-web/limestone-golden-wall-cladding-04.jpg'
import limestoneGoldenWall5 from './assets/inspirations-web/limestone-golden-wall-cladding-05.jpg'
import limestoneGoldenWall6 from './assets/inspirations-web/limestone-golden-wall-cladding-06.jpg'
import limestoneIvoryFacade1 from './assets/inspirations-web/limestone-ivory-facade-01.jpg'
import limestoneIvoryFacade2 from './assets/inspirations-web/limestone-ivory-facade-02.jpg'
import limestoneIvoryWall1 from './assets/inspirations-web/limestone-ivory-wall-cladding-01.jpg'
import limestoneIvoryWall2 from './assets/inspirations-web/limestone-ivory-wall-cladding-02.jpg'
import limestoneIvoryWall3 from './assets/inspirations-web/limestone-ivory-wall-cladding-03.jpg'
import limestoneIvoryWall4 from './assets/inspirations-web/limestone-ivory-wall-cladding-04.jpg'
import limestoneIvoryWall5 from './assets/inspirations-web/limestone-ivory-wall-cladding-05.jpg'
import sukabumiGreenPool1 from './assets/inspirations-web/sukabumi-green-pool-interior-01.jpg'
import sukabumiGreenPool2 from './assets/inspirations-web/sukabumi-green-pool-interior-02.jpg'
import sukabumiGreenPool3 from './assets/inspirations-web/sukabumi-green-pool-interior-03.jpg'
import sukabumiGreenPool4 from './assets/inspirations-web/sukabumi-green-pool-interior-04.jpg'
import sukabumiGreenWall1 from './assets/inspirations-web/sukabumi-green-wall-cladding-01.jpg'
import insLogo from "./assets/ins-logo.jpeg";
const inspirations = [
  {
    image: andesitePlainFacade,
    stone: 'Andesite Plain',
    application: 'Facade',
    category: 'andesite-plain'
  },

  {
    image: andesitePlainGarden1,
    stone: 'Andesite Plain',
    application: 'Garden Paving',
    category: 'andesite-plain'
  },

  {
    image: andesitePlainGarden2,
    stone: 'Andesite Plain',
    application: 'Garden Paving',
    category: 'andesite-plain'
  },

  {
    image: andesitePlainWall1,
    stone: 'Andesite Plain',
    application: 'Wall Cladding',
    category: 'andesite-plain'
  },

  {
    image: andesitePlainWall2,
    stone: 'Andesite Plain',
    application: 'Wall Cladding',
    category: 'andesite-plain'
  },
  {
  image: andesiteSpeckledFacade,
  stone: 'Andesite Speckled',
  application: 'Facade',
  category: 'andesite-speckled'
},

{
  image: andesiteSpeckledGarden1,
  stone: 'Andesite Speckled',
  application: 'Garden Paving',
  category: 'andesite-speckled'
},

{
  image: andesiteSpeckledGarden2,
  stone: 'Andesite Speckled',
  application: 'Garden Paving',
  category: 'andesite-speckled'
},

{
  image: andesiteSpeckledWall1,
  stone: 'Andesite Speckled',
  application: 'Wall Cladding',
  category: 'andesite-speckled'
},

{
  image: andesiteSpeckledWall2,
  stone: 'Andesite Speckled',
  application: 'Wall Cladding',
  category: 'andesite-speckled'
},
{
  image: limestoneGoldenFacade1,
  stone: 'Limestone Golden',
  application: 'Facade',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenFacade2,
  stone: 'Limestone Golden',
  application: 'Facade',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall1,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall2,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall3,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall4,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall5,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},

{
  image: limestoneGoldenWall6,
  stone: 'Limestone Golden',
  application: 'Wall Cladding',
  category: 'limestone-golden'
},
{
  image: limestoneIvoryFacade1,
  stone: 'Limestone Ivory',
  application: 'Facade',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryFacade2,
  stone: 'Limestone Ivory',
  application: 'Facade',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryWall1,
  stone: 'Limestone Ivory',
  application: 'Wall Cladding',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryWall2,
  stone: 'Limestone Ivory',
  application: 'Wall Cladding',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryWall3,
  stone: 'Limestone Ivory',
  application: 'Wall Cladding',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryWall4,
  stone: 'Limestone Ivory',
  application: 'Wall Cladding',
  category: 'limestone-ivory'
},

{
  image: limestoneIvoryWall5,
  stone: 'Limestone Ivory',
  application: 'Wall Cladding',
  category: 'limestone-ivory'
},
{
  image: sukabumiGreenPool1,
  stone: 'Sukabumi Green',
  application: 'Pool Interior',
  category: 'sukabumi-green'
},

{
  image: sukabumiGreenPool2,
  stone: 'Sukabumi Green',
  application: 'Pool Interior',
  category: 'sukabumi-green'
},

{
  image: sukabumiGreenPool3,
  stone: 'Sukabumi Green',
  application: 'Pool Interior',
  category: 'sukabumi-green'
},

{
  image: sukabumiGreenPool4,
  stone: 'Sukabumi Green',
  application: 'Pool Interior',
  category: 'sukabumi-green'
},

{
  image: sukabumiGreenWall1,
  stone: 'Sukabumi Green',
  application: 'Wall Cladding',
  category: 'sukabumi-green'
}

]
export default function App() {
  const [activeFilter, setActiveFilter] = useState('sukabumi-green')
const [lightboxIndex, setLightboxIndex] = useState(-1)
const [productLightboxIndex, setProductLightboxIndex] = useState(-1)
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
const filteredInspirations =
  activeFilter === 'all'
    ? inspirations
    : inspirations.filter(
        (item) => item.category === activeFilter
      )
    return () => observer.disconnect()
  }, [])
  const filteredInspirations =
    activeFilter === 'all'
      ? inspirations
      : inspirations.filter(
          (item) => item.category === activeFilter
        )
  return (
    <>
      {/* NAVBAR */}

<nav className="navbar">

  <div className="logo">

  <img
    src={insLogo}
    alt="Indonesia Nature Stone"
    className="logo-image"
  />

  <div className="logo-name">
    INDONESIA NATURE STONE
  </div>

</div>

  <div className="nav-links">

    <a href="#home">
      Home
    </a>

    <a href="#products">
      Products
    </a>

    <a href="#inspiration">
      Stone Inspirations
    </a>

    <a href="#about">
      About Us
    </a>

    <a href="#contact">
      Contact
    </a>

  </div>

</nav>
      {/* HERO */}

<section id="home" className="hero">

  <a href="#products" className="hero-button">
    EXPLORE COLLECTION
    <span>→</span>
  </a>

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

    <article
  className="product-card"
  onClick={() => setProductLightboxIndex(0)}
>

  <img
  src={andesitePlain}
  alt="Andesite Stone Plain Flame Finished"
  className="real-product-image"
  width="3375"
  height="3375"
  loading="eager"
  decoding="async"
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
{/* INSPIRATION STONE */}

<section className="inspiration-section" id="inspiration">

  <div className="section-title">
    <span>INSPIRATION</span>
    <h2>STONE INSPIRATION</h2>
    <p>
      Explore how our natural stones bring character,
      texture and timeless beauty to different spaces.
    </p>
  </div>
<div className="inspiration-filters">

  <button
    className={activeFilter === 'andesite-plain' ? 'active' : ''}
    onClick={() => setActiveFilter('andesite-plain')}
  >
    ANDESITE PLAIN
  </button>

  <button
    className={activeFilter === 'andesite-speckled' ? 'active' : ''}
    onClick={() => setActiveFilter('andesite-speckled')}
  >
    ANDESITE SPECKLED
  </button>

  <button
    className={activeFilter === 'limestone-golden' ? 'active' : ''}
    onClick={() => setActiveFilter('limestone-golden')}
  >
    LIMESTONE GOLDEN
  </button>

  <button
    className={activeFilter === 'limestone-ivory' ? 'active' : ''}
    onClick={() => setActiveFilter('limestone-ivory')}
  >
    LIMESTONE IVORY
  </button>

  <button
    className={activeFilter === 'sukabumi-green' ? 'active' : ''}
    onClick={() => setActiveFilter('sukabumi-green')}
  >
    SUKABUMI GREEN
  </button>

</div>
  <div className="inspiration-grid">

    {filteredInspirations.map((item, index) => (

      <div
  className="inspiration-card hidden"
  key={index}
  onClick={() => setLightboxIndex(index)}
>

  <img
    src={item.image}
    alt={`${item.stone} - ${item.application}`}
  />

  <div className="inspiration-zoom">
    <span>+</span>
  </div>

  <div className="inspiration-info">
    <h3>{item.stone}</h3>
    <span>{item.application}</span>
  </div>

</div>

    ))}

  </div>

</section>

      {/* CONTACT */}

<section id="contact" className="contact">

  <div className="contact-container hidden">

    {/* LEFT SIDE */}
    <div className="contact-info">

      <p className="section-label">
        LET'S CONNECT WITH US
      </p>

      <h2>
        GET IN TOUCH
      </h2>

      <p className="contact-description">
        Our dedicated team is always ready to provide personalized assistance.
      </p>

      <p className="contact-description">
        With a dedication to the highest quality, we deliver exceptional
        products to elevate the value and prestige of luxury projects.
      </p>

      {/* SOCIAL MEDIA */}
      <div className="social-links">

        <a
          href="#"
          className="social-box"
          aria-label="Instagram"
        >
          ◎
        </a>

        <a
          href="#"
          className="social-box"
          aria-label="Facebook"
        >
          f
        </a>

        <a
          href="#"
          className="social-box"
          aria-label="WhatsApp"
        >
          ☎
        </a>

        <a
          href="mailto:info@indonesianaturestone.com"
          className="social-box"
          aria-label="Email"
        >
          ✉
        </a>

        <a
          href="#"
          className="social-box"
          aria-label="YouTube"
        >
          ▶
        </a>

      </div>

    </div>


    {/* RIGHT SIDE */}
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

{/* INSPIRATION LIGHTBOX */}

<Lightbox
  open={lightboxIndex >= 0}
  close={() => setLightboxIndex(-1)}
  index={lightboxIndex}
  slides={filteredInspirations.map((item) => ({
    src: item.image,
    title: item.stone,
    description: item.application
  }))}
/>
<Lightbox
  open={productLightboxIndex >= 0}
  close={() => setProductLightboxIndex(-1)}
  index={productLightboxIndex}
  slides={[
    {
      src: andesitePlain,
      title: 'Andesite Stone',
      description: 'Plain Flame Finished'
    },
    {
      src: andesiteSpeckled,
      title: 'Andesite Stone',
      description: 'Speckled Flame Finished'
    },
    {
      src: limestoneIvory,
      title: 'Limestone',
      description: 'Ivory White'
    },
    {
      src: limestoneGolden,
      title: 'Limestone',
      description: 'Golden'
    },
    {
      src: sukabumiGreen,
      title: 'Sukabumi Green',
      description: 'Natural Stone'
    }
  ]}
/>
</>
)
}