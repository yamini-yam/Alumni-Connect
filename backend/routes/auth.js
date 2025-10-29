const express = require("express")
const router = express.Router()
const User = require("../models/User")
const { protect } = require("../middleware/auth")

// @route   POST api/auth/register
// @desc    Register user
// @access  Public
router.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password, college, graduationYear, degree } = req.body

    // Check if user exists
    let user = await User.findOne({ email })

    if (user) {
      return res.status(400).json({
        success: false,
        error: "User already exists",
      })
    }

    // Create user
    user = await User.create({
      firstName,
      lastName,
      email,
      password,
    })

    // Create profile
    const Profile = require("../models/Profile")
    await Profile.create({
      user: user._id,
      college,
      graduationYear,
      degree,
    })

    sendTokenResponse(user, 201, res)
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/auth/login
// @desc    Login user & get token
// @access  Public
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Please provide an email and password",
      })
    }

    // Check for user
    const user = await User.findOne({ email }).select("+password")

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
      })
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
      })
    }

    sendTokenResponse(user, 200, res)
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/auth/me
// @desc    Get current logged in user
// @access  Private
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/auth/logout
// @desc    Log user out / clear cookie
// @access  Private
router.post("/logout", protect, (req, res) => {
  res.status(200).json({
    success: true,
    data: {},
  })
})

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = user.getSignedJwtToken()

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  })
}

module.exports = router
