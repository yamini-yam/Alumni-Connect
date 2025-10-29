const express = require("express")
const router = express.Router()
const Post = require("../models/Post")
const User = require("../models/User")
const { protect } = require("../middleware/auth")

// @route   GET api/posts
// @desc    Get all posts
// @access  Public
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate("user", ["firstName", "lastName", "avatar"])

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   GET api/posts/:id
// @desc    Get post by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("user", ["firstName", "lastName", "avatar"])

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      })
    }

    res.status(200).json({
      success: true,
      data: post,
    })
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      })
    }
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/posts
// @desc    Create a post
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")

    const newPost = {
      text: req.body.text,
      name: `${user.firstName} ${user.lastName}`,
      avatar: user.avatar,
      user: req.user.id,
    }

    const post = await Post.create(newPost)

    res.status(201).json({
      success: true,
      data: post,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   DELETE api/posts/:id
// @desc    Delete a post
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      })
    }

    // Check user
    if (post.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        error: "User not authorized",
      })
    }

    await post.remove()

    res.status(200).json({
      success: true,
      data: {},
    })
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      })
    }
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/posts/like/:id
// @desc    Like a post
// @access  Private
router.put("/like/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    // Check if the post has already been liked
    if (post.likes.some((like) => like.user.toString() === req.user.id)) {
      return res.status(400).json({
        success: false,
        error: "Post already liked",
      })
    }

    post.likes.unshift({ user: req.user.id })

    await post.save()

    res.status(200).json({
      success: true,
      data: post.likes,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   PUT api/posts/unlike/:id
// @desc    Unlike a post
// @access  Private
router.put("/unlike/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    // Check if the post has not yet been liked
    if (!post.likes.some((like) => like.user.toString() === req.user.id)) {
      return res.status(400).json({
        success: false,
        error: "Post has not yet been liked",
      })
    }

    // Remove the like
    post.likes = post.likes.filter((like) => like.user.toString() !== req.user.id)

    await post.save()

    res.status(200).json({
      success: true,
      data: post.likes,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   POST api/posts/comment/:id
// @desc    Comment on a post
// @access  Private
router.post("/comment/:id", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")
    const post = await Post.findById(req.params.id)

    const newComment = {
      text: req.body.text,
      name: `${user.firstName} ${user.lastName}`,
      avatar: user.avatar,
      user: req.user.id,
    }

    post.comments.unshift(newComment)

    await post.save()

    res.status(201).json({
      success: true,
      data: post.comments,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

// @route   DELETE api/posts/comment/:id/:comment_id
// @desc    Delete comment
// @access  Private
router.delete("/comment/:id/:comment_id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    // Pull out comment
    const comment = post.comments.find((comment) => comment.id === req.params.comment_id)

    // Make sure comment exists
    if (!comment) {
      return res.status(404).json({
        success: false,
        error: "Comment does not exist",
      })
    }

    // Check user
    if (comment.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        error: "User not authorized",
      })
    }

    // Get remove index
    post.comments = post.comments.filter((comment) => comment.id !== req.params.comment_id)

    await post.save()

    res.status(200).json({
      success: true,
      data: post.comments,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    })
  }
})

module.exports = router
