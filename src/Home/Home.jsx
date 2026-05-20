import React, { useRef } from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import Footer from '../components/Footer'

const categories = [
  { title: 'WOMEN', image: '/women.jpg' },
  { title: 'MEN', image: '/Men.jpg' },
  { title: 'KIDS', image: '/Kid.jpg' },
]

const trendingProducts = [
  {
    title: 'Pockman Violet Relaxed Fit Premium Cotton T-Shirt for Men',
    image: '/Purple mens.jpg',
    price: '399.0',
    color: '#8b12d8',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL', '7XL', '8XL', '9XL'],
  },
  {
    title: 'Relaxed Style for Any Occasion: POCKMAN White Cotton Oversize T-Shirt - Perfect for Casual Outings',
    image: '/White women.jpg',
    price: '299.0',
    color: '#ffffff',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL', '7XL', '8XL', '9XL'],
  },
  {
    title: 'PockMAN Oversized Solid Cotton Terry Classic Dark Grey Tee',
    image: '/Grey Boy.jpg',
    price: '499.0',
    color: '#454545',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL', '7XL', '8XL', '9XL'],
  },
  {
    title: 'PockMAN Men Cotton Terry Chain Stich Royal Blue Vest',
    image: '/Blue boys.jpg',
    price: '399.0',
    color: '#202cd2',
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL', '7XL', '8XL', '9XL'],
  },
]

const popularCategories = [
  { title: 'VEST', image: '/VEST.jpg' },
  { title: 'VEST', image: '/Vests.jpg' },
  { title: 'DRESS', image: '/Dress.jpg' },
  { title: 'JOGGER', image: '/JOGGER.jpg' },
]

const galleryImages = ['/Dress.jpg', '/Blue boys.jpg', '/VEST.jpg']

const smallProducts = [
  {
    title: 'Pockman Heavy Gauge Terry Cotton Oversized fit Tshirt',
    image: '/Men.jpg',
    price: '399.0',
    category: 'Men',
  },
  {
    title: 'PockMAN Graphic Glory: Oversized Cotton T-Shirt for Fashion-Forward Men',
    image: '/Kid.jpg',
    price: '499.0',
    category: 'Men',
  },
  {
    title: 'Retro Gamer Chic: Women’s Oversized Graphics Tee',
    image: '/women.jpg',
    price: '499.0',
    category: 'Oversized T-shirts',
  },
  {
    title: 'Men Stylish Regular Fit Colorblocked Sweatshirt',
    image: '/Purple mens.jpg',
    price: '399.0',
    category: 'Men',
  },
  {
    title: 'Men Pure Cotton Terry Black Oversized Tshirt',
    image: '/Blue boys.jpg',
    price: '399.0',
    category: 'Men',
  },
]

