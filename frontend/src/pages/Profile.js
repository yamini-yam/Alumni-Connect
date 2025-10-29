"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  FaUserEdit,
  FaGraduationCap,
  FaBriefcase,
  FaMapMarkerAlt,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
} from "react-icons/fa"
import { useAuth } from "../context/AuthContext"
import { toast } from "react-toastify"

const Profile = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("about")

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock profile data
        const mockProfile = {
          user: {
            id: 1,
            firstName: "Haasini",
            lastName: "R",
            email: "haasini@gmail.com",
            avatar: null,
          },
          college: "University of Example",
          graduationYear: "2018",
          degree: "Bachelor",
          major: "Computer Science",
          location: "San Francisco, CA",
          bio: "Software engineer with a passion for education technology. Alumni of Computer Science, class of 2018.",
          currentPosition: "Senior Software Engineer",
          company: "Tech Innovations Inc.",
          skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
          experience: [
            {
              id: 1,
              title: "Senior Software Engineer",
              company: "Tech Innovations Inc.",
              location: "San Francisco, CA",
              from: "2020-06-01",
              to: null,
              current: true,
              description: "Leading development of cloud-based solutions for enterprise clients.",
            },
            {
              id: 2,
              title: "Software Developer",
              company: "Digital Solutions LLC",
              location: "San Francisco, CA",
              from: "2018-07-01",
              to: "2020-05-31",
              current: false,
              description: "Developed web applications using React and Node.js.",
            },
          ],
          education: [
            {
              id: 1,
              school: "University of Example",
              degree: "Bachelor of Science",
              fieldOfStudy: "Computer Science",
              from: "2014-09-01",
              to: "2018-05-31",
              current: false,
              description: "Graduated with honors. Specialized in web development and artificial intelligence.",
            },
          ],
          social: {
            linkedin: "https://linkedin.com/in/johndoe",
            twitter: "https://twitter.com/johndoe",
            facebook: "https://facebook.com/johndoe",
          },
        }

        setProfile(mockProfile)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching profile:", err)
        toast.error("Failed to load profile data")
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const formatDate = (dateString) => {
    if (!dateString) return "Present"

    const options = { year: "numeric", month: "long" }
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
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {profile.user.avatar ? (
            <img
              src={profile.user.avatar || "/placeholder.svg"}
              alt={`${profile.user.firstName} ${profile.user.lastName}`}
            />
          ) : (
            <div className="avatar-placeholder">
              {profile.user.firstName.charAt(0)}
              {profile.user.lastName.charAt(0)}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h1>
            {profile.user.firstName} {profile.user.lastName}
          </h1>
          <p className="profile-headline">
            {profile.currentPosition} at {profile.company}
          </p>
          <p className="profile-location">
            <FaMapMarkerAlt /> {profile.location}
          </p>
          <div className="profile-social">
            {profile.social.linkedin && (
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            )}
            {profile.social.twitter && (
              <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
            )}
            {profile.social.facebook && (
              <a href={profile.social.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
            )}
          </div>
        </div>
        <div className="profile-actions">
          <Link to="/profile/edit" className="btn btn-primary">
            <FaUserEdit /> Edit Profile
          </Link>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`profile-tab ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          About
        </button>
        <button
          className={`profile-tab ${activeTab === "experience" ? "active" : ""}`}
          onClick={() => setActiveTab("experience")}
        >
          Experience
        </button>
        <button
          className={`profile-tab ${activeTab === "education" ? "active" : ""}`}
          onClick={() => setActiveTab("education")}
        >
          Education
        </button>
      </div>

      <div className="profile-content">
        {activeTab === "about" && (
          <div className="profile-about">
            <div className="profile-section">
              <h2>About</h2>
              <p>{profile.bio}</p>
            </div>

            <div className="profile-section">
              <h2>Skills</h2>
              <div className="skills-list">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "experience" && (
          <div className="profile-experience">
            <h2>Work Experience</h2>
            {profile.experience.map((exp) => (
              <div key={exp.id} className="experience-item">
                <div className="experience-header">
                  <h3>{exp.title}</h3>
                  <span className="experience-date">
                    {formatDate(exp.from)} - {formatDate(exp.to)}
                  </span>
                </div>
                <p className="experience-company">
                  <FaBriefcase /> {exp.company} • {exp.location}
                </p>
                <p className="experience-description">{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "education" && (
          <div className="profile-education">
            <h2>Education</h2>
            {profile.education.map((edu) => (
              <div key={edu.id} className="education-item">
                <div className="education-header">
                  <h3>{edu.school}</h3>
                  <span className="education-date">
                    {formatDate(edu.from)} - {formatDate(edu.to)}
                  </span>
                </div>
                <p className="education-degree">
                  <FaGraduationCap /> {edu.degree} in {edu.fieldOfStudy}
                </p>
                <p className="education-description">{edu.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .profile-page {
          padding: 20px 0;
        }

        .profile-header {
          display: flex;
          align-items: center;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 30px;
          margin-bottom: 20px;
        }

        .profile-avatar {
          margin-right: 30px;
        }

        .avatar-placeholder {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background-color: #6200ea;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: bold;
        }

        .profile-info {
          flex: 1;
        }

        .profile-info h1 {
          margin: 0 0 10px;
          font-size: 2rem;
        }

        .profile-headline {
          margin: 0 0 10px;
          font-size: 1.2rem;
          color: #333;
        }

        .profile-location {
          display: flex;
          align-items: center;
          margin: 0 0 15px;
          color: #666;
        }

        .profile-location svg {
          margin-right: 8px;
        }

        .profile-social {
          display: flex;
          gap: 15px;
        }

        .profile-social a {
          color: #6200ea;
          font-size: 1.5rem;
          transition: color 0.3s;
        }

        .profile-social a:hover {
          color: #3700b3;
        }

        .profile-actions {
          margin-left: 20px;
        }

        .profile-tabs {
          display: flex;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          margin-bottom: 20px;
          overflow: hidden;
        }

        .profile-tab {
          flex: 1;
          padding: 15px;
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .profile-tab.active {
          background-color: #6200ea;
          color: white;
        }

        .profile-content {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 30px;
        }

        .profile-section {
          margin-bottom: 30px;
        }

        .profile-section h2 {
          margin-top: 0;
          margin-bottom: 15px;
          color: #333;
          font-size: 1.5rem;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skill-tag {
          background-color: #f0f0f0;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 0.9rem;
        }

        .experience-item, .education-item {
          margin-bottom: 25px;
          padding-bottom: 25px;
          border-bottom: 1px solid #eee;
        }

        .experience-item:last-child, .education-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .experience-header, .education-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
        }

        .experience-header h3, .education-header h3 {
          margin: 0;
          font-size: 1.2rem;
        }

        .experience-date, .education-date {
          color: #666;
          font-size: 0.9rem;
        }

        .experience-company, .education-degree {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          color: #666;
        }

        .experience-company svg, .education-degree svg {
          margin-right: 8px;
        }

        .experience-description, .education-description {
          color: #333;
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
          .profile-header {
            flex-direction: column;
            text-align: center;
          }

          .profile-avatar {
            margin-right: 0;
            margin-bottom: 20px;
          }

          .profile-social {
            justify-content: center;
          }

          .profile-actions {
            margin-left: 0;
            margin-top: 20px;
          }

          .experience-header, .education-header {
            flex-direction: column;
          }

          .experience-date, .education-date {
            margin-top: 5px;
          }
        }
      `}</style>
    </div>
  )
}

export default Profile
