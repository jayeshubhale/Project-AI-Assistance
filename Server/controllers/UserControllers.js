const User = require("../models/UserModel");
const { generateUserToken } = require("../middleware/generateUserToken");
const generateReferralCode = require("../constants/generateRandomMyReferalCode");

// ===============================

const generateUniqueReferralCode = async () => {
  let code;
  let exists = true;

  while (exists) {
    code = generateReferralCode();
    exists = await User.findOne({ referralCode: code });
  }
  return code;
};

// ===============================

exports.registerUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      mobileNumber,
      email,
      password,
      dob,
      gender,
      technologies,
      referralCode,
    } = req.body;
    console.log(" req.body", req.body);
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        error_code: 400,
        message: "Email already exists",
      });
    }

    const mobileExists = await User.findOne({ mobileNumber });
    if (mobileExists) {
      return res.status(400).json({
        error_code: 400,
        message: "Mobile number already exists",
      });
    }

    let refUser = null;
    let points = 0;

    if (referralCode) {
      refUser = await User.findOne({ referralCode });

      if (refUser) {
        points += 10;
        refUser.points += 20;
        await refUser.save();
      }
    }

    const newReferralCode = await generateUniqueReferralCode();

    const newUser = new User({
      firstName,
      lastName,
      mobileNumber,
      email,
      password,
      dob,
      gender,
      technologies,
      referralCode: newReferralCode,
      referredBy: refUser ? refUser._id : null,
      points,
      profileImages: req.files?.map((file) => file.path) || [],
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      error_code: 500,
      message: error.message,
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false }).select("-password");
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      error_code: 500,
      message: error.message,
    });
  }
};

exports.getReferralUsers = async (req, res) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 10 } = req.query;

    const query = { referredBy: userId, isDeleted: false };

    const referralUsers = await User.find(query)
      .select("-password")
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const totalCount = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      page: parseInt(page),
      totalPages: Math.ceil(totalCount / limit),
      totalCount,
      data: referralUsers,
    });
  } catch (error) {
    res.status(500).json({ error_code: 500, message: error.message });
  }
};

exports.deleteReferralUser = async (req, res) => {
  try {
    const userId = req.userId;
    const { referralUserId } = req.body;
    if (!referralUserId) {
      return res.status(404).json({
        error_code: 404,
        message: "referralUserId is required",
      });
    }

    const referralUser = await User.findOne({
      _id: referralUserId,
      referredBy: userId,
    });

    if (!referralUser) {
      return res.status(404).json({
        error_code: 404,
        message: "Referral user not found or you do not have permission",
      });
    }

    referralUser.isDeleted = true;
    await referralUser.save();

    res.status(200).json({
      success: true,
      message: "Referral user deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error_code: 500, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const updateData = req.body;
    console.log("updateData-", updateData);
    if (updateData.email) {
      const emailExists = await User.findOne({
        email: updateData.email,
        _id: { $ne: userId },
      });
      if (emailExists) {
        return res
          .status(400)
          .json({ error_code: 400, message: "Email already in use" });
      }
    }
    if (updateData.mobileNumber) {
      const mobileExists = await User.findOne({
        mobileNumber: updateData.mobileNumber,
        _id: { $ne: userId },
      });
      if (mobileExists) {
        return res
          .status(400)
          .json({ error_code: 400, message: "Mobile number already in use" });
      }
    }

    if (req.files && req.files.length) {
      updateData.profileImages = req.files.map((file) => file.path);
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ error_code: 500, message: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        error_code: 401,
        message: "Invalid email or password",
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        error_code: 401,
        message: "Invalid email or password",
      });
    }

    const token = generateUserToken(user._id, user.email, user.adminType);

    const userData = user.toObject();
    delete userData.password;

    res.status(200).json({
      success: true,
      message: "Login successful (plain password)",
      data: userData,
      token,
    });
  } catch (error) {
    res.status(500).json({
      error_code: 500,
      message: error.message,
    });
  }
};
