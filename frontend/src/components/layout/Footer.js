"use client"
import { Link } from "react-router-dom"
import { FaUserGraduate, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          <Link to="/">
            <FaUserGraduate className="logo-icon" />
            <span>Alumni Connect</span>
          </Link>
          <p>Connecting alumni across the globe</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/alumni">Alumni</Link>
            </li>
            <li>
              <Link to="/events">Events</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@alumniconnect.com</p>
          <p>Phone: +1 (123) 456-7890</p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Alumni Connect. All rights reserved.</p>
      </div>

      <style jsx>{`
        .footer {
          background-color: #333;
          color: #fff;
          padding: 40px 0 0;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          padding-bottom: 30px;
        }

        .footer-logo a {
          display: flex;
          align-items: center;
          color: #fff;
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .logo-icon {
          margin-right: 10px;
          font-size: 1.8rem;
        }

        .footer-links h3, .footer-contact h3 {
          margin-bottom: 15px;
          font-size: 1.2rem;
        }

        .footer-links ul {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 8px;
        }

        .footer-links a {
          color: #ddd;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: #fff;
        }

        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 15px;
        }

        .social-icons a {
          color: #fff;
          font-size: 1.5rem;
          transition: color 0.3s;
        }

        .social-icons a:hover {
          color: #6200ea;
        }

        .footer-bottom {
          text-align: center;
          padding: 20px 0;
          border-top: 1px solid #444;
          font-size: 0.9rem;
        }
      `}</style>
    </footer>
  )
}

export default Footer
