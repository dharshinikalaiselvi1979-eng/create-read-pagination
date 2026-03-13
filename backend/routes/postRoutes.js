const express = require("express");

const router = express.Router();

const {createPost,getPosts} = require("../controllers/postController");

const newLocal = "../middleware/authMiddleware";
const authMiddleware = require(newLocal);

router.post("/create",authMiddleware,createPost);

router.get("/posts",authMiddleware,getPosts);

module.exports = router;