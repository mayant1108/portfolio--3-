const express = require("express");
const { add, get, getOne, update, remove } = require("../controller/APIs");
const router = express.Router()

// Routes for portfolio data
router.post("/add", add);          // Add new portfolio data
router.get("/get", get);           // Get all portfolio data
router.get("/getone", getOne);     // Get single (latest) portfolio data
router.put("/update", update);     // Update portfolio data
router.delete("/delete", remove); // Delete portfolio data

module.exports = router
