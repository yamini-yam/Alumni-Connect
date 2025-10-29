"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FaSave, FaArrowLeft } from "react-icons/fa"
import { useAuth } from "../context/AuthContext"
import { toast } from "react-toastify"

const EditProfile = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    location: "",
    currentPosition: "",
    company: "",
    skills: "",
    linkedin: "",
    twitter: "",
    facebook: "",
  })

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock profile data
        const mockProfile = {
          user: {
            id: 1,
            firstName: "John",
            lastName: "Doe",
            email: "john@example.com",
          },
          bio: "Software engineer with a passion for education technology. Alumni of Computer Science, class of 2018.",
          location: "San Francisco, CA",
          currentPosition: "Senior Software Engineer",
          company: "Tech Innovations Inc.",
          skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
          social: {
            linkedin: "https://linkedin.com/in/johndoe",
            twitter: "https://twitter.com/johndoe",
            facebook: "https://facebook.com/johndoe",
          },
        }

        setFormData({
          firstName: mockProfile.user.firstName,
          lastName: mockProfile.user.lastName,
          bio: mockProfile.bio || "",
          location: mockProfile.location || "",
          currentPosition: mockProfile.currentPosition || "",
          company: mockProfile.company || "",
          skills: mockProfile.skills ? mockProfile.skills.join(", ") : "",
          linkedin: mockProfile.social?.linkedin || "",
          twitter: mockProfile.social?.twitter || "",
          facebook: mockProfile.social?.facebook || "",
        })
      } catch (err) {
        console.error("Error fetching profile:", err)
        toast.error("Failed to load profile data")
      }
    }

    fetchProfile()
  }, [])

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // In a real app, this would be an API call to update the profile
      // For demo purposes, we're just simulating a successful update

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast.success("Profile updated successfully!")
      navigate("/profile")
    } catch (err) {
      console.error("Error updating profile:", err)
      toast.error("Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="edit-profile-page">
      <div className="page-header">
        <h1>Edit Profile</h1>
        <button className="btn btn-secondary" onClick={() => navigate("/profile")}>
          <FaArrowLeft /> Back to Profile
        </button>
      </div>

      <div className="edit-profile-container">
        <form onSubmit={onSubmit}>
          <div className="form-section">
            <h2>Personal Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={onChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={onChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={onChange}
                className="form-control"
                rows="4"
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={onChange}
                className="form-control"
                placeholder="City, State"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Professional Information</h2>
            <div className="form-group">
              <label htmlFor="currentPosition">Current Position</label>
              <input
                type="text"
                id="currentPosition"
                name="currentPosition"
                value={formData.currentPosition}
                onChange={onChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={onChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="skills">Skills (comma separated)</label>
              <input
                type="text"
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={onChange}
                className="form-control"
                placeholder="JavaScript, React, Node.js"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Social Links</h2>
            <div className="form-group">
              <label htmlFor="linkedin">LinkedIn URL</label>
              <input
                type="url"
                id="linkedin"
                name="linkedin"
                value={formData.linkedin}
                onChange={onChange}
                className="form-control"
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="twitter">Twitter URL</label>
              <input
                type="url"
                id="twitter"
                name="twitter"
                value={formData.twitter}
                onChange={onChange}
                className="form-control"
                placeholder="https://twitter.com/username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="facebook">Facebook URL</label>
              <input
                type="url"
                id="facebook"
                name="facebook"
                value={formData.facebook}
                onChange={onChange}
                className="form-control"
                placeholder="https://facebook.com/username"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                "Saving..."
              ) : (
                <>
                  <FaSave /> Save Changes
                </>
              )}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/profile")}>
              Cancel
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .edit-profile-page {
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

        .page-header button {
          display: flex;
          align-items: center;
        }

        .page-header button svg {
          margin-right: 8px;
        }

        .edit-profile-container {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 30px;
        }

        .form-section {
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

        .form-section:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .form-section h2 {
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 1.5rem;
          color: #333;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 20px;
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
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default EditProfile
