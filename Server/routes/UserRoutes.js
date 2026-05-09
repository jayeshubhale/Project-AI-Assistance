const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const {
  registerUser,
  getAllUsers,
  getReferralUsers,
  deleteReferralUser,
  updateProfile,
  loginUser,
} = require("../controllers/UserControllers");

const { verifyUserToken } = require("../middleware/generateUserToken");

//---------------------------------------

router.post("/register", upload.array("profileImages", 5), registerUser);
router.get("/GetAllUser", getAllUsers);
router.post("/login", loginUser);

router.get("/referrals", verifyUserToken, getReferralUsers);
router.delete("/deleteRefferal", verifyUserToken, deleteReferralUser);
router.put(
  "/profile",
  verifyUserToken,
  upload.array("profileImages", 5),
  updateProfile,
);

//------------------------------------
// Testing

router.get("/testapi", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Test API is working",
  });
});


module.exports = router;
