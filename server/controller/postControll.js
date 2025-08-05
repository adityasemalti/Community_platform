import { Post } from "../models/postModel.js";


// 🔸 Create a new post
export const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!content || !title) {
      return res.status(400).json({success:false, msg: "Title and content are required" });
    }

    const newPost = new Post({
      title,
      content,
      author: req.user.id,
    });

    await newPost.save();
    res.status(201).json({success:true, msg: "Post created", post: newPost });
  } catch (err) {
    res.status(500).json({success:false, msg: "Server error", error: err.message });
  }
};

// 🔸 Get all posts (for home feed)
export const getAllPosts = async (req, res) => {
  try {

    const posts = await Post.find().sort({createdAt:-1})
      .sort({ createdAt: -1 })
      .populate("author", "fullName bio");

    res.status(200).json({success:true,posts});
  } catch (err) {
    res.status(500).json({success:false, msg: "Server error", error: err.message });
  }
};


// 🔸 Get posts created by logged-in user
export const getMyPosts = async (req, res) => {
  try {
    const myId = req.user._id
    const myPosts = await Post.find({ author: myId }).sort({ createdAt: -1 });
    res.status(200).json({success:true,myPosts});
  } catch (err) {
    res.status(500).json({success:false, msg: "Server error", error: err.message });
  }
};


// ✅ GET post by ID
// GET /api/post/:id
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'fullName bio');
    if (!post) return res.status(404).json({ success: false, msg: "Post not found" });

    // Get other posts by same author (excluding current post)
    const morePosts = await Post.find({
      author: post.author._id,
      _id: { $ne: post._id },
    }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, post, morePosts });
  } catch (err) {
    res.status(500).json({ success: false, msg: "Server error", error: err.message });
  }
};
