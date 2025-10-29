"use client"

import { useState, useEffect } from "react"
import { FaSearch, FaFilter, FaUserPlus, FaEnvelope } from "react-icons/fa"
import { toast } from "react-toastify"

const Alumni = () => {
  const [alumni, setAlumni] = useState([])
  const [filteredAlumni, setFilteredAlumni] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState({
    graduationYear: "",
    degree: "",
    location: "",
  })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock alumni data
        const mockAlumni = [
          {
            id: 1,
            firstName: "Abhi",
            lastName: "Roobhini",
            graduationYear: "2015",
            degree: "Ph.D.",
            major: "Environmental Science",
            currentPosition: "Research Scientist",
            company: "Global Research Institute",
            location: "Boston, MA",
            avatar: null,
          },
          {
            id: 2,
            firstName: "Kavitha",
            lastName: "S",
            graduationYear: "2018",
            degree: "Bachelor",
            major: "Computer Science",
            currentPosition: "Software Engineer",
            company: "Tech Innovations",
            location: "San Francisco, CA",
            avatar: null,
          },
          {
            id: 3,
            firstName: "Jwanisha",
            lastName: "K",
            graduationYear: "2016",
            degree: "Master",
            major: "Business Administration",
            currentPosition: "Marketing Director",
            company: "Creative Media Group",
            location: "New York, NY",
            avatar: null,
          },
          {
            id: 4,
            firstName: "Nivetha",
            lastName: "Rameshkumar",
            graduationYear: "2019",
            degree: "Bachelor",
            major: "Finance",
            currentPosition: "Financial Analyst",
            company: "Global Investments",
            location: "Chicago, IL",
            avatar: null,
          },
          {
            id: 5,
            firstName: "Laxmi",
            lastName: "Priyya",
            graduationYear: "2017",
            degree: "Master",
            major: "Electrical Engineering",
            currentPosition: "Product Manager",
            company: "Innovative Electronics",
            location: "Seattle, WA",
            avatar: null,
          },
          {
            id: 6,
            firstName: "Shivani",
            lastName: "S",
            graduationYear: "2020",
            degree: "Bachelor",
            major: "Psychology",
            currentPosition: "HR Specialist",
            company: "People First Inc.",
            location: "Austin, TX",
            avatar: null,
          },
        ]

        setAlumni(mockAlumni)
        setFilteredAlumni(mockAlumni)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching alumni:", err)
        toast.error("Failed to load alumni data")
        setLoading(false)
      }
    }

    fetchAlumni()
  }, [])

  useEffect(() => {
    // Filter alumni based on search term and filters
    const result = alumni.filter((alumnus) => {
      const fullName = `${alumnus.firstName} ${alumnus.lastName}`.toLowerCase()
      const matchesSearch =
        searchTerm === "" ||
        fullName.includes(searchTerm.toLowerCase()) ||
        alumnus.currentPosition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumnus.company.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesYear = filters.graduationYear === "" || alumnus.graduationYear === filters.graduationYear
      const matchesDegree = filters.degree === "" || alumnus.degree === filters.degree
      const matchesLocation = filters.location === "" || alumnus.location.includes(filters.location)

      return matchesSearch && matchesYear && matchesDegree && matchesLocation
    })

    setFilteredAlumni(result)
  }, [searchTerm, filters, alumni])

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    })
  }

  const resetFilters = () => {
    setSearchTerm("")
    setFilters({
      graduationYear: "",
      degree: "",
      location: "",
    })
  }

  const handleConnect = (id) => {
    toast.success("Connection request sent!")
  }

  const handleMessage = (id) => {
    toast.info("Messaging feature coming soon!")
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="alumni-page">
      <h1>Alumni Directory</h1>

      <div className="search-container">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, position, or company..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
            <FaFilter /> Filters
          </button>
        </div>

        {showFilters && (
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="graduationYear">Graduation Year</label>
              <select
                id="graduationYear"
                name="graduationYear"
                value={filters.graduationYear}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Years</option>
                <option value="2015">2015</option>
                <option value="2016">2016</option>
                <option value="2017">2017</option>
                <option value="2018">2018</option>
                <option value="2019">2019</option>
                <option value="2020">2020</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="degree">Degree</label>
              <select
                id="degree"
                name="degree"
                value={filters.degree}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Degrees</option>
                <option value="Bachelor">Bachelor's</option>
                <option value="Master">Master's</option>
                <option value="Ph.D.">Ph.D.</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="location">Location</label>
              <select
                id="location"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Locations</option>
                <option value="New York">New York</option>
                <option value="San Francisco">San Francisco</option>
                <option value="Boston">Boston</option>
                <option value="Chicago">Chicago</option>
                <option value="Seattle">Seattle</option>
                <option value="Austin">Austin</option>
              </select>
            </div>

            <button className="btn btn-secondary" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <div className="alumni-count">
        Showing {filteredAlumni.length} of {alumni.length} alumni
      </div>

      <div className="alumni-grid">
        {filteredAlumni.length > 0 ? (
          filteredAlumni.map((alumnus) => (
            <div key={alumnus.id} className="alumni-card">
              <div className="alumni-header">
                <div className="alumni-avatar">
                  {alumnus.avatar ? (
                    <img src={alumnus.avatar || "/placeholder.svg"} alt={`${alumnus.firstName} ${alumnus.lastName}`} />
                  ) : (
                    <div className="avatar-placeholder">
                      {alumnus.firstName.charAt(0)}
                      {alumnus.lastName.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="alumni-name">
                  <h3>
                    {alumnus.firstName} {alumnus.lastName}
                  </h3>
                  <p className="alumni-year">Class of {alumnus.graduationYear}</p>
                </div>
              </div>

              <div className="alumni-details">
                <p>
                  <strong>Degree:</strong> {alumnus.degree} in {alumnus.major}
                </p>
                <p>
                  <strong>Current Position:</strong> {alumnus.currentPosition}
                </p>
                <p>
                  <strong>Company:</strong> {alumnus.company}
                </p>
                <p>
                  <strong>Location:</strong> {alumnus.location}
                </p>
              </div>

              <div className="alumni-actions">
                <button className="btn btn-primary btn-sm" onClick={() => handleConnect(alumnus.id)}>
                  <FaUserPlus /> Connect
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => handleMessage(alumnus.id)}>
                  <FaEnvelope /> Message
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No alumni found matching your search criteria.</p>
            <button className="btn btn-secondary" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .alumni-page {
          padding: 20px 0;
        }

        h1 {
          margin-bottom: 30px;
          color: #333;
        }

        .search-container {
          margin-bottom: 20px;
        }

        .search-bar {
          display: flex;
          align-items: center;
          background-color: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 10px 15px;
          margin-bottom: 15px;
        }

        .search-icon {
          color: #666;
          margin-right: 10px;
        }

        .search-input {
          flex: 1;
          border: none;
          padding: 8px 0;
          font-size: 16px;
        }

        .search-input:focus {
          outline: none;
        }

        .filter-toggle {
          display: flex;
          align-items: center;
          background: none;
          border: none;
          color: #6200ea;
          font-weight: 500;
          cursor: pointer;
          padding: 8px 12px;
        }

        .filter-toggle svg {
          margin-right: 5px;
        }

        .filters {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          background-color: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 15px;
          margin-bottom: 20px;
          align-items: end;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .filter-group label {
          margin-bottom: 8px;
          font-weight: 500;
        }

        .filter-select {
          padding: 8px 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 16px;
        }

        .alumni-count {
          margin-bottom: 20px;
          color: #666;
        }

        .alumni-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .alumni-card {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 20px;
          display: flex;
          flex-direction: column;
        }

        .alumni-header {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
        }

        .alumni-avatar {
          margin-right: 15px;
        }

        .avatar-placeholder {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: #6200ea;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          font-weight: bold;
        }

        .alumni-name h3 {
          margin: 0 0 5px;
          font-size: 1.2rem;
        }

        .alumni-year {
          margin: 0;
          color: #666;
          font-size: 0.9rem;
        }

        .alumni-details {
          flex: 1;
          margin-bottom: 15px;
        }

        .alumni-details p {
          margin: 8px 0;
          font-size: 0.9rem;
        }

        .alumni-actions {
          display: flex;
          gap: 10px;
        }

        .btn-sm {
          padding: 8px 12px;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .btn-sm svg {
          margin-right: 5px;
        }

        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 40px;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .no-results p {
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

        @media (max-width: 768px) {
          .filters {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default Alumni
