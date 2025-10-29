"use client"
import { Link } from "react-router-dom"
import { FaUsers, FaCalendarAlt, FaComments, FaSearch } from "react-icons/fa"
import { useAuth } from "../context/AuthContext"

const Home = () => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Connect with Your Alumni Network</h1>
          <p>Join thousands of alumni to network, share opportunities, and stay connected with your alma mater.</p>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary">
                Join Now
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Join Alumni Connect?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaUsers className="feature-icon" />
            <h3>Connect with Alumni</h3>
            <p>Find and connect with alumni from your institution across the globe.</p>
          </div>
          <div className="feature-card">
            <FaCalendarAlt className="feature-icon" />
            <h3>Attend Events</h3>
            <p>Discover and participate in alumni events, reunions, and networking opportunities.</p>
          </div>
          <div className="feature-card">
            <FaComments className="feature-icon" />
            <h3>Join Discussions</h3>
            <p>Engage in group discussions and direct messaging with fellow alumni.</p>
          </div>
          <div className="feature-card">
            <FaSearch className="feature-icon" />
            <h3>Find Opportunities</h3>
            <p>Access job postings, mentorship programs, and career resources.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Alumni Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>
                "Alumni Connect has helped me reconnect with old classmates and expand my professional network. The
                events are always well-organized and valuable."
              </p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Sarah Johnson</h4>
                <p>Class of 2015</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>
                "I found my current job through a connection I made on Alumni Connect. The platform makes networking so
                much easier and more effective."
              </p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Michael Chen</h4>
                <p>Class of 2018</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Connect?</h2>
          <p>Join our growing community of alumni today.</p>
          {isAuthenticated ? (
            <Link to="/alumni" className="btn btn-primary">
              Explore Alumni
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
          )}
        </div>
      </section>

      <style jsx>{`
        .home-page {
          margin-top: -80px;
        }

        .hero {
          background: linear-gradient(rgba(98, 0, 234, 0.8), rgba(98, 0, 234, 0.9)), url('/images/hero-bg.jpg');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 150px 20px 100px;
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .hero p {
          font-size: 1.2rem;
          margin-bottom: 30px;
        }

        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
        }

        .features {
          padding: 80px 20px;
          text-align: center;
        }

        .features h2 {
          font-size: 2.5rem;
          margin-bottom: 50px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-10px);
        }

        .feature-icon {
          font-size: 3rem;
          color: #6200ea;
          margin-bottom: 20px;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
        }

        .testimonials {
          background-color: #f5f5f5;
          padding: 80px 20px;
          text-align: center;
        }

        .testimonials h2 {
          font-size: 2.5rem;
          margin-bottom: 50px;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .testimonial-card {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          text-align: left;
        }

        .testimonial-content {
          margin-bottom: 20px;
        }

        .testimonial-content p {
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
        }

        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #ddd;
          margin-right: 15px;
        }

        .author-info h4 {
          margin: 0;
          font-size: 1.1rem;
        }

        .author-info p {
          margin: 5px 0 0;
          color: #666;
        }

        .cta {
          background: linear-gradient(rgba(98, 0, 234, 0.8), rgba(98, 0, 234, 0.9)), url('/images/cta-bg.jpg');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 80px 20px;
          text-align: center;
        }

        .cta-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .cta h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }

        .cta p {
          font-size: 1.2rem;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.5rem;
          }

          .features h2, .testimonials h2, .cta h2 {
            font-size: 2rem;
          }

          .hero-buttons {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </div>
  )
}

export default Home
