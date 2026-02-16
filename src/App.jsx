import { useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

// Images - Unsplash (education/courses theme) - same as Genius template style
const IMG = {
  hero: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80',
  course1: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80',
  course2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80',
  course3: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80',
  course4: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80',
  news1: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=120&h=80&fit=crop&q=80',
  news2: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=120&h=80&fit=crop&q=80',
  video: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop&q=80',
  teacher: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&q=80',
  product: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop&q=80',
}

// Ics-Global content data - Genius Course style layout
const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT US', href: '/about' },
  { name: 'SHOP', href: '#training' },
  { name: 'CONTACT US', href: '#contact' },
  { name: 'PAGES', href: '#query' },
]

const stats = [
  { number: '5M+', label: 'Students Enrolled', icon: 'cap' },
  { number: '122.500+', label: 'Online Available Courses', icon: 'book' },
  { number: '15.000+', label: 'Premium Quality Products', icon: 'star' },
  { number: '7.500+', label: 'Teachers Registered', icon: 'users' },
]

const courses = [
  { title: 'Fully Responsive Web Design & Development.', category: 'Web Design', instructor: 'John Luis Fernandes', price: '$99.00', trending: true },
  { title: 'Introduction to Mobile Application Development.', category: 'Mobile Apps', instructor: 'Fernando Torres', price: '$99.00' },
  { title: 'Learning IOS Apps Programming & Development.', category: 'Motion Graphic', instructor: 'enny Garcias', price: '$99.00' },
  { title: 'Python Industrial Training with Live Projects.', category: 'Python', instructor: 'Ics-Global Experts', price: '$99.00', trending: true },
  { title: 'Java Training & Development.', category: 'Java', instructor: 'Ics-Global Experts', price: '$99.00' },
  { title: 'React JS & MEAN Stack Training.', category: 'Web Design', instructor: 'Ics-Global Experts', price: '$99.00' },
]

const whyChoose = [
  { title: 'The Power Of Education.', desc: 'We take our mission of increasing global access to quality education seriously. Industrial training shapes your career.' },
  { title: 'Best Online Education.', desc: 'We connect learners to the best training and live project experience. Curriculum designed for real-world skills.' },
  { title: 'Education For All Student.', desc: '6 weeks & 6 months programs for B.Tech, MCA, BCA, Diploma. Professional and experienced since 1999.' },
]

const testimonials = [
  { text: 'This was our first time and we were very pleased with the whole experience. Your training was effective and cost-effective. Our experience was good from start to finish.', name: 'Robertho Garcia', role: 'Graphic Designer' },
  { text: 'Best industrial training in Chandigarh. The trainers are working professionals and the focus on practicals really helped me in my placement. Thank you Ics-Global!', name: 'Student', role: 'B.Tech CSE' },
]

const newsItems = [
  { date: '26 April 2018', title: 'Registration Open for 6 Weeks & 6 Months Industrial Training - 2025', views: '1.220', comments: '1.015' },
  { date: '26 April 2018', title: 'ICS Delivered PLC Automation Training at National Power Training Institute', views: '1.220', comments: '1.015' },
]

const eventsItems = [
  { day: '22', month: 'April 2018', title: 'Fully Responsive Web Design & Development.', meta: 'Web Design | Koke' },
  { day: '07', month: 'August 2018', title: 'Introduction to Mobile Application Development.', meta: 'Web Design | Koke' },
  { day: '30', month: 'Sept 2018', title: 'IOS Apps Programming & Development.', meta: 'Web Design | Koke' },
]

const categoryIcons = [
  { name: 'Graphics Design', icon: '🎨' },
  { name: 'Web Design', icon: '💻' },
  { name: 'Mobile Application', icon: '📱' },
  { name: 'Engineering', icon: '⚙️' },
  { name: 'Science', icon: '🔬' },
]

const teachers = [
  { name: 'Daniel Alvares', role: 'Mobile Apps', featured: true },
  { name: 'Juliana Hernandes', role: 'Mobile Apps', featured: true },
  { name: 'Berliana Luis', role: 'IOS Apps', featured: true },
  { name: 'Johansen Doe', role: 'Graphic', featured: true },
  { name: 'Lisha Chambelt', role: 'Mobile Apps', featured: true },
  { name: 'Checilia Yeoung', role: 'Mobile Apps', featured: true },
]

