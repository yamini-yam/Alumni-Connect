"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers, FaPlus } from "react-icons/fa"
import { toast } from "react-toastify"

const Events = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("upcoming")

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock events data
        const mockEvents = [
          {
            id: 1,
            title: "Annual Alumni Reunion",
            description:
              "Join us for our annual alumni reunion event with dinner, networking, and special guest speakers.",
            date: "2023-08-15",
            time: "6:00 PM - 10:00 PM",
            location: "University Grand Hall",
            category: "Networking",
            attendees: 87,
            isAttending: true,
          },
          {
            id: 2,
            title: "Career Fair",
            description: "Connect with employers and explore career opportunities across various industries.",
            date: "2023-09-10",
            time: "10:00 AM - 4:00 PM",
            location: "University Conference Center",
            category: "Career",
            attendees: 120,
            isAttending: false,
          },
          {
            id: 3,
            title: "Tech Industry Panel",
            description: "Join alumni working in the tech industry for insights on current trends and career advice.",
            date: "2023-09-25",
            time: "2:00 PM - 4:00 PM",
            location: "Virtual Event",
            category: "Educational",
            attendees: 45,
            isAttending: true,
          },
          {
            id: 4,
            title: "Homecoming Weekend",
            description: "A weekend of activities celebrating our university's heritage and alumni achievements.",
            date: "2022-10-15",
            time: "All Day",
            location: "University Campus",
            category: "Social",
            attendees: 250,
            isAttending: true,
            isPast: true,
          },
          {
            id: 5,
            title: "Alumni Mentorship Workshop",
            description: "Learn how to become an effective mentor to current students and recent graduates.",
            date: "2023-03-05",
            time: "1:00 PM - 3:00 PM",
            location: "Business School Auditorium",
            category: "Educational",
            attendees: 35,
            isAttending: false,
            isPast: true,
          },
        ]

        setEvents(mockEvents)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching events:", err)
        toast.error("Failed to load events data")
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const handleAttend = (id) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, isAttending: true, attendees: event.attendees + 1 } : event,
      ),
    )
    toast.success("You are now registered for this event!")
  }

  const handleUnattend = (id) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, isAttending: false, attendees: event.attendees - 1 } : event,
      ),
    )
    toast.info("You have unregistered from this event.")
  }

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const upcomingEvents = events.filter((event) => !event.isPast)
  const pastEvents = events.filter((event) => event.isPast)
  const myEvents = events.filter((event) => event.isAttending)

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="events-page">
      <div className="events-header">
        <h1>Events</h1>
        <Link to="/events/create" className="btn btn-primary create-event-btn">
          <FaPlus /> Create Event
        </Link>
      </div>

      <div className="tabs">
        <button className={`tab ${activeTab === "upcoming" ? "active" : ""}`} onClick={() => setActiveTab("upcoming")}>
          Upcoming Events
        </button>
        <button className={`tab ${activeTab === "past" ? "active" : ""}`} onClick={() => setActiveTab("past")}>
          Past Events
        </button>
        <button
          className={`tab ${activeTab === "my-events" ? "active" : ""}`}
          onClick={() => setActiveTab("my-events")}
        >
          My Events
        </button>
      </div>

      <div className="events-container">
        {activeTab === "upcoming" && (
          <>
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} handleAttend={handleAttend} handleUnattend={handleUnattend} />
              ))
            ) : (
              <div className="no-events">
                <p>No upcoming events found.</p>
              </div>
            )}
          </>
        )}

        {activeTab === "past" && (
          <>
            {pastEvents.length > 0 ? (
              pastEvents.map((event) => <EventCard key={event.id} event={event} isPast={true} />)
            ) : (
              <div className="no-events">
                <p>No past events found.</p>
              </div>
            )}
          </>
        )}

        {activeTab === "my-events" && (
          <>
            {myEvents.length > 0 ? (
              myEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  handleAttend={handleAttend}
                  handleUnattend={handleUnattend}
                  isPast={event.isPast}
                />
              ))
            ) : (
              <div className="no-events">
                <p>You haven't registered for any events yet.</p>
                <button className="btn btn-secondary" onClick={() => setActiveTab("upcoming")}>
                  Browse Upcoming Events
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style jsx>{`
        .events-page {
          padding: 20px 0;
        }

        .events-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        h1 {
          margin: 0;
          color: #333;
        }

        .create-event-btn {
          display: flex;
          align-items: center;
        }

        .create-event-btn svg {
          margin-right: 8px;
        }

        .tabs {
          display: flex;
          margin-bottom: 20px;
          border-bottom: 1px solid #ddd;
        }

        .tab {
          padding: 10px 20px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-size: 16px;
          font-weight: 500;
          color: #666;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .tab.active {
          color: #6200ea;
          border-bottom-color: #6200ea;
        }

        .events-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .no-events {
          text-align: center;
          padding: 40px;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .no-events p {
          margin-bottom: 20px;
          color: #666;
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
      `}</style>
    </div>
  )
}

const EventCard = ({ event, handleAttend, handleUnattend, isPast = false }) => {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  return (
    <div className="event-card">
      <div className="event-header">
        <h2>{event.title}</h2>
        <span className={`event-category ${event.category.toLowerCase()}`}>{event.category}</span>
      </div>

      <p className="event-description">{event.description}</p>

      <div className="event-details">
        <div className="event-detail">
          <FaCalendarAlt className="event-icon" />
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="event-detail">
          <FaClock className="event-icon" />
          <span>{event.time}</span>
        </div>
        <div className="event-detail">
          <FaMapMarkerAlt className="event-icon" />
          <span>{event.location}</span>
        </div>
        <div className="event-detail">
          <FaUsers className="event-icon" />
          <span>{event.attendees} attending</span>
        </div>
      </div>

      <div className="event-actions">
        <Link to={`/events/${event.id}`} className="btn btn-secondary">
          View Details
        </Link>

        {!isPast &&
          (event.isAttending ? (
            <button className="btn btn-danger" onClick={() => handleUnattend(event.id)}>
              Cancel Registration
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => handleAttend(event.id)}>
              Register
            </button>
          ))}
      </div>

      <style jsx>{`
        .event-card {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 20px;
        }

        .event-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15px;
        }

        .event-header h2 {
          margin: 0;
          font-size: 1.5rem;
        }

        .event-category {
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .event-category.networking {
          background-color: #e3f2fd;
          color: #1976d2;
        }

        .event-category.career {
          background-color: #e8f5e9;
          color: #388e3c;
        }

        .event-category.educational {
          background-color: #fff3e0;
          color: #f57c00;
        }

        .event-category.social {
          background-color: #f3e5f5;
          color: #8e24aa;
        }

        .event-description {
          margin-bottom: 20px;
          color: #666;
        }

        .event-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .event-detail {
          display: flex;
          align-items: center;
        }

        .event-icon {
          margin-right: 10px;
          color: #6200ea;
        }

        .event-actions {
          display: flex;
          gap: 10px;
        }

        @media (max-width: 768px) {
          .event-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  )
}

export default Events
