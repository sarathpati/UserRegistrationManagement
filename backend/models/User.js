
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,
            select: false
        },

        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"]
        },

        age: {
            type: Number,
            required: [true, "Age is required"],
            min: 1,
            max: 120
        },

        dateOfBirth: {
            type: Date,
            required: [true, "Date of birth is required"]
        },

        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
            required: true
        },

        country: {
            type: String,
            required: true
        },

        state: {
            type: String,
            required: true
        },

        hobbies: {
            type: [String],
            default: []
        },

        profilePicture: {
            type: String,
            default: ""
        },

        address: {
            type: String,
            required: true
        },

        termsAccepted: {
            type: Boolean,
            required: true,
            validate: {
                validator: value => value === true,
                message: "Terms and conditions must be accepted"
            }
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active"
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
