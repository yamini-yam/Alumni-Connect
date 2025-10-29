const express = require("express")
const router = express.Router()
const Profile = require("../models/Profile")
const User = require("../models/User")
const { protect } = require("../middleware/auth")

// @route   GET api/profiles/me
// @desc    Get current user's profile
// @access  Private
router.get("/me", protect, async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate("user", ["firstName", "lastName", "avatar"])

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: "Profile not found",
      })
    }

    res.status(200).json({
      success: true,
      data: profile,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/profiles
// @desc    Create or update user profile
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const {
      college,
      graduationYear,
      degree,
      major,
      location,
      bio,
      currentPosition,
      company,
      skills,
      experience,
      education,
      social,
    } = req.body

    // Build profile object
    const profileFields = {}
    profileFields.user = req.user.id
    if (college) profileFields.college = college
    if (graduationYear) profileFields.graduationYear = graduationYear
    if (degree) profileFields.degree = degree
    if (major) profileFields.major = major
    if (location) profileFields.location = location
    if (bio) profileFields.bio = bio
    if (currentPosition) profileFields.currentPosition = currentPosition
    if (company) profileFields.company = company
    if (skills) {
      profileFields.skills = skills.split(",").map((skill) => skill.trim())
    }

    // Build social object
    profileFields.social = {}
    if (social && social.linkedin) profileFields.social.linkedin = social.linkedin
    if (social && social.twitter) profileFields.social.twitter = social.twitter
    if (social && social.facebook) profileFields.social.facebook = social.facebook
    if (social && social.instagram) profileFields.social.instagram = social.instagram
    if (social && social.website) profileFields.social.website = social.website

    // Handle experience and education arrays
    if (experience) profileFields.experience = experience
    if (education) profileFields.education = education

    let profile = await Profile.findOne({ user: req.user.id })

    if (profile) {
      // Update
      profile = await Profile.findOneAndUpdate({ user: req.user.id }, { $set: profileFields }, { new: true })

      return res.status(200).json({
        success: true,
        data: profile,
      })
    }

    // Create
    profile = await Profile.create(profileFields)

    res.status(201).json({
      success: true,
      data: profile,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/profiles
// @desc    Get all profiles
// @access  Public
router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.find().populate("user", ["firstName", "lastName", "avatar"])

    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/profiles/user/:user_id
// @desc    Get profile by user ID
// @access  Public
router.get("/user/:user_id", async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.params.user_id }).populate("user", [
      "firstName",
      "lastName",
      "avatar",
    ])

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: "Profile not found",
      })
    }

    res.status(200).json({
      success: true,
      data: profile,
    })
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        error: "Profile not found",
      })
    }
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/profiles/experience
// @desc    Add profile experience
// @access  Private
router.put("/experience", protect, async (req, res) => {
  try {
    const { title, company, location, from, to, current, description } = req.body

    const newExp = {
      title,
      company,
      location,
      from,
      to,
      current,
      description,
    }

    const profile = await Profile.findOne({ user: req.user.id })

    profile.experience.unshift(newExp)

    await profile.save()

    res.status(200).json({
      success: true,
      data: profile,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/profiles/education
// @desc    Add profile education
// @access  Private
router.put("/education", protect, async (req, res) => {
  try {
    const { school, degree, fieldOfStudy, from, to, current, description } = req.body

    const newEdu = {
      school,
      degree,
      fieldOfStudy,
      from,
      to,
      current,
      description,
    }

    const profile = await Profile.findOne({ user: req.user.id })

    profile.education.unshift(newEdu)

    await profile.save()

    res.status(200).json({
      success: true,
      data: profile,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

module.exports = router
