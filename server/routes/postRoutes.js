import express from "express";
import protect from "../middleware/auth.js";
import { createPost, getAllPosts, getMyPosts } from "../controller/postControll.js";

const router = express.Router();

router.get("/all", getAllPosts);

router.post("/create", protect, createPost);

router.get("/myPosts", protect, getMyPosts);

export default router;
