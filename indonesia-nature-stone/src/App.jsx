
import './App.css'
import { useEffect, useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import {
  Gem,
  Globe2,
  Zap,
  Boxes,
  Heart,
  UsersRound,
  PhoneCall,
} from "lucide-react";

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
     ```jsx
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

    <a
      href="https://wa.me/6281944888802"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-whatsapp"
    >
      <span className="phone-icon"></span>
      Contact Us
    </a>

  </div>

</nav>
```

     {/* HERO */}

<section id="home" className="hero">

  <div className="hero-content">

    <a href="#products" className="hero-button">
      EXPLORE COLLECTION
      <span>→</span>
    </a>

  </div>

</section>
{/* ABOUT / OUR ADVANTAGES */}

<section id="about" className="about">

  <div className="advantages-container">

    {/* HEADING */}
    <div className="section-heading hidden">

  <p className="section-label">
    PHILOSOPHY
  </p>

  <h2>
    Our Advantages
  </h2>

  <p>
    excellence embedded in every step, from quarry to global delivery.
  </p>

</div>

    {/* ADVANTAGES CARDS */}
    <div className="advantages-grid">

      {/* 01 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <Gem size={42} strokeWidth={1.2} />
        </div>

        <h3>Premium<br />Quality Stone</h3>

        <p>
          Delivers carefully selected natural stones with superior
          quality and consistency.
        </p>

      </div>


      {/* 02 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <Globe2 size={42} strokeWidth={1.2} />
        </div>

        <h3>Trusted Export<br />Expertise</h3>

        <p>
          Extensive experience in international exports with secure
          packaging and logistics.
        </p>

      </div>


      {/* 03 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <Zap size={42} strokeWidth={1.2} />
        </div>

        <h3>Fast & Responsive<br />Service</h3>

        <p>
          Professional team dedicated to providing quick, clear
          responses to global inquiries.
        </p>

      </div>


      {/* 04 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <Boxes size={42} strokeWidth={1.2} />
        </div>

        <h3>Ready & Extensive<br />Stock</h3>

        <p>
          Robust warehouse management and sourcing to fulfill
          large-scale demands seamlessly.
        </p>

      </div>


      {/* 05 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <Heart size={42} strokeWidth={1.2} />
        </div>

        <h3>Customer-Centric<br />Approach</h3>

        <p>
          Personalized service and meticulous attention to detail
          for complete satisfaction.
        </p>

      </div>


      {/* 06 */}
      <div className="advantage-card">

        <div className="advantage-icon">
          <UsersRound size={42} strokeWidth={1.2} />
        </div>

        <h3>Professional<br />Partnership</h3>

        <p>
          Fosters long-term partnerships based on trust,
          transparency, and reliability.
        </p>

      </div>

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
          Price Starting From: $13,00 /m2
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
          Price Starting From: $13,00/m2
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
         Price Starting From: $40,00/m2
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
          Price Starting From: $46,00 /m2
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
          Price Starting From: $29,00 /m2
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

  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/indonesianaturestone/"
    className="social-box"
    aria-label="Instagram"
    target="_blank"
    rel="noreferrer"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  </a>

  {/* FACEBOOK */}
  <a
    href="https://www.facebook.com/profile.php?id=61566692240640"
    className="social-box"
    aria-label="Facebook"
    target="_blank"
    rel="noreferrer"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3.5l.5-4H13V9c0-.7.3-1 1-1z" />
    </svg>
  </a>

  {/* WHATSAPP */}
  <a
    href="https://wa.me/6281944888802"
    className="social-box"
    aria-label="WhatsApp"
    target="_blank"
    rel="noreferrer"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 4.9A10 10 0 0 0 3.5 17.1L3 21l3.9-1a10 10 0 0 0 13.1-15.1Z" />
      <path d="M8.5 7.8c.2-.3.4-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.1.1-.1.3 0 .5.3.6 1 1.5 2.1 2.1.2.1.4.1.5 0l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .3-.1.5-.3.7-.4.4-1 .6-1.6.5-1.1-.2-2.3-.8-3.5-1.9-1.1-1-1.9-2.2-2.2-3.3-.2-.7-.1-1.4.3-1.9Z" />
    </svg>
  </a>

  {/* EMAIL */}
  <a
    href="mailto:indonesianaturestone@gmail.com"
    className="social-box"
    aria-label="Email"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  </a>

  {/* YOUTUBE */}
  <a
    href="https://www.youtube.com/@indonesianaturestone"
    className="social-box"
    aria-label="YouTube"
    target="_blank"
    rel="noreferrer"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 8.2a2.8 2.8 0 0 0-2-2C17.3 5.7 12 5.7 12 5.7s-5.3 0-7 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2.6 12c0 1.3.1 2.6.4 3.8a2.8 2.8 0 0 0 2 2c1.7.5 7 .5 7 .5s5.3 0 7-.5a2.8 2.8 0 0 0 2-2c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8Z" />
      <path d="m10 9 5 3-5 3V9Z" />
    </svg>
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
        href="https://wa.me/6281944888802"
        className="contact-us-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Us on WhatsApp"
      >
        <PhoneCall size={20} strokeWidth={1.6} />
        <span>Contact Us</span>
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