import { useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

// About page images
const ABOUT_IMG = {
  banner: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80',
  left1: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80',
  middle1: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80',
  middle2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80',
  mobile: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&q=80',
  news1: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=120&h=80&fit=crop&q=80',
  news2: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=120&h=80&fit=crop&q=80',
  featured: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80',
  product: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop&q=80',
}

const advantages = [
  { title: 'The Power Of Education.', desc: 'Lorem ipsum dolor sit amet consectuerer adipiscing elit set diam nonnumynibh.' },
  { title: 'Best Online Education.', desc: 'Lorem ipsum dolor sit amet consectuerer adipiscing elit set diam nonnumynibh.' },
  { title: 'Education For All Student.', desc: 'Lorem ipsum dolor sit amet consectuerer adipiscing elit set diam nonnumynibh.' },
]

const categories = [
  { name: 'Responsive Website', icon: '💻' },
  { name: 'IOS Applications', icon: '📱' },
  { name: 'Graphic Design', icon: '🎨' },
  { name: 'Marketing', icon: '📊' },
  { name: 'Science', icon: '🔬' },
]

const products = [
  { title: 'Mobile Apps Books.', price: '$55.25' },
  { title: 'Mobile Apps Books.', price: '$55.25' },
  { title: 'Mobile Apps Books.', price: '$55.25' },
  { title: 'Mobile Apps Books.', price: '$55.25' },
]

const relatedNews = [
  { date: '26 April 2018', title: 'Affiliate Marketing A Beginner\'s Guide.' },
  { date: '26 April 2018', title: 'No.1 The Best Online Course 2018.' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="genius-header">
      <div className="container header-inner">
        <Link to="/" className="logo-wrap">
          <span className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8"/><path d="M8 11h8"/></svg>
          </span>
          <span className="logo-text">Ics-Global</span>
          <span className="logo-tagline">learn.share.teach.achieve</span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <div className="header-right">
          <div className="nav-lang">
            <span className="lang-select">ENG</span>
            <span className="lang-arrow">▼</span>
          </div>
          <nav className={menuOpen ? 'nav open' : 'nav'}>
            <ul>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/about" className="active">ABOUT US</Link></li>
              <li><a href="/#training">SHOP</a></li>
              <li><a href="/#contact">CONTACT US</a></li>
              <li><a href="/#query">PAGES</a></li>
              <li><a href="/#register" className="nav-login">LOG IN</a></li>
            </ul>
          </nav>
          <div className="header-icons">
            <a href="/#training" className="icon-circle" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></a>
            <a href="/#search" className="icon-circle icon-circle-teal" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></a>
          </div>
        </div>
      </div>
    </header>
  )
}

function PageBanner() {
  return (
    <section className="page-banner">
      <div className="page-banner-bg" style={{ backgroundImage: `url(${ABOUT_IMG.banner})` }}></div>
      <div className="page-banner-overlay"></div>
      <div className="container">
        <h1 className="page-banner-title">Ics-Global Blog</h1>
        <div className="breadcrumbs">
          <Link to="/" className="breadcrumb-btn">HOME</Link>
          <Link to="/about" className="breadcrumb-btn active">ABOUT</Link>
        </div>
      </div>
    </section>
  )
}

function AboutContent() {
  return (
    <section className="about-page-content">
      <div className="container about-page-inner">
        <div className="about-main-col">
          <div className="about-images-layout">
            <div className="about-img-left">
              <img src={ABOUT_IMG.left1} alt="About" />
            </div>
            <div className="about-img-middle">
              <img src={ABOUT_IMG.middle1} alt="Team" />
              <img src={ABOUT_IMG.middle2} alt="Collaboration" />
            </div>
          </div>
          <div className="about-text-section">
            <h2>We Are <strong>Ics-Global</strong>, Online Course Since 1999</h2>
            <div className="about-title-line"></div>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.</p>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.</p>
          </div>
          <AdvantagesSection />
          <CategoriesSection />
          <BestProductsSection />
        </div>
        <div className="about-sidebar">
          <FindCourseSection />
          <RelatedNewsSection />
          <FeaturedCourseSection />
        </div>
      </div>
    </section>
  )
}

function AdvantagesSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  return (
    <div className="about-advantages-sec">
      <div className="section-head-with-nav">
        <h2>Ics-Global <strong>Advantages</strong></h2>
        <div className="carousel-nav">
          <button type="button" onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}>‹</button>
          <button type="button" onClick={() => setCurrentSlide(Math.min(advantages.length - 3, currentSlide + 1))}>›</button>
        </div>
      </div>
      <div className="advantages-grid">
        {advantages.map((a, i) => (
          <div key={i} className="advantage-card">
            <span className="advantage-icon">
              {i === 0 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>}
              {i === 1 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>}
              {i === 2 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>}
            </span>
            <h3>{a.title}</h3>
            <p>{a.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CategoriesSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  return (
    <div className="about-categories-sec">
      <div className="section-head-with-nav">
        <h2>Course <strong>Categories</strong></h2>
        <div className="carousel-nav">
          <button type="button" onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}>‹</button>
          <button type="button" onClick={() => setCurrentSlide(Math.min(categories.length - 5, currentSlide + 1))}>›</button>
        </div>
      </div>
      <div className="categories-grid-about">
        {categories.map((cat, i) => (
          <div key={i} className="category-card-about">
            <span className="category-icon-large">{cat.icon}</span>
            <h4>{cat.name}</h4>
          </div>
        ))}
      </div>
    </div>
  )
}

function BestProductsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  return (
    <div className="about-products-sec">
      <div className="section-head-with-nav">
        <h2>Ics-Global Best <strong>Products.</strong></h2>
        <div className="carousel-nav">
          <button type="button" onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}>‹</button>
          <button type="button" onClick={() => setCurrentSlide(Math.min(products.length - 4, currentSlide + 1))}>›</button>
        </div>
      </div>
      <div className="products-grid-about">
        {products.map((p, i) => (
          <div key={i} className="product-card-about">
            <div className="product-img-about" style={{ backgroundImage: `url(${ABOUT_IMG.product})` }}></div>
            <h3>{p.title}</h3>
            <p>Start from <span className="product-price">{p.price}</span></p>
            <button className="product-cart-btn">🛒</button>
          </div>
        ))}
      </div>
    </div>
  )
}

function FindCourseSection() {
  return (
    <div className="sidebar-find-course">
      <h2>Find A Course & Sign Up Today.</h2>
      <p>Lorem ipsum dolor sit consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt.</p>
      <div className="mobile-mockup">
        <img src={ABOUT_IMG.mobile} alt="Mobile App" />
      </div>
      <a href="/#training" className="btn btn-teal-gradient">VIEW ONLINE COURSES</a>
    </div>
  )
}

function RelatedNewsSection() {
  return (
    <div className="sidebar-related-news">
      <h2>Related <strong>News.</strong></h2>
      <div className="related-news-list">
        {relatedNews.map((n, i) => (
          <div key={i} className="related-news-item">
            <div className="related-news-thumb" style={{ backgroundImage: `url(${i === 0 ? ABOUT_IMG.news1 : ABOUT_IMG.news2})` }}></div>
            <div className="related-news-body">
              <span className="related-news-date">📅 {n.date}</span>
              <h3>{n.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <a href="/#blog" className="link-teal">View All News →</a>
    </div>
  )
}

function FeaturedCourseSection() {
  return (
    <div className="sidebar-featured-course">
      <h2>Featured <strong>Course.</strong></h2>
      <div className="featured-course-card">
        <span className="featured-trending">TRENDING</span>
        <div className="featured-course-img" style={{ backgroundImage: `url(${ABOUT_IMG.featured})` }}></div>
        <div className="featured-course-content">
          <h3>Fully Responsive Web Design & Development.</h3>
          <span className="featured-course-meta">Web Design | 250 Students</span>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  const galleryImgs = [ABOUT_IMG.left1, ABOUT_IMG.news1, ABOUT_IMG.middle1, ABOUT_IMG.news2]
  return (
    <footer className="genius-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div className="footer-col footer-about-col">
            <Link to="/" className="footer-logo">
              <span className="logo-icon-sm">📚</span>
              <span>Ics-Global</span>
            </Link>
            <p className="footer-about">We take our mission of increasing global access to quality education seriously. We connect learners to the best universities and institutions from around the world.</p>
            <p className="footer-about">Lorem ipsum dolor sit amet we take our mission of increasing global access to quality education seriously.</p>
          </div>
          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><a href="/#training">Graphic Design</a></li>
              <li><a href="/#training">Mobile Apps</a></li>
              <li><a href="/#training">Responsive Website</a></li>
              <li><a href="/#training">Graphic Design</a></li>
              <li><a href="/#training">Mobile Apps</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Account Info</h4>
            <ul>
              <li><a href="/#register">Setting Account</a></li>
              <li><a href="/#register">Login & Register</a></li>
              <li><a href="/#contact">Contact Us</a></li>
              <li><a href="/#training">Graphic Design</a></li>
              <li><a href="/#training">Mobile Apps</a></li>
              <li><a href="/#training">Responsive Website</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Photo Gallery</h4>
            <div className="footer-gallery">
              {galleryImgs.map((src, i) => (
                <a key={i} href="/#training" className="footer-gallery-item" style={{ backgroundImage: `url(${src})` }} />
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h4>Social Network</h4>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="LinkedIn">in</a>
            </div>
            <h4 style={{ marginTop: '24px' }}>Subscribe Newsletter</h4>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address." />
              <button type="submit" className="btn btn-teal">SUBSCRIBE NOW</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Ics-Global, Chandigarh. All Right Reserved. Designed & managed by icsgroup.in</p>
          <div className="footer-legal">
            <a href="#">License</a>
            <a href="#">Privacy & Policy</a>
            <a href="#">Term Of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function About() {
  return (
    <div className="app genius-style">
      <Header />
      <PageBanner />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </div>
  )
}
