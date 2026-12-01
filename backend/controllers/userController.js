
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const registerUser = async (req, res) => {
    try {
        console.log("Uploaded file:", req.file);
        console.log("Received form data:", req.body);
        const {
            fullName,
            email,
            password,
            confirmPassword,
            mobileNumber,
            age,
            dateOfBirth,
            gender,
            country,
            state,
            hobbies,
            address,
            termsAccepted
        } = req.body;

        if (
            !fullName || !email || !password ||
            !confirmPassword || !mobileNumber ||
            !age || !dateOfBirth || !gender ||
            !country || !state || !address
        ) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        // Check mobile number
        if (!/^\+?[0-9]{10,15}$/.test(mobileNumber)) {
            return res.status(400).json({
                message: "Please enter a valid mobile number"
            });
        }

        // Check age
        const numericAge = Number(age);

        if (!Number.isInteger(numericAge) ||
            numericAge < 1 || numericAge > 120) {
            return res.status(400).json({
                message: "Please enter a valid age"
            });
        }

        // Check date of birth
        const dob = new Date(dateOfBirth);

        if (Number.isNaN(dob.getTime()) || dob > new Date()) {
            return res.status(400).json({
                message: "Please enter a valid date of birth"
            });
        }

        if (termsAccepted !== true && termsAccepted !== "true") {
            return res.status(400).json({
                message: "Please accept Terms and Conditions"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email address is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        const profilePicture = req.file
            ? `/uploads/${req.file.filename}`
            : "";

// Save user
        const user = await User.create({
            fullName,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            mobileNumber,
            age: numericAge,
            dateOfBirth: dob,
            gender,
            country,
            state,
            hobbies: hobbies
                ? Array.isArray(hobbies)
                    ? hobbies
                    : [hobbies]
                : [],
            profilePicture,
            address,
            termsAccepted: true
        });

        // Send response without password
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                mobileNumber: user.mobileNumber,
                profilePicture: user.profilePicture,
                status: user.status
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email address is already registered"
            });
        }

        console.error("Registration Error:", error);

        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};


// Get all registered users

const getUsers = async (req, res) => {
    try {
        const { search, status } = req.query;

        let filter = {};

        // Search by name, email, or mobile number
        if (search) {
            filter.$or = [
                { fullName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { mobileNumber: { $regex: search, $options: "i" } }
            ];
        }

        // Filter by Active or Inactive status
        if (status) {
            if (!["Active", "Inactive"].includes(status)) {
                return res.status(400).json({
                    message: "Status must be Active or Inactive"
                });
            }

            filter.status = status;
        }

        const users = await User.find(filter)
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Users retrieved successfully",
            count: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve users",
            error: error.message
        });
    }
};

// Get a single user by ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User details fetched successfully",
            user
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid user ID"
        });
    }

};


const updateUser = async (req, res) => {
    try {
        const {
            fullName,
            mobileNumber,
            age,
            dateOfBirth,
            gender,
            country,
            state,
            hobbies,
            address
        } = req.body;

        const allowedUpdates = {
            fullName,
            mobileNumber,
            age,
            dateOfBirth,
            gender,
            country,
            state,
            hobbies,
            address
        };

        // Remove fields that were not provided
        Object.keys(allowedUpdates).forEach(key => {
            if (allowedUpdates[key] === undefined) {
                delete allowedUpdates[key];
            }
        });

        // Find and update user
        const user = await User.findByIdAndUpdate(
            req.params.id,
            allowedUpdates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        res.status(400).json({
            message: "User update failed",
            error: error.message
        });
    }
};


const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Delete operation failed",
            error: error.message
        });
    }
};

const updateUserStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Active", "Inactive"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Active or Inactive"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: `User ${status} successfully`,
            user
        });

    } catch (error) {
        res.status(400).json({
            message: "Status update failed",
            error: error.message
        });
    }
};

module.exports = { registerUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    updateUserStatus
};
