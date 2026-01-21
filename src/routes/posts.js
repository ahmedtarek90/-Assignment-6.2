const express = require("express");
const postsController = require("../controllers/postsController");

const router = express.Router();

router.post("/", postsController.create);
router.delete("/:postId", postsController.deleteByIdWithOwnership);
router.get("/details", postsController.getAllWithDetails);
router.get("/comment-count", postsController.getAllWithCommentCount);

module.exports = router;