const products = [
  { title: 'Mobile Apps Books.', price: '$55.25' },
  { title: 'Web Development Guide.', price: '$55.25' },
  { title: 'Python Programming.', price: '$55.25' },
  { title: 'Cloud Computing.', price: '$55.25' },
  { title: 'Ethical Hacking.', price: '$55.25' },
  { title: 'Android Development.', price: '$55.25' },
  { title: 'Data Science.', price: '$55.25' },
]

const faqTabs = ['GENERAL', 'COURSES', 'TEACHERS', 'EVENTS', 'OTHERS']

const faqs = [
  { q: 'What is Ics-Global?', a: 'Ics-Global is the training division, a Government of India Enterprise. We provide 6 weeks and 6 months industrial training in Chandigarh for B.Tech, MCA, BCA, Diploma students since 1999.' },
  { q: 'What courses do you offer?', a: 'We offer PHP, Java, Python, Android, React JS, MEAN Stack, Node.js, Cloud Computing, Ethical Hacking, Networking, CCNA, Embedded System, IOT, PLC and many more.' },
  { q: 'How to register for training?', a: 'You can register online through our website or visit our Chandigarh office at S.C.O. 3017-18, Sector 22D, Chandigarh. Call +91 9876795015 for details.' },
]

const courseCategories = [
  { name: 'Responsive Website', active: false },
  { name: 'IOS Applications', active: false },
  { name: 'Graphic Design', active: false },
  { name: 'Marketing', active: false },
  { name: 'Science', active: false },
  { name: 'Engineering', active: false },
  { name: 'Photography', active: true },
  { name: 'Mobile Application', active: false },
]

// Simple icon components for stats
const IconCap = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
)
const IconBook = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8"/><path d="M8 11h8"/></svg>
)
const IconStar = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
)
const IconUsers = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
)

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
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('/') ? <Link to={link.href}>{link.name}</Link> : <a href={link.href}>{link.name}</a>}
                </li>
              ))}
              <li><a href="#register" className="nav-login">LOG IN</a></li>
            </ul>
          </nav>
          <div className="header-icons">
            <a href="#training" className="icon-circle" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></a>
            <a href="#search" className="icon-circle icon-circle-teal" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></a>
          </div>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="genius-hero">
      <div className="hero-bg-img" style={{ backgroundImage: `url(${IMG.hero})` }}></div>
      <div className="hero-overlay"></div>
      <div className="container hero-inner">
        <p className="hero-subtitle">
          <span className="hero-dot"></span> EDUCATION & TRAINING ORGANIZATION <span className="hero-dot"></span><span className="hero-dot"></span>
        </p>
        <h1 className="hero-title">
          <span className="hero-title-solid">Inventive Solution</span>
          <span className="hero-title-outline"> for Education</span>
        </h1>
        <a href="#training" className="hero-cta">
          OUR COURSES
          <span className="hero-cta-arrow">→</span>
        </a>
        <div className="hero-slider-dots">
          <span className="active"></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="hero-slider-arrows">
          <button type="button" className="hero-arrow" aria-label="Previous">‹</button>
          <button type="button" className="hero-arrow" aria-label="Next">›</button>
        </div>
      </div>
    </section>
  )
}

