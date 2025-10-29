"use client"
import { Link } from "react-router-dom"
import { FaHome } from "react-icons/fa"

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary">
        <FaHome /> Go Home
      </Link>

      <style jsx>{`
        .not-found {
          text-align: center;
          padding: 50px 20px;
        }

        h1 {
          font-size: 6rem;
          margin: 0;
          color: #6200ea;
        }

        h2 {
          font-size: 2rem;
          margin-top: 0;
          margin-bottom: 20px;
        }

        p {
          margin-bottom: 30px;
          color: #666;
        }

        .btn {
          display: inline-flex;
          align-items: center;
        }

        .btn svg {
          margin-right: 8px;
        }
      `}</style>
    </div>
  )
}

export default NotFound
