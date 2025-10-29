"use client"

import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers, FaArrowLeft, FaEdit, FaTrash } from "react-icons/fa"
import { toast } from "react-toastify"

const EventDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAttending, setIsAttending] = useState(false)

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock event data
        const mockEvent = {
          id: Number.parseInt(id),
          title: "Annual Alumni Reunion",
          description:
            "Join us for our annual alumni reunion event with dinner, networking, and special guest speakers. This is a great opportunity to reconnect with old classmates, make new connections, and stay updated on the latest developments at your alma mater.\n\nThe event will feature keynote speeches from distinguished alumni, a networking session, and a gala dinner. Dress code is business casual.",
          date: "2023-08-15",
          time: "6:00 PM - 10:00 PM",
          location: "University Grand Hall, 123 Campus Drive",
          category: "Networking",
          organizer: {
            id: 1,
            name: "Alumni Association",
          },
          attendees: [
            { id: 2, name: "Sarah Johnson" },
            { id: 3, name: "Michael Chen" },
            { id: 4, name: "Emily Rodriguez" },
            { id: 5, name: "David Kim" },
            { id: 6, name: "Priya Patel" },
          ],
          isUserOrganizer: false,
          isAttending: true,
        }

        setEvent(mockEvent)
        setIsAttending(mockEvent.isAttending)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching event:", err)
        toast.error("Failed to load event details")
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  const handleAttend = async () => {
    try {
      // In a real app, this would be an API call
      // For demo purposes, we're just updating the state

      if (isAttending) {
        // Unattend
        setEvent({
          ...event,
          attendees: event.attendees.filter((attendee) => attendee.id !== 1), // Assuming current user id is 1
        })
        setIsAttending(false)
        toast.info("You are no longer attending this event")
      } else {
        // Attend
        setEvent({
          ...event,
          attendees: [...event.attendees, { id: 1, name: "John Doe" }], // Assuming current user
        })
        setIsAttending(true)
        toast.success("You are now attending this event!")
      }
    } catch (err) {
      console.error("Error updating attendance:", err)
      toast.error("Failed to update attendance")
    }
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're just navigating back

        toast.success("Event deleted successfully")
        navigate("/events")
      } catch (err) {
        console.error("Error deleting event:", err)
        toast.error("Failed to delete event")
      }
    }
  }

  const formatDate = (dateString) => {
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="not-found">
        <h2>Event Not Found</h2>
        <p>The event you are looking for does not exist or has been removed.</p>
        <Link to="/events" className="btn btn-primary">
          <FaArrowLeft /> Back to Events
        </Link>
      </div>
    )
  }

  return (
    <div className="event-details-page">
      <div className="page-header">
        <Link to="/events" className="btn btn-secondary">
          <FaArrowLeft /> Back to Events
        </Link>
        {event.isUserOrganizer && (
          <div className="organizer-actions">
            <Link to={`/events/${event.id}/edit`} className="btn btn-primary">
              <FaEdit /> Edit Event
            </Link>
            <button className="btn btn-danger" onClick={handleDelete}>
              <FaTrash /> Delete Event
            </button>
          </div>
        )}
      </div>

      <div className="event-details-container">
        <div className="event-header">
          <h1>{event.title}</h1>
          <span className={`event-category ${event.category.toLowerCase()}`}>{event.category}</span>
        </div>

        <div className="event-meta">
          <div className="event-meta-item">
            <FaCalendarAlt className="event-meta-icon" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="event-meta-item">
            <FaClock className="event-meta-icon" />
            <span>{event.time}</span>
          </div>
          <div className="event-meta-item">
            <FaMapMarkerAlt className="event-meta-icon" />
            <span>{event.location}</span>
          </div>
          <div className="event-meta-item">
            <FaUsers className="event-meta-icon" />
            <span>{event.attendees.length} attending</span>
          </div>
        </div>

        <div className="event-description">
          <h2>About This Event</h2>
          {event.description.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="event-organizer">
          <h2>Organized by</h2>
          <p>{event.organizer.name}</p>
        </div>

        <div className="event-attendees">
          <h2>Attendees ({event.attendees.length})</h2>
          <div className="attendees-list">
            {event.attendees.map((attendee) => (
              <div key={attendee.id} className="attendee-item">
                <div className="attendee-avatar">
                  <div className="avatar-placeholder">
                    {attendee.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>
                <span className="attendee-name">{attendee.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="event-actions">
          <button className={`btn ${isAttending ? "btn-danger" : "btn-primary"}`} onClick={handleAttend}>
            {isAttending ? "Cancel Registration" : "Register for Event"}
          </button>
        </div>
      </div>

      <style jsx>{`
        .event-details-page {
          padding: 20px 0;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .page-header a, .page-header button {
          display: flex;
          align-items: center;
        }

        .page-header svg {
          margin-right: 8px;
        }

        .organizer-actions {
          display: flex;
          gap: 10px;
        }

        .event-details-container {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 30px;
        }

        .event-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .event-header h1 {
          margin: 0;
          font-size: 2rem;
        }

        .event-category {
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 0.9rem;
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

        .event-meta {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

        .event-meta-item {
          display: flex;
          align-items: center;
        }

        .event-meta-icon {
          margin-right: 10px;
          color: #6200ea;
        }

        .event-description, .event-organizer, .event-attendees {
          margin-bottom: 30px;
        }

        .event-description h2, .event-organizer h2, .event-attendees h2 {
          margin-top: 0;
          margin-bottom: 15px;
          font-size: 1.5rem;
          color: #333;
        }

        .event-description p {
          margin-bottom: 15px;
          line-height: 1.6;
        }

        .attendees-list {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }

        .attendee-item {
          display: flex;
          align-items: center;
          background-color: #f9f9f9;
          padding: 10px;
          border-radius: 5px;
        }

        .attendee-avatar {
          margin-right: 10px;
        }

        .avatar-placeholder {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #6200ea;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          font-weight: bold;
        }

        .event-actions {
          margin-top: 30px;
          display: flex;
          justify-content: center;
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

        .not-found {
          text-align: center;
          padding: 50px 20px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .page-header, .organizer-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .event-header {
            flex-direction: column;
          }

          .event-category {
            margin-top: 10px;
          }
        }
      `}</style>
    </div>
  )
}

export default EventDetails
