"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaSearch, FaPlus, FaCircle } from "react-icons/fa"
import { toast } from "react-toastify"

const Messages = () => {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock conversations data
        const mockConversations = [
          {
            id: 1,
            participants: [
              {
                id: 2,
                firstName: "Sarah",
                lastName: "Johnson",
                avatar: null,
              },
            ],
            lastMessage: {
              text: "Looking forward to the alumni event next month!",
              timestamp: "2023-07-15T10:30:00Z",
              read: false,
            },
            isGroup: false,
          },
          {
            id: 2,
            participants: [
              {
                id: 3,
                firstName: "Michael",
                lastName: "Chen",
                avatar: null,
              },
              {
                id: 4,
                firstName: "Emily",
                lastName: "Rodriguez",
                avatar: null,
              },
              {
                id: 5,
                firstName: "David",
                lastName: "Kim",
                avatar: null,
              },
            ],
            lastMessage: {
              text: "Michael: Has anyone seen the latest newsletter?",
              timestamp: "2023-07-14T15:45:00Z",
              read: true,
            },
            isGroup: true,
            groupName: "Alumni Group Chat",
          },
          {
            id: 3,
            participants: [
              {
                id: 5,
                firstName: "David",
                lastName: "Kim",
                avatar: null,
              },
            ],
            lastMessage: {
              text: "Thanks for connecting me with your colleague.",
              timestamp: "2023-07-14T09:20:00Z",
              read: true,
            },
            isGroup: false,
          },
          {
            id: 4,
            participants: [
              {
                id: 6,
                firstName: "Career",
                lastName: "Services",
                avatar: null,
              },
            ],
            lastMessage: {
              text: "We have a new job opportunity that matches your profile.",
              timestamp: "2023-07-12T14:10:00Z",
              read: true,
            },
            isGroup: false,
          },
          {
            id: 5,
            participants: [
              {
                id: 4,
                firstName: "Emily",
                lastName: "Rodriguez",
                avatar: null,
              },
            ],
            lastMessage: {
              text: "Can you share your experience working at Tech Solutions?",
              timestamp: "2023-07-10T11:05:00Z",
              read: true,
            },
            isGroup: false,
          },
        ]

        setConversations(mockConversations)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching conversations:", err)
        toast.error("Failed to load messages")
        setLoading(false)
      }
    }

    fetchConversations()
  }, [])

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (diffDays === 1) {
      return "Yesterday"
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: "long" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const getConversationName = (conversation) => {
    if (conversation.isGroup) {
      return conversation.groupName
    } else {
      const participant = conversation.participants[0]
      return `${participant.firstName} ${participant.lastName}`
    }
  }

  const getInitials = (conversation) => {
    if (conversation.isGroup) {
      return "GC"
    } else {
      const participant = conversation.participants[0]
      return `${participant.firstName.charAt(0)}${participant.lastName.charAt(0)}`
    }
  }

  const filteredConversations = conversations.filter((conversation) => {
    const name = getConversationName(conversation).toLowerCase()
    return name.includes(searchTerm.toLowerCase())
  })

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="messages-page">
      <h1>Messages</h1>

      <div className="messages-container">
        <div className="conversations-sidebar">
          <div className="conversations-header">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="new-message-btn">
              <FaPlus /> New Message
            </button>
          </div>

          <div className="conversations-list">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conversation) => (
                <Link key={conversation.id} to={`/messages/${conversation.id}`} className="conversation-item">
                  <div className="conversation-avatar">
                    <div className="avatar-placeholder">{getInitials(conversation)}</div>
                  </div>
                  <div className="conversation-content">
                    <div className="conversation-header">
                      <h3>{getConversationName(conversation)}</h3>
                      <span className="conversation-time">{formatTime(conversation.lastMessage.timestamp)}</span>
                    </div>
                    <p className={`conversation-preview ${!conversation.lastMessage.read ? "unread" : ""}`}>
                      {conversation.lastMessage.text}
                    </p>
                  </div>
                  {!conversation.lastMessage.read && <FaCircle className="unread-indicator" />}
                </Link>
              ))
            ) : (
              <div className="no-conversations">
                <p>No conversations found.</p>
              </div>
            )}
          </div>
        </div>

        <div className="message-placeholder">
          <div className="placeholder-content">
            <h2>Select a conversation</h2>
            <p>Choose a conversation from the list or start a new one.</p>
            <button className="btn btn-primary">
              <FaPlus /> New Message
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .messages-page {
          padding: 20px 0;
        }

        h1 {
          margin-bottom: 30px;
          color: #333;
        }

        .messages-container {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 20px;
          height: 70vh;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .conversations-sidebar {
          border-right: 1px solid #eee;
          display: flex;
          flex-direction: column;
        }

        .conversations-header {
          padding: 15px;
          border-bottom: 1px solid #eee;
        }

        .search-bar {
          display: flex;
          align-items: center;
          background-color: #f5f5f5;
          border-radius: 20px;
          padding: 8px 15px;
          margin-bottom: 15px;
        }

        .search-icon {
          color: #666;
          margin-right: 10px;
        }

        .search-input {
          flex: 1;
          border: none;
          background: none;
          font-size: 16px;
        }

        .search-input:focus {
          outline: none;
        }

        .new-message-btn {
          width: 100%;
          padding: 8px;
          border: none;
          border-radius: 5px;
          background-color: #6200ea;
          color: white;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .new-message-btn svg {
          margin-right: 8px;
        }

        .conversations-list {
          flex: 1;
          overflow-y: auto;
        }

        .conversation-item {
          display: flex;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid #eee;
          cursor: pointer;
          position: relative;
        }

        .conversation-item:hover {
          background-color: #f9f9f9;
        }

        .conversation-avatar {
          margin-right: 15px;
        }

        .avatar-placeholder {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #6200ea;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          font-weight: bold;
        }

        .conversation-content {
          flex: 1;
          min-width: 0;
        }

        .conversation-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }

        .conversation-header h3 {
          margin: 0;
          font-size: 1rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .conversation-time {
          font-size: 0.8rem;
          color: #666;
        }

        .conversation-preview {
          margin: 0;
          font-size: 0.9rem;
          color: #666;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .conversation-preview.unread {
          font-weight: bold;
          color: #333;
        }

        .unread-indicator {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #6200ea;
          font-size: 0.8rem;
        }

        .no-conversations {
          padding: 20px;
          text-align: center;
          color: #666;
        }

        .message-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f9f9f9;
        }

        .placeholder-content {
          text-align: center;
          padding: 20px;
        }

        .placeholder-content h2 {
          margin-top: 0;
          margin-bottom: 10px;
          color: #333;
        }

        .placeholder-content p {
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
          .messages-container {
            grid-template-columns: 1fr;
          }

          .message-placeholder {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}

export default Messages
