const express = require("express")
const router = express.Router()
const Event = require("../models/Event")
const { protect } = require("../middleware/auth")

// @route   GET api/events
// @desc    Get all events
// @access  Public
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 }).populate("organizer", ["firstName", "lastName", "avatar"])

    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/events/:id
// @desc    Get event by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("organizer", ["firstName", "lastName", "avatar"])

    if (!event) {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }

    res.status(200).json({
      success: true,
      data: event,
    })
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/events
// @desc    Create a new event
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, date, time, location, category, image } = req.body

    const newEvent = {
      title,
      description,
      date,
      time,
      location,
      category,
      image,
      organizer: req.user.id,
    }

    const event = await Event.create(newEvent)

    res.status(201).json({
      success: true,
      data: event,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/events/:id
// @desc    Update an event
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    let event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }

    // Make sure user is event organizer
    if (event.organizer.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        error: "Not authorized to update this event",
      })
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    res.status(200).json({
      success: true,
      data: event,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   DELETE api/events/:id
// @desc    Delete an event
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }

    // Make sure user is event organizer
    if (event.organizer.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        error: "Not authorized to delete this event",
      })
    }

    await event.remove()

    res.status(200).json({
      success: true,
      data: {},
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/events/:id/attend
// @desc    Attend an event
// @access  Private
router.put("/:id/attend", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }

    // Check if user is already attending
    if (event.attendees.some((attendee) => attendee.user.toString() === req.user.id)) {
      return res.status(400).json({
        success: false,
        error: "Already registered for this event",
      })
    }

    event.attendees.unshift({ user: req.user.id, status: req.body.status || "going" })

    await event.save()

    res.status(200).json({
      success: true,
      data: event,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/events/:id/unattend
// @desc    Unattend an event
// @access  Private
router.put("/:id/unattend", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        error: "Event not found",
      })
    }

    // Remove user from attendees
    event.attendees = event.attendees.filter((attendee) => attendee.user.toString() !== req.user.id)

    await event.save()

    res.status(200).json({
      success: true,
      data: event,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

module.exports = router
