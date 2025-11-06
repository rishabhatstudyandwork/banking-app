import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiTrendingUp, FiShield, FiClock, FiChevronLeft, FiChevronRight, FiInfo, FiDollarSign } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero slides data
  const heroSlides = [
    {
      title: "Your Trusted Financial Partner",
      subtitle: "For Life's Biggest Moments",
      description: "Experience banking reimagined with our premium services and exclusive benefits. Get instant loan approvals, attractive interest rates, and personalized financial solutions tailored to your needs.",
      buttonText: "Explore Services",
      highlight: "Pre-approved offers available for existing customers"
    },
    {
      title: "Smart Lending Solutions",
      subtitle: "Tailored to Your Needs",
      description: "From home loans to business financing, we offer a wide range of products with flexible repayment options and competitive interest rates.",
      buttonText: "View Loan Options",
      highlight: "Lowest interest rates starting from 6.5%*"
    },
    {
      title: "Banking Made Simple",
      subtitle: "Anytime, Anywhere",
      description: "Access your accounts, make transactions, and manage your finances on the go with our award-winning mobile banking app.",
      buttonText: "Download App",
      highlight: "4.8/5 rating on App Store & Play Store"
    }
  ];

  const features = [
    {
      icon: <FiCheckCircle />,
      title: 'Hassle-Free Application',
      description: 'Complete your loan application in minutes with our intuitive digital platform. No paperwork, no branch visits required.',
      color: '#d4af37',
      moreInfo: 'Our streamlined process ensures you can apply from anywhere, anytime, with instant document upload and e-signature capabilities.',
      stats: '98% customer satisfaction rate'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Competitive Rates',
      description: 'Get access to the most competitive interest rates from our extensive network of trusted lenders and financial partners.',
      color: '#b8860b',
      moreInfo: 'We negotiate with multiple lenders to ensure you get the best possible rate based on your credit profile and requirements.',
      stats: 'Rates starting from 6.5%*'
    },
    {
      icon: <FiShield />,
      title: 'Bank-Grade Security',
      description: 'Your financial data is protected with 256-bit SSL encryption and multi-factor authentication for maximum security.',
      color: '#daa520',
      moreInfo: 'We adhere to strict security protocols and are compliant with all financial regulations to keep your information safe and secure.',
      stats: '100% data protection guarantee'
    },
    {
      icon: <FiClock />,
      title: 'Lightning Fast Approval',
      description: 'Experience quick loan approvals with same-day disbursal for eligible customers. No more waiting in long queues.',
      color: '#ffd700',
      moreInfo: 'Our automated verification system processes applications quickly, with many customers receiving approval within 2 hours of application.',
      stats: '90% approvals within 24 hours'
    }
  ];

  const loanTypes = [
    {
      name: 'Personal Loan',
      rate: '9.9%',
      term: '1-5 years',
      amount: 'Up to ₹25L',
      emi: '₹2,149/lac*',
      icon: '💳',
      color: '#d4af37',
      features: [
        'Instant approval',
        'No collateral',
        'Flexible EMI',
        'Minimal docs'
      ]
    },
    {
      name: 'Home Loan',
      rate: '7.5%',
      term: '5-30 years',
      amount: 'Up to ₹5Cr',
      emi: '₹699/lac*',
      icon: '🏠',
      color: '#b8860b',
      features: [
        'Lowest rates',
        'Tax benefits',
        'Top-up loans',
        'Balance transfer'
      ]
    },
    {
      name: 'Business Loan',
      rate: '11.5%',
      term: '1-7 years',
      amount: 'Up to ₹1Cr',
      emi: '₹1,749/lac*',
      icon: '💼',
      color: '#daa520',
      features: [
        '48h disbursal',
        'No collateral',
        'Working capital',
        'Flexible terms'
      ]
    },
    {
      name: 'Education Loan',
      rate: '8.5%',
      term: 'Up to 15y',
      amount: 'Up to ₹50L',
      emi: '₹1,034/lac*',
      icon: '🎓',
      color: '#ffd700',
      features: [
        'Study abroad',
        'No margin money',
        'Tax benefits',
        'Moratorium period'
      ]
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="home">
      {/* Enhanced Hero Section with Slides */}
      <section className="hero-slider">
        <div className="hero-slides-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="hero-slide"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
              </div>
              <div className="hero-content">
                <motion.h1
                  className="hero-title"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {heroSlides[currentSlide].title}
                  <br />
                  <span className="gradient-text">{heroSlides[currentSlide].subtitle}</span>
                </motion.h1>
                <motion.p
                  className="hero-subtitle"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {heroSlides[currentSlide].description}
                </motion.p>
                <motion.div
                  className="hero-actions"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  {!isAuthenticated ? (
                    <>
                      <Link to="/register" className="btn-primary btn-large">
                        Get Started
                        <FiArrowRight />
                      </Link>
                      <Link to="/compare-loans" className="btn-secondary btn-large">
                        Compare Loans
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/apply-loan" className="btn-primary btn-large">
                        Apply for Loan
                        <FiArrowRight />
                      </Link>
                      <Link to="/my-loans" className="btn-secondary btn-large">
                        My Loans
                      </Link>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Controls */}
          <button className="slide-nav slide-prev" onClick={prevSlide}>
            <FiChevronLeft />
          </button>
          <button className="slide-nav slide-next" onClick={nextSlide}>
            <FiChevronRight />
          </button>

          {/* Slide Indicators */}
          <div className="slide-indicators">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">WHY CHOOSE US</span>
            <h2 className="section-title">Banking Designed for Your Success</h2>
            <p className="section-subtitle">Experience banking that understands your needs, adapts to your lifestyle, and helps you achieve your financial goals with confidence.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon" style={{ color: feature.color, border: `2px solid ${feature.color}20` }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-stats">
                  <span className="stat-badge" style={{ backgroundColor: `${feature.color}15`, color: feature.color }}>
                    {feature.stats}
                  </span>
                </div>
                <div className="feature-hover-line"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Types Section */}
      <section className="loan-types-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">OUR LOAN PRODUCTS</span>
            <h2 className="section-title">Simple & Affordable Loans</h2>
            <p className="section-subtitle">Quick approval, competitive rates, and flexible terms for all your financial needs</p>
          </div>
          <div className="loan-types-grid">
            {loanTypes.map((loan, index) => (
              <div 
                key={index} 
                className="loan-type-card"
                style={{ '--loan-color': loan.color }}
              >
                <div className="loan-icon" style={{ 
                  background: `linear-gradient(135deg, ${loan.color}20, ${loan.color}10)`,
                  border: `1px solid ${loan.color}20`,
                  color: loan.color 
                }}>
                  {loan.icon}
                </div>
                <h3>{loan.name}</h3>
                <div className="loan-details">
                  <div className="loan-rate"><span>Rate:</span> {loan.rate}% p.a.</div>
                  <div className="loan-amount"><span>Amount:</span> {loan.amount}</div>
                  <div className="loan-emi"><span>EMI:</span> {loan.emi}</div>
                  <div className="loan-term"><span>Tenure:</span> {loan.term}</div>
                </div>
                
                <div className="loan-features">
                  {loan.features.map((feature, i) => (
                    <div key={i} className="feature-item">
                      <FiCheckCircle className="feature-check" style={{ color: loan.color }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link to="/apply-now" className="btn btn-apply" style={{ 
                  backgroundColor: loan.color,
                  color: '#1a1a1a',
                  fontWeight: '600'
                }}>
                  Apply Now <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="disclaimer-note">
            <FiInfo /> *EMI calculated at the minimum interest rate for the maximum tenure. Final terms subject to eligibility.
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">OUR PROCESS</span>
            <h2 className="section-title">Simple & Transparent Process</h2>
            <p className="section-subtitle">Get funded in as little as 24 hours with our streamlined 4-step application</p>
          </div>
          
          <div className="process-timeline">
            <div className="process-track"></div>
            
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-card">
                <div className="step-icon">
                  <FiTrendingUp className="step-svg" />
                </div>
                <h3>Check Eligibility</h3>
                <p>2-minute application with instant pre-approval. No impact on your credit score.</p>
                <ul className="step-features">
                  <li><FiCheckCircle /> Instant eligibility check</li>
                  <li><FiCheckCircle /> Soft credit inquiry</li>
                  <li><FiCheckCircle /> Personalized loan offers</li>
                </ul>
                <div className="step-time">
                  <FiClock /> Less than 2 minutes
                </div>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-card">
                <div className="step-icon">
                  <FiShield className="step-svg" />
                </div>
                <h3>Submit Documents</h3>
                <p>Securely upload your documents through our encrypted portal.</p>
                <ul className="step-features">
                  <li><FiCheckCircle /> Paperless process</li>
                  <li><FiCheckCircle /> Bank-level security</li>
                  <li><FiCheckCircle /> Real-time verification</li>
                </ul>
                <div className="step-time">
                  <FiClock /> 5-10 minutes
                </div>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-card">
                <div className="step-icon">
                  <FiCheckCircle className="step-svg" />
                </div>
                <h3>Get Approved</h3>
                <p>Receive instant approval with your personalized loan terms.</p>
                <ul className="step-features">
                  <li><FiCheckCircle /> Instant decision</li>
                  <li><FiCheckCircle /> Competitive rates</li>
                  <li><FiCheckCircle /> Customizable terms</li>
                </ul>
                <div className="step-time">
                  <FiClock /> Instant - 1 hour
                </div>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-card">
                <div className="step-icon">
                  <FiDollarSign className="step-svg" />
                </div>
                <h3>Receive Funds</h3>
                <p>Get money in your account as soon as the same day.</p>
                <ul className="step-features">
                  <li><FiCheckCircle /> Same/next day funding*</li>
                  <li><FiCheckCircle /> No hidden fees</li>
                  <li><FiCheckCircle /> Dedicated support</li>
                </ul>
                <div className="step-time">
                  <FiClock /> As fast as 24 hours
                </div>
              </div>
            </div>
            
            <div className="process-note">
              <FiInfo /> *Funding times may vary based on bank processing times. Most customers receive funds within 24-48 hours of approval.
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <motion.section
        className="cta-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <div className="cta-content">
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Ready to Get Started?
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Join thousands of satisfied customers and take control of your financial future
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link to={isAuthenticated ? "/apply-loan" : "/register"} className="btn-primary btn-large">
                Start Your Application
                <FiArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-icon">₹</span>
              <span className="logo-text">Banking App</span>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Products</h4>
                <ul>
                  <li><Link to="/personal-loans">Personal Loans</Link></li>
                  <li><Link to="/home-loans">Home Loans</Link></li>
                  <li><Link to="/business-loans">Business Loans</Link></li>
                  <li><Link to="/education-loans">Education Loans</Link></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/careers">Careers</Link></li>
                  <li><Link to="/blog">Blog</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <ul>
                  <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                  <li><Link to="/terms">Terms of Service</Link></li>
                  <li><Link to="/security">Security</Link></li>
                  <li><Link to="/disclaimer">Disclaimer</Link></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Connect With Us</h4>
                <div className="social-links">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Banking App. All rights reserved.</p>
            <div className="payment-methods">
              <i className="fab fa-cc-visa" title="Visa"></i>
              <i className="fab fa-cc-mastercard" title="Mastercard"></i>
              <i className="fab fa-google-pay" title="Google Pay"></i>
              <i className="fab fa-cc-paypal" title="PayPal"></i>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;