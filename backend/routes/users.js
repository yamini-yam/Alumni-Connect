const express = require("express")
const router = express.Router()
const User = require("../models/User")
const { protect, authorize } = require("../middleware/auth")

// @route   GET api/users
// @desc    Get all users
// @access  Private/Admin
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const users = await User.find().select("-password")

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/users/:id
// @desc    Get user by ID
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      })
    }

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        error: "User not found",
      })
    }
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/users/update
// @desc    Update user details
// @access  Private
router.put("/update", protect, async (req, res) => {
  try {
    const { firstName, lastName, avatar } = req.body

    const updateFields = {}
    if (firstName) updateFields.firstName = firstName
    if (lastName) updateFields.lastName = lastName
    if (avatar) updateFields.avatar = avatar

    const user = await User.findByIdAndUpdate(req.user.id, { $set: updateFields }, { new: true }).select("-password")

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

// @route   PUT api/users/password
// @desc    Update password
// @access  Private
router.put("/password", protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    // Check current password
    const user = await User.findById(req.user.id).select("+password")

    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({
        success: false,
        error: "Current password is incorrect",
      })
    }

    user.password = newPassword
    await user.save()

    res.status(200).json({
      success: true,
      message: "Password updated successfully",
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

module.exports = router
