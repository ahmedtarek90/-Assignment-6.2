const express = require("express");
const usersController = require("../controllers/usersController");

const router = express.Router();

router.post("/signup", usersController.signup);
router.put("/:id", usersController.upsertByPkSkipValidation);
router.get("/by-email", usersController.findByEmail);
router.get("/:id", usersController.findByIdExcludeRole);

module.exports = router;


