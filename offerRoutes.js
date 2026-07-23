const express = require("express");

const {
  createOffer,
  getOffers,
  getOffer,
  updateOffer,
  deleteOffer,
} = require("../controllers/offerController");

const router = express.Router();

router.post("/", createOffer);

router.get("/", getOffers);

router.get("/:id", getOffer);

router.put("/:id", updateOffer);

router.delete("/:id", deleteOffer);

module.exports = router;