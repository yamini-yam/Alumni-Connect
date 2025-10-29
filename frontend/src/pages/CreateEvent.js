"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { FaSave, FaArrowLeft } from "react-icons/fa"
import { toast } from "react-toastify"

const CreateEvent = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "",
  })

  const { title, description, date, time, location, category } = formData

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // In a real app, this would be an API call to create the event
      // For demo purposes, we're just simulating a successful creation

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast.success("Event created successfully!")
      navigate("/events")
    } catch (err) {
      console.error("Error creating event:", err)
      toast.error("Failed to create event")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-event-page">
      <div className="page-header">
        <h1>Create Event</h1>
        <Link to="/events" className="btn btn-secondary">
          <FaArrowLeft /> Back to Events
        </Link>
      </div>

      <div className="create-event-container">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={onChange}
              className="form-control"
              required
              placeholder="Enter a descriptive title for your event"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Event Description</label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={onChange}
              className="form-control"
              rows="6"
              required
              placeholder="Provide details about your event, including what attendees can expect"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={date}
                onChange={onChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                type="text"
                id="time"
                name="time"
                value={time}
                onChange={onChange}
                className="form-control"
                required
                placeholder="e.g., 6:00 PM - 9:00 PM"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={location}
              onChange={onChange}
              className="form-control"
              required
              placeholder="Enter the venue name and address"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={onChange}
              className="form-control"
              required
            >
              <option value="">Select a category</option>
              <option value="Networking">Networking</option>
              <option value="Career">Career</option>
              <option value="Educational">Educational</option>
              <option value="Social">Social</option>
              <option value="Fundraising">Fundraising</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                "Creating Event..."
              ) : (
                <>
                  <FaSave /> Create Event
                </>
              )}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/events")}>
              Cancel
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .create-event-page {
          padding: 20px 0;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .page-header h1 {
          margin: 0;
        }

        .page-header a {
          display: flex;
          align-items: center;
        }

        .page-header a svg {
          margin-right: 8px;
        }

        .create-event-container {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 30px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
        }

        .form-control {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 16px;
        }

        .form-control:focus {
          outline: none;
          border-color: #6200ea;
        }

        textarea.form-control {
          resize: vertical;
        }

        .form-actions {
          display: flex;
          gap: 15px;
          margin-top: 30px;
        }

        .btn-primary {
          display: flex;
          align-items: center;
        }

        .btn-primary svg {
          margin-right: 8px;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default CreateEvent
