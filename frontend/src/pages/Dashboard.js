"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaCalendarAlt, FaUsers, FaEnvelope } from "react-icons/fa"
import { useAuth } from "../context/AuthContext"
import { toast } from "react-toastify"

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalAlumni: 0,
    upcomingEvents: 0,
    unreadMessages: 0,
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // In a real app, these would be separate API calls
        // For demo purposes, we're using mock data

        // Mock stats data
        setStats({
          totalAlumni: 1250,
          upcomingEvents: 5,
          unreadMessages: 3,
        })

        // Mock recent activity
        setRecentActivity([
          { id: 1, type: "event", text: "Annual Alumni Reunion is coming up", time: "2 days ago" },
          { id: 2, type: "message", text: "You have a new message from Sarah Johnson", time: "3 days ago" },
          { id: 3, type: "connection", text: "Michael Chen accepted your connection request", time: "1 week ago" },
        ])

        // Mock upcoming events
        setUpcomingEvents([
          {
            id: 1,
            title: "Annual Alumni Reunion",
            date: "2023-08-15",
            location: "University Grand Hall",
            attending: true,
          },
          {
            id: 2,
            title: "Career Fair",
            date: "2023-09-10",
            location: "University Conference Center",
            attending: true,
          },
          {
            id: 3,
            title: "Tech Industry Panel",
            date: "2023-09-25",
            location: "Virtual Event",
            attending: true,
          },
        ])

        setLoading(false)
      } catch (err) {
        console.error("Error fetching dashboard data:", err)
        toast.error("Failed to load dashboard data")
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.firstName}!</h1>

      <div className="stats-container">
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <div className="stat-content">
            <h3>Total Alumni</h3>
            <p>{stats.totalAlumni}</p>
          </div>
        </div>
        <div className="stat-card">
          <FaCalendarAlt className="stat-icon" />
          <div className="stat-content">
            <h3>Upcoming Events</h3>
            <p>{stats.upcomingEvents}</p>
          </div>
        </div>
        <div className="stat-card">
          <FaEnvelope className="stat-icon" />
          <div className="stat-content">
            <h3>Unread Messages</h3>
            <p>{stats.unreadMessages}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  {activity.type === "event" && <FaCalendarAlt />}
                  {activity.type === "message" && <FaEnvelope />}
                  {activity.type === "connection" && <FaUsers />}
                </div>
                <div className="activity-content">
                  <p>{activity.text}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Upcoming Events</h2>
          <div className="events-list">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-item">
                <div className="event-details">
                  <h3>{event.title}</h3>
                  <p>
                    <FaCalendarAlt /> {formatDate(event.date)}
                  </p>
                  <p>
                    <span className="location-icon">📍</span> {event.location}
                  </p>
                </div>
                <div className="event-actions">
                  <Link to={`/events/${event.id}`} className="btn btn-secondary btn-sm">
                    Details
                  </Link>
                  {event.attending ? (
                    <span className="attending-badge">Attending</span>
                  ) : (
                    <button className="btn btn-primary btn-sm">RSVP</button>
                  )}
                </div>
              </div>
            ))}
            <div className="view-all">
              <Link to="/events" className="btn btn-secondary">
                View All Events
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          padding: 20px 0;
        }

        h1 {
          margin-bottom: 30px;
          color: #333;
        }

        .stats-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .stat-card {
          background-color: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
        }

        .stat-icon {
          font-size: 2.5rem;
          color: #6200ea;
          margin-right: 20px;
        }

        .stat-content h3 {
          margin: 0;
          font-size: 1rem;
          color: #666;
        }

        .stat-content p {
          margin: 5px 0 0;
          font-size: 1.8rem;
          font-weight: bold;
          color: #333;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .dashboard-card {
          background-color: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .dashboard-card h2 {
          margin-top: 0;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 1px solid #eee;
          color: #333;
        }

        .activity-list, .events-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
          flex-shrink: 0;
        }

        .activity-icon.event {
          background-color: #e3f2fd;
          color: #1976d2;
        }

        .activity-icon.message {
          background-color: #e8f5e9;
          color: #388e3c;
        }

        .activity-icon.connection {
          background-color: #fff3e0;
          color: #f57c00;
        }

        .activity-content p {
          margin: 0 0 5px;
        }

        .activity-time {
          font-size: 0.8rem;
          color: #666;
        }

        .event-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          border-radius: 8px;
          background-color: #f9f9f9;
        }

        .event-details h3 {
          margin: 0 0 10px;
          font-size: 1.1rem;
        }

        .event-details p {
          margin: 5px 0;
          display: flex;
          align-items: center;
          color: #666;
          font-size: 0.9rem;
        }

        .event-details p svg, .location-icon {
          margin-right: 8px;
        }

        .event-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .btn-sm {
          padding: 5px 10px;
          font-size: 0.9rem;
        }

        .attending-badge {
          background-color: #e8f5e9;
          color: #388e3c;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 0.9rem;
          text-align: center;
        }

        .view-all {
          margin-top: 20px;
          text-align: center;
        }

        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 300px;
        }

        .spinner {
          border: 4px solid rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          border-top: 4px solid #6200ea;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .stats-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default Dashboard