function SearchAndStats() {
  const iconMap = { cap: IconCap, book: IconBook, star: IconStar, users: IconUsers }
  return (
    <section className="genius-search-sec" id="search">
      <div className="container">
        <div className="section-title">
          <p className="subtitle">
            <span className="dot"></span><span className="dot"></span>
            LEARN NEW SKILLS
            <span className="dot"></span><span className="dot"></span>
          </p>
          <h2>Search Ics-Global Courses.</h2>
        </div>
        <div className="search-box">
          <input type="text" placeholder="Type what do you want to learn today?" />
          <button type="button" className="btn btn-teal">SEARCH COURSE</button>
        </div>
        <div className="category-icons-row">
          {categoryIcons.map((cat) => (
            <a key={cat.name} href="#training" className="category-icon-item" title={cat.name}>
              <span className="category-icon-circle">{cat.icon}</span>
              <span>{cat.name}</span>
            </a>
          ))}
        </div>
        <div className="stats-row">
          {stats.map((s) => {
            const Icon = iconMap[s.icon]
            return (
              <div key={s.label} className="stat-item">
                <span className="stat-icon"><Icon /></span>
                <span className="stat-num">{s.number}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const courseImages = [IMG.course1, IMG.course2, IMG.course3, IMG.course4, IMG.course1, IMG.course2]

function PopularCourses() {
  const Star = () => <span className="star">★</span>
  return (
    <section className="genius-courses-sec" id="training">
      <div className="container">
        <div className="courses-sec-head">
          <div>
            <p className="subtitle"><span className="dot"></span><span className="dot"></span> LEARN NEW SKILLS <span className="dot"></span><span className="dot"></span></p>
            <h2>Popular Courses.</h2>
          </div>
          <div className="courses-nav-arrows">
            <button type="button" className="arr-btn" aria-label="Prev">‹</button>
            <button type="button" className="arr-btn" aria-label="Next">›</button>
          </div>
        </div>
        <div className="courses-grid">
          {courses.map((c, i) => (
            <div key={c.title} className="course-card">
              <div className="course-img-wrap">
                <div className="course-img" style={{ backgroundImage: `url(${courseImages[i % courseImages.length]})` }}></div>
                <span className="course-price-tag">{c.price}</span>
                {c.trending && <span className="course-trending">TRENDING</span>}
                <a href="#register" className="course-detail-btn">COURSE DETAIL →</a>
              </div>
              <div className="course-info">
                <span className="course-cat">{c.category}</span>
                <span className="course-sep">|</span>
                <span className="course-instructor">{c.instructor}</span>
                <div className="course-stars">
                  <Star /><Star /><Star /><Star /><Star />
                </div>
                <h3>{c.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RegistrationAndAbout() {
  return (
    <section className="genius-reg-about">
      <div className="container reg-about-inner">
        <div className="reg-form-wrap">
          <h2>Get a Free Registration.</h2>
          <p>More Than 122K Online Available Courses</p>
          <form className="reg-form">
            <input type="text" placeholder="Your Name." />
            <input type="text" placeholder="Your Number" />
            <input type="email" placeholder="Email Address." />
            <select><option>Select Course.</option><option>Web Design</option><option>Python</option><option>Java</option><option>PHP</option></select>
            <input type="text" placeholder="Date." />
            <textarea placeholder="Message." rows={3}></textarea>
            <button type="submit" className="btn btn-dark">SUBMIT REQUEST</button>
          </form>
        </div>
        <div className="about-content" id="about">
          <p className="subtitle"><span className="dot"></span><span className="dot"></span> SORT ABOUT US <span className="dot"></span><span className="dot"></span></p>
          <h2>We are <strong>Ics-Global</strong> work since 1999.</h2>
          <p className="about-p">We take our mission of increasing global access to quality education seriously. We connect learners to the best universities and institutions from around the world.</p>
          <div className="about-line"></div>
          <p className="about-p">Ics-Global is the training division, a Government of India Enterprise. In 1999, ICS initiated the Six months/Six weeks training division with Ics-Global, managed by ICSIL in Chandigarh.</p>
          <ul className="about-bullets">
            <li><span className="bullet"></span>Professional And Experienced Since 1999</li>
            <li><span className="bullet"></span>We Connect Learners To The Best Training From Industry Experts</li>
            <li><span className="bullet"></span>Our Mission Increasing Global Access To Quality Industrial Training</li>
            <li><span className="bullet"></span>50+ Online Available Courses</li>
          </ul>
          <div className="about-btns">
            <a href="#about" className="btn btn-outline-teal">About Us</a>
            <a href="#contact" className="btn btn-teal">contact us</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyChoose() {
  const icons = [
    <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>,
    <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
    <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>,
  ]
  return (
    <section className="genius-why-sec">
      <div className="container">
        <p className="subtitle light"><span className="dot"></span><span className="dot"></span> GENIUS ADVANTAGES <span className="dot"></span><span className="dot"></span></p>
        <h2 className="light">Reason Why Choose Ics-Global.</h2>
        <div className="why-grid">
          {whyChoose.map((item, i) => (
            <div key={item.title} className="why-card">
              <span className="why-icon">{icons[i]}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="why-dots">
          <span className="active"></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="genius-testimonials">
      <div className="container">
        <div className="testimonial-head">
          <h2>Students Testimonial.</h2>
          <div className="testimonial-underline"></div>
          <div className="testimonial-nav">
            <button type="button" className="btn-teal-square" aria-label="Prev">‹</button>
            <button type="button" className="btn-teal-square" aria-label="Next">›</button>
          </div>
        </div>
        <div className="testimonial-cards">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <p>"{t.text}"</p>
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-sep">|</span>
              <span className="testimonial-role">{t.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewsEventsVideo() {
  return (
    <section className="genius-news-events-video">
      <div className="container three-col">
        <div className="col">
          <h2>Latest News.</h2>
          <div className="title-underline"></div>
          {newsItems.map((n, i) => (
            <div key={n.title} className="news-item">
              <div className="news-thumb" style={{ backgroundImage: `url(${i === 0 ? IMG.news1 : IMG.news2})` }}></div>
              <div className="news-body">
                <span className="news-date">📅 {n.date}</span>
                <h3>{n.title}</h3>
                <span className="news-meta">{n.views} · {n.comments}</span>
              </div>
            </div>
          ))}
          <a href="#blog" className="link-teal">View All News</a>
        </div>
        <div className="col">
          <h2>Upcoming Events.</h2>
          <div className="title-underline"></div>
          {eventsItems.map((e) => (
            <div key={e.title} className="event-item">
              <div className="event-date-box">
                <span className="event-day">{e.day}</span>
                <span className="event-month">{e.month}</span>
              </div>
              <div className="event-body">
                <h3>{e.title}</h3>
                <span className="event-meta">{e.meta}</span>
              </div>
            </div>
          ))}
          <a href="#register" className="link-teal">Check Calendar</a>
        </div>
        <div className="col">
          <h2>Latest Video.</h2>
          <div className="title-underline"></div>
          <div className="video-item">
            <div className="video-thumb" style={{ backgroundImage: `url(${IMG.video})` }}>
              <span className="play-btn">▶</span>
            </div>
            <h3>Industrial Training at Ics-Global.</h3>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy.</p>
            <a href="#training" className="link-teal">View All Videos</a>
          </div>
        </div>
        <div className="sponsors-wrap">
          <h3>Ics-Global Sponsors</h3>
          <div className="sponsors-row">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="sponsor-box" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function BrowseCourses() {
  const Star = () => <span className="star">★</span>
  return (
    <section className="genius-browse-sec">
      <div className="container">
        <p className="subtitle"><span className="dot"></span><span className="dot"></span> SEARCH OUR COURSES <span className="dot"></span><span className="dot"></span></p>
        <h2>Browse Our <strong>Best Course.</strong></h2>
        <div className="browse-grid">
          {courses.slice(0, 6).map((c, i) => (
            <div key={c.title} className="browse-card">
              <div className="browse-img-wrap">
                <div className="browse-img" style={{ backgroundImage: `url(${courseImages[i % courseImages.length]})` }}></div>
                {c.trending && <span className="browse-trending">TRENDING</span>}
                <span className="browse-price">{c.price}</span>
                <a href="#register" className="browse-detail">COURSE DETAIL</a>
              </div>
              <div className="browse-stars"><Star /><Star /><Star /><Star /><Star /></div>
              <h3>{c.title}</h3>
              <span className="browse-meta">{c.category} 250 Students</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeachersSection() {
  return (
    <section className="genius-teachers-sec">
      <div className="container">
        <p className="subtitle"><span className="dot"></span><span className="dot"></span> OUR PROFESSIONAL <span className="dot"></span><span className="dot"></span></p>
        <h2>Ics-Global Courses Teachers.</h2>
        <div className="teachers-grid-genius">
          {teachers.map((t) => (
            <div key={t.name} className="teacher-card-genius">
              <div className="teacher-avatar-wrap">
                <img src={IMG.teacher} alt={t.name} />
                {t.featured && <span className="teacher-featured">Featured</span>}
              </div>
              <h3>{t.name}</h3>
              <span className="teacher-role">{t.role}</span>
            </div>
          ))}
        </div>
        <a href="#training" className="btn btn-teal-outline">All teacher</a>
      </div>
    </section>
  )
}

function BestProductsSection() {
  return (
    <section className="genius-products-sec">
      <div className="container">
        <h2>Ics-Global Best Products.</h2>
        <div className="products-grid">
          {products.map((p) => (
            <div key={p.title} className="product-card">
              <div className="product-img" style={{ backgroundImage: `url(${IMG.product})` }}></div>
              <h3>{p.title}</h3>
              <p>Start from {p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const [activeTab, setActiveTab] = useState(0)
  return (
    <section className="genius-faq-sec" id="query">
      <div className="container">
        <p className="subtitle"><span className="dot"></span><span className="dot"></span> Ics-Global FAQ <span className="dot"></span><span className="dot"></span></p>
        <h2>Frequently Ask & Questions</h2>
        <div className="faq-tabs">
          {faqTabs.map((tab, i) => (
            <button key={tab} type="button" className={activeTab === i ? 'faq-tab active' : 'faq-tab'} onClick={() => setActiveTab(i)}>{tab}</button>
          ))}
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="faq-item">
              <button type="button" className="faq-q" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                {faq.q}
                <span className={openIndex === i ? 'faq-plus open' : 'faq-plus'}>+</span>
        </button>
              {openIndex === i && <div className="faq-a"><p>{faq.a}</p></div>}
            </div>
          ))}
        </div>
        <a href="#contact" className="btn btn-teal">Make a Question</a>
      </div>
    </section>
  )
}

function CategoryGridSection() {
  return (
    <section className="genius-categories-sec">
      <div className="container">
        <p className="subtitle"><span className="dot"></span><span className="dot"></span> COURSES CATEGORIES <span className="dot"></span><span className="dot"></span></p>
        <h2>Browse Courses By Category.</h2>
        <div className="category-grid">
          {courseCategories.map((cat) => (
            <a key={cat.name} href="#training" className={`category-grid-item ${cat.active ? 'active' : ''}`}>
              <h4>{cat.name}</h4>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.570763638793!2d76.7714!3d30.7333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed0a66fa3d3f%3A0x6f2f17d2e2b5c8b!2sSector%2022%2C%20Chandigarh!5e0!3m2!1sen!2sin'
  return (
    <section className="genius-contact-sec" id="contact">
      <div className="container">
        <p className="subtitle"><span className="dot"></span><span className="dot"></span> CONTACT US <span className="dot"></span><span className="dot"></span></p>
        <h2>Get in Touch</h2>
        <p className="contact-intro">Ics-Global (ICS) — S.C.O. 3017-18, Second Floor, Opp. Kisan Bhavan (Bijwara Market), Sector 22D, Chandigarh - 160 022</p>
        <div className="contact-two-col">
          <div className="contact-info-col">
            <p><strong>Primary:</strong> Chandigarh, S.C.O. 3017-18, Sector 22D</p>
            <p><strong>Phone:</strong> 0172 - 4634529 | +91 9876795015</p>
            <p><strong>Email:</strong> info@icsglobal.com</p>
            <a href="mailto:info@icsglobal.com" className="btn btn-teal">Contact Us</a>
          </div>
          <div className="contact-map-col">
            <iframe src={mapEmbed} title="Ics-Global Chandigarh" width="100%" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const galleryImgs = [IMG.course1, IMG.news1, IMG.course2, IMG.news2, IMG.course3, IMG.video]
  return (
    <footer className="genius-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div className="footer-col footer-about-col">
            <a href="#" className="footer-logo">
              <span className="logo-icon-sm">📚</span>
              <span>Ics-Global</span>
            </a>
            <p className="footer-about">We take our mission of increasing global access to quality education seriously. We connect learners to the best universities and institutions from around the world.</p>
          </div>
          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul><li><a href="#about">About Us</a></li><li><a href="#training">Graphic Design</a></li><li><a href="#training">Mobile Apps</a></li><li><a href="#training">Responsive Website</a></li></ul>
          </div>
          <div className="footer-col">
            <h4>Account Info</h4>
            <ul><li><a href="#register">Setting Account</a></li><li><a href="#register">Login & Register</a></li><li><a href="#contact">Contact Us</a></li></ul>
          </div>
          <div className="footer-col">
            <h4>Photo Gallery</h4>
            <div className="footer-gallery">
              {galleryImgs.map((src, i) => (
                <a key={i} href="#training" className="footer-gallery-item" style={{ backgroundImage: `url(${src})` }} />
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
          </div>
        </div>
        <div className="footer-newsletter">
          <h4>Subscribe Newsletter</h4>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Subscribe now" />
            <button type="submit" className="btn btn-teal">Subscribe now</button>
          </form>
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

export default function App() {
  return (
    <div className="app genius-style">
      <Header />
      <main>
        <Hero />
        <SearchAndStats />
        <PopularCourses />
        <RegistrationAndAbout />
        <WhyChoose />
        <TestimonialsSection />
        <NewsEventsVideo />
        <BrowseCourses />
        <TeachersSection />
        <BestProductsSection />
        <FAQSection />
        <CategoryGridSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
