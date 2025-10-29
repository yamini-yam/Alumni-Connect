const express = require("express")
const router = express.Router()
const Message = require("../models/Message")
const Conversation = require("../models/Conversation")
const User = require("../models/User")
const { protect } = require("../middleware/auth")

// @route   GET api/messages/conversations
// @desc    Get all conversations for a user
// @access  Private
router.get("/conversations", protect, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: { $in: [req.user.id] },
    })
      .populate("participants", ["firstName", "lastName", "avatar"])
      .populate("lastMessage")
      .sort({ updatedAt: -1 })

    res.status(200).json({
      success: true,
      count: conversations.length,
      data: conversations,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/messages/conversations
// @desc    Create a new conversation
// @access  Private
router.post("/conversations", protect, async (req, res) => {
  try {
    const { receiverId, isGroup, groupName, participants } = req.body

    // For direct messages
    if (!isGroup) {
      // Check if conversation already exists
      const existingConversation = await Conversation.findOne({
        isGroup: false,
        participants: { $all: [req.user.id, receiverId] },
      })

      if (existingConversation) {
        return res.status(200).json({
          success: true,
          data: existingConversation,
        })
      }

      // Create new conversation
      const newConversation = await Conversation.create({
        participants: [req.user.id, receiverId],
        isGroup: false,
      })

      return res.status(201).json({
        success: true,
        data: newConversation,
      })
    }

    // For group conversations
    if (!groupName || !participants || participants.length < 2) {
      return res.status(400).json({
        success: false,
        error: "Group name and at least 2 participants are required",
      })
    }

    // Make sure current user is included
    if (!participants.includes(req.user.id)) {
      participants.push(req.user.id)
    }

    const newGroupConversation = await Conversation.create({
      participants,
      isGroup: true,
      groupName,
    })

    res.status(201).json({
      success: true,
      data: newGroupConversation,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/messages/conversations/:id
// @desc    Get messages for a conversation
// @access  Private
router.get("/conversations/:id", protect, async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id)

    if (!conversation) {
      return res.status(404).json({
        success: false,
        error: "Conversation not found",
      })
    }

    // Check if user is part of the conversation
    if (!conversation.participants.includes(req.user.id)) {
      return res.status(401).json({
        success: false,
        error: "Not authorized to view this conversation",
      })
    }

    const messages = await Message.find({ conversation: req.params.id })
      .populate("sender", ["firstName", "lastName", "avatar"])
      .sort({ createdAt: 1 })

    // Mark messages as read
    await Message.updateMany(
      {
        conversation: req.params.id,
        sender: { $ne: req.user.id },
        read: false,
      },
      { read: true },
    )

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/messages
// @desc    Send a message
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { conversationId, text } = req.body

    const conversation = await Conversation.findById(conversationId)

    if (!conversation) {
      return res.status(404).json({
        success: false,
        error: "Conversation not found",
      })
    }

    // Check if user is part of the conversation
    if (!conversation.participants.includes(req.user.id)) {
      return res.status(401).json({
        success: false,
        error: "Not authorized to send messages in this conversation",
      })
    }

    const newMessage = await Message.create({
      conversation: conversationId,
      sender: req.user.id,
      text,
    })

    // Update last message in conversation
    conversation.lastMessage = newMessage._id
    await conversation.save()

    // Populate sender info
    const message = await Message.findById(newMessage._id).populate("sender", ["firstName", "lastName", "avatar"])

    res.status(201).json({
      success: true,
      data: message,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/messages/unread
// @desc    Get count of unread messages
// @access  Private
router.get("/unread", protect, async (req, res) => {
  try {
    const count = await Message.countDocuments({
      sender: { $ne: req.user.id },
      read: false,
      conversation: { $in: await Conversation.find({ participants: req.user.id }).select("_id") },
    })

    res.status(200).json({
      success: true,
      data: count,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

module.exports = router