function Home() {
  const popularRef = useRef(null)

  const scrollPopular = (direction) => {
    if (!popularRef.current) return
    popularRef.current.scrollBy({
      left: direction * 310,
      behavior: 'smooth',
    })
  }

  return (
    <div className='home-page' id='top'>
      <Header />
      <Navbar />

      <main>
        <section className='hero-section'>
          <img src='/pockman.png' alt='Pockman oversized t-shirt story collection' />
        </section>

        <section className='category-section' aria-label='Shop categories'>
          <div className='category-grid'>
            {categories.map((category) => (
              <a className='category-card' href='/' key={category.title}>
                <img src={category.image} alt={`${category.title} collection`} />
                <span>{category.title}</span>
              </a>
            ))}
          </div>
        </section>

        <section className='products-section' aria-labelledby='trending-title'>
          <SectionTitle id='trending-title'>TRENDING TODAY</SectionTitle>
          <div className='product-grid'>
            {trendingProducts.map((product) => (
              <article className='product-card' key={product.title}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p>From: ₹{product.price}</p>
                <span className='color-chip' style={{ backgroundColor: product.color }} />
                <div className='size-row'>
                  {product.sizes.map((size) => (
                    <span key={size}>{size}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <button className='outline-button'>LOAD MORE</button>
        </section>

        <section className='popular-section' aria-labelledby='popular-title'>
          <SectionTitle id='popular-title'>MOST POPULAR CATEGORIES</SectionTitle>
          <div className='popular-wrap'>
            <button
              className='slide-button'
              aria-label='Previous category'
              onClick={() => scrollPopular(-1)}
              type='button'
            >
              ←
            </button>
            <div className='popular-grid' ref={popularRef}>
              {popularCategories.map((category) => (
                <a className='popular-card' href='/' key={`${category.title}-${category.image}`}>
                  <img src={category.image} alt={`${category.title} category`} />
                  <span>{category.title}</span>
                </a>
              ))}
            </div>
            <button
              className='slide-button'
              aria-label='Next category'
              onClick={() => scrollPopular(1)}
              type='button'
            >
              →
            </button>
          </div>
        </section>

        <section className='story-section'>
          <div className='story-box'>
            <div className='story-star'>★</div>
            <h2>Built for the street. Ready for anywhere.</h2>
            <h3>Built for the street. Ready for anywhere.</h3>
            <p>The founder created this brand with one idea - to bring bold streetwear to life.</p>
            <p>But it didn’t stop there.</p>
            <p>This isn’t just for the streets.</p>
            <p>You can wear it to your get-togethers, your late-night drives, or that unexpected weekend trip.</p>
            <p>Easy. Comfy. Smart.</p>
            <p>That’s the vibe.</p>
          </div>
        </section>

        <section className='gallery-section' aria-label='Our gallery'>
          <div className='gallery-box'>
            <div className='gallery-title'>
              <h2>OUR<br />GALLERY</h2>
              <img src={galleryImages[0]} alt='Pockman gallery style one' />
            </div>
            <div className='gallery-center'>
              <img src={galleryImages[1]} alt='Pockman gallery style two' />
              <p>
                Discover a world of timeless elegance and modern charm with Pockman Fashion Brand.
                Each garment tells a story of refined taste and exquisite craftsmanship, ensuring you
                shine with confidence wherever you go.
              </p>
            </div>
            <img className='gallery-side' src={galleryImages[2]} alt='Pockman gallery style three' />
          </div>
        </section>

        <section className='trust-section' aria-label='Store promises'>
          <div className='trust-grid'>
            <div>
              <span>♧</span>
              <strong>3 Days Return & Exchange</strong>
              <small>Money Back Guarantee</small>
            </div>
            <div>
              <span>♤</span>
              <strong>100% Fair Trade</strong>
              <small>Secured Checkout Process</small>
            </div>
            <div>
              <span>▣</span>
              <strong>Quality Products</strong>
              <small>100% Pure Fabrics</small>
            </div>
          </div>
        </section>

        <section className='stats-section'>
          <div className='stats-grid'>
            <div><strong>7,000+</strong><span>Product Listing</span></div>
            <div><strong>5,000+</strong><span>Satisfied Clients</span></div>
            <div><strong>550+</strong><span>Latest Designs</span></div>
            <div><strong>4.4</strong><span>Google Rating</span></div>
          </div>

          <div className='mini-product-grid'>
            {smallProducts.map((product) => (
              <article className='mini-product' key={product.title}>
                <img src={product.image} alt={product.title} />
                <div>
                  <small>{product.category}</small>
                  <h3>{product.title}</h3>
                  <p>From: ₹{product.price}</p>
                  <button>SELECT OPTIONS</button>
                </div>
              </article>
            ))}
          </div>
          <button className='dark-button'>Load More</button>
        </section>
      </main>

      <Footer />
      <a className='back-to-top' href='#top' aria-label='Back to top'>^</a>
    </div>
  )
}

function SectionTitle({ id, children }) {
  return (
    <div className='section-title'>
      <h2 id={id}>{children}</h2>
      <span />
    </div>
  )
}

export default Home
