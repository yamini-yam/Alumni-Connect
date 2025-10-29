"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, Link } from "react-router-dom"
import { FaArrowLeft, FaPaperPlane, FaUsers } from "react-icons/fa"
import { useAuth } from "../context/AuthContext"
import { toast } from "react-toastify"

const Conversation = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [conversation, setConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    const fetchConversation = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we're using mock data

        // Mock conversation data
        const mockConversation = {
          id: Number.parseInt(id),
          participants: [
            {
              id: 2,
              firstName: "Sarah",
              lastName: "Johnson",
              avatar: null,
            },
          ],
          isGroup: false,
        }

        // Mock messages data
        const mockMessages = [
          {
            id: 1,
            sender: {
              id: 2,
              firstName: "Sarah",
              lastName: "Johnson",
              avatar: null,
            },
            text: "Hi there! How have you been since graduation?",
            timestamp: "2023-07-15T10:15:00Z",
          },
          {
            id: 2,
            sender: {
              id: 1, // Current user
              firstName: "John",
              lastName: "Doe",
              avatar: null,
            },
            text: "I've been great! Working at a tech company in San Francisco now. How about you?",
            timestamp: "2023-07-15T10:18:00Z",
          },
          {
            id: 3,
            sender: {
              id: 2,
              firstName: "Sarah",
              lastName: "Johnson",
              avatar: null,
            },
            text: "That sounds exciting! I'm working in research at the university. By the way, are you planning to attend the alumni event next month?",
            timestamp: "2023-07-15T10:25:00Z",
          },
          {
            id: 4,
            sender: {
              id: 1, // Current user
              firstName: "John",
              lastName: "Doe",
              avatar: null,
            },
            text: "Yes, I already RSVP'd. It'll be great to catch up with everyone in person!",
            timestamp: "2023-07-15T10:28:00Z",
          },
          {
            id: 5,
            sender: {
              id: 2,
              firstName: "Sarah",
              lastName: "Johnson",
              avatar: null,
            },
            text: "Looking forward to the alumni event next month!",
            timestamp: "2023-07-15T10:30:00Z",
          },
        ]

        setConversation(mockConversation)
        setMessages(mockMessages)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching conversation:", err)
        toast.error("Failed to load conversation")
        setLoading(false)
      }
    }

    fetchConversation()
  }, [id])

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()

    if (!newMessage.trim()) return

    // In a real app, this would be an API call
    // For demo purposes, we're just updating the state
    const newMsg = {
      id: messages.length + 1,
      sender: {
        id: 1, // Current user
        firstName: "John",
        lastName: "Doe",
        avatar: null,
      },
      text: newMessage,
      timestamp: new Date().toISOString(),
    }

    setMessages([...messages, newMsg])
    setNewMessage("")
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })
  }

  const getConversationName = () => {
    if (conversation?.isGroup) {
      return "Group Chat"
    } else {
      const participant = conversation?.participants[0]
      return `${participant?.firstName} ${participant?.lastName}`
    }
  }

  const getInitials = (sender) => {
    return `${sender.firstName.charAt(0)}${sender.lastName.charAt(0)}`
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!conversation) {
    return (
      <div className="not-found">
        <h2>Conversation Not Found</h2>
        <p>The conversation you are looking for does not exist or has been removed.</p>
        <Link to="/messages" className="btn btn-primary">
          <FaArrowLeft /> Back to Messages
        </Link>
      </div>
    )
  }

  return (
    <div className="conversation-page">
      <div className="page-header">
        <Link to="/messages" className="btn btn-secondary">
          <FaArrowLeft /> Back to Messages
        </Link>
      </div>

      <div className="conversation-container">
        <div className="conversation-header">
          <div className="conversation-avatar">
            {conversation.isGroup ? (
              <div className="avatar-placeholder group">
                <FaUsers />
              </div>
            ) : (
              <div className="avatar-placeholder">{getInitials(conversation.participants[0])}</div>
            )}
          </div>
          <div className="conversation-info">
            <h2>{getConversationName()}</h2>
            <p>
              {conversation.isGroup
                ? "Group Chat • 5 members"
                : `Alumni • Class of ${Math.floor(Math.random() * 10) + 2010}`}
            </p>
          </div>
        </div>

        <div className="messages-container">
          {messages.map((message, index) => {
            const isFirstMessageOfDay =
              index === 0 ||
              new Date(message.timestamp).toDateString() !== new Date(messages[index - 1].timestamp).toDateString()

            const isCurrentUser = message.sender.id === 1 // Assuming current user id is 1

            return (
              <div key={message.id}>
                {isFirstMessageOfDay && (
                  <div className="date-separator">
                    <span>{formatDate(message.timestamp)}</span>
                  </div>
                )}
                <div className={`message ${isCurrentUser ? "sent" : "received"}`}>
                  {!isCurrentUser && (
                    <div className="message-avatar">
                      <div className="avatar-placeholder">{getInitials(message.sender)}</div>
                    </div>
                  )}
                  <div className="message-content">
                    <div className="message-bubble">
                      <p>{message.text}</p>
                    </div>
                    <span className="message-time">{formatTime(message.timestamp)}</span>
                  </div>
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        <div className="message-input-container">
          <form onSubmit={handleSendMessage}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="message-input"
            />
            <button type="submit" className="send-button" disabled={!newMessage.trim()}>
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .conversation-page {
          padding: 20px 0;
        }

        .page-header {
          margin-bottom: 20px;
        }

        .page-header a {
          display: flex;
          align-items: center;
        }

        .page-header a svg {
          margin-right: 8px;
        }

        .conversation-container {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          height: 70vh;
        }

        .conversation-header {
          display: flex;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid #eee;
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
          font-size: 1.2rem;
          font-weight: bold;
        }

        .avatar-placeholder.group {
          font-size: 1.5rem;
        }

        .conversation-info h2 {
          margin: 0;
          font-size: 1.2rem;
        }

        .conversation-info p {
          margin: 5px 0 0;
          font-size: 0.9rem;
          color: #666;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 15px;
        }

        .date-separator {
          text-align: center;
          margin: 20px 0;
          position: relative;
        }

        .date-separator:before {
          content: "";
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background-color: #eee;
          z-index: 1;
        }

        .date-separator span {
          background-color: white;
          padding: 0 10px;
          position: relative;
          z-index: 2;
          color: #666;
          font-size: 0.9rem;
        }

        .message {
          display: flex;
          margin-bottom: 15px;
        }

        .message.sent {
          justify-content: flex-end;
        }

        .message-avatar {
          margin-right: 10px;
        }

        .message-avatar .avatar-placeholder {
          width: 35px;
          height: 35px;
          font-size: 0.9rem;
        }

        .message-content {
          max-width: 70%;
        }

        .message-bubble {
          padding: 10px 15px;
          border-radius: 18px;
          position: relative;
        }

        .message.sent .message-bubble {
          background-color: #6200ea;
          color: white;
          border-bottom-right-radius: 4px;
        }

        .message.received .message-bubble {
          background-color: #f0f0f0;
          border-bottom-left-radius: 4px;
        }

        .message-bubble p {
          margin: 0;
          word-wrap: break-word;
        }

        .message-time {
          display: block;
          font-size: 0.8rem;
          color: #666;
          margin-top: 5px;
        }

        .message.sent .message-time {
          text-align: right;
        }

        .message-input-container {
          padding: 15px;
          border-top: 1px solid #eee;
        }

        .message-input-container form {
          display: flex;
          align-items: center;
        }

        .message-input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 20px;
          font-size: 16px;
        }

        .message-input:focus {
          outline: none;
          border-color: #6200ea;
        }

        .send-button {
          background-color: #6200ea;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 10px;
          cursor: pointer;
        }

        .send-button:disabled {
          background-color: #ccc;
          cursor: not-allowed;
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
      `}</style>
    </div>
  )
}

export default Conversation
