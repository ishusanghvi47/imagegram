const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({ message: "Image routes working" });
});

module.exports = router;
