"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import {
  FaUserGraduate,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa"

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate("/login")
  }

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const guestLinks = (
    <>
      <li>
        <Link to="/login" onClick={() => setIsOpen(false)}>
          Login
        </Link>
      </li>
      <li>
        <Link to="/register" onClick={() => setIsOpen(false)}>
          Register
        </Link>
      </li>
    </>
  )

  const authLinks = (
    <>
      <li>
        <Link to="/dashboard" onClick={() => setIsOpen(false)}>
          <FaUser className="icon" /> Dashboard
        </Link>
      </li>
      <li>
        <Link to="/alumni" onClick={() => setIsOpen(false)}>
          <FaUsers className="icon" /> Alumni
        </Link>
      </li>
      <li>
        <Link to="/events" onClick={() => setIsOpen(false)}>
          <FaCalendarAlt className="icon" /> Events
        </Link>
      </li>
      <li>
        <Link to="/messages" onClick={() => setIsOpen(false)}>
          <FaEnvelope className="icon" /> Messages
        </Link>
      </li>
      <li>
        <Link to="/profile" onClick={() => setIsOpen(false)}>
          <FaUser className="icon" /> Profile
        </Link>
      </li>
      <li>
        <button onClick={handleLogout} className="logout-btn">
          <FaSignOutAlt className="icon" /> Logout
        </button>
      </li>
    </>
  )

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <FaUserGraduate className="logo-icon" />
          <span>Alumni Connect</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>{isAuthenticated ? authLinks : guestLinks}</ul>
      </div>

      <style jsx>{`
        .navbar {
          background-color: #6200ea;
          height: 80px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 999;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
        }

        .navbar-logo {
          color: #fff;
          display: flex;
          align-items: center;
          font-size: 1.5rem;
          font-weight: bold;
        }

        .logo-icon {
          margin-right: 10px;
          font-size: 1.8rem;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          list-style: none;
        }

        .nav-menu li {
          margin: 0 15px;
        }

        .nav-menu a, .logout-btn {
          color: #fff;
          font-size: 1rem;
          display: flex;
          align-items: center;
          padding: 0;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
        }

        .icon {
          margin-right: 5px;
        }

        .menu-icon {
          display: none;
          color: #fff;
          font-size: 1.8rem;
          cursor: pointer;
        }

        @media screen and (max-width: 960px) {
          .nav-menu {
            display: flex;
            flex-direction: column;
            width: 100%;
            height: 90vh;
            position: absolute;
            top: 80px;
            left: -100%;
            opacity: 1;
            transition: all 0.5s ease;
            background-color: #6200ea;
          }

          .nav-menu.active {
            left: 0;
            opacity: 1;
            transition: all 0.5s ease;
            z-index: 1;
          }

          .nav-menu li {
            margin: 20px 0;
            text-align: center;
            width: 100%;
          }

          .nav-menu a, .logout-btn {
            justify-content: center;
            width: 100%;
            font-size: 1.2rem;
          }

          .menu-icon {
            display: block;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
