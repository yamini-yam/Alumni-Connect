const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const morgan = require("morgan")
const connectDB = require("./config/db")
const errorHandler = require("./middleware/error")
const path = require("path")

// Load env vars
dotenv.config()

// Connect to database
connectDB()

// Route files
const auth = require("./routes/auth")
const users = require("./routes/users")
const profiles = require("./routes/profiles")
const events = require("./routes/events")
const posts = require("./routes/posts")
const messages = require("./routes/messages")

const app = express()

// Body parser
app.use(express.json())

// Enable CORS
app.use(cors())

// Dev logging middleware
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"))
}

// Set static folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// Mount routers
app.use("/api/auth", auth)
app.use("/api/users", users)
app.use("/api/profiles", profiles)
app.use("/api/events", events)
app.use("/api/posts", posts)
app.use("/api/messages", messages)

// Error handler middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.log(`Error: ${err.message}`)
  // Close server & exit process
  server.close(() => process.exit(1))
})
