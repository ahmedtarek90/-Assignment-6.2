const express = require("express");
const commentsController = require("../controllers/commentsController");

const router = express.Router();

router.post("/", commentsController.bulkCreate);
router.patch("/:commentId", commentsController.updateContentWithOwnership);
router.post("/find-or-create", commentsController.findOrCreate);
router.get("/search", commentsController.searchByWordWithCount);
router.get("/newest/:postId", commentsController.getNewest3ForPost);
router.get("/details/:id", commentsController.getDetailsByPk);

module.exports = router;


