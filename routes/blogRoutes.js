import express from "express";
import {
  createBlog,
  getBlogs,
  getSingleBlog,
  deleteBlog,
  updateBlog,
} from "../controller/blogController.js";

const router = express.Router();

router.post("/blog", createBlog);
router.get("/blogs", getBlogs);
router.get("/blogs/:id", getSingleBlog);
router.delete("/blog/:id", deleteBlog);
router.put("/blog/:id", updateBlog);

export default router;
