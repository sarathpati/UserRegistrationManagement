
import { useState } from "react";
import { registerUser } from "../services/userService.js";
import "./Register.css";

function Register() {
    const initialFormData = {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        mobileNumber: "",
        age: "",
        dateOfBirth: "",
        gender: "",
        country: "",
        state: "",
        hobbies: [],
        profilePicture: null,
        address: "",
        termsAccepted: false
    };

    const [formData, setFormData] = useState(initialFormData);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleHobbyChange = (e) => {
        const { value, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            hobbies: checked
                ? [...previous.hobbies, value]
                : previous.hobbies.filter((hobby) => hobby !== value)
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file && !["image/jpeg", "image/png"].includes(file.type)) {
            setError("Please select a JPG or PNG image.");
            e.target.value = "";
            return;
        }

        if (file && file.size > 2 * 1024 * 1024) {
            setError("Image size must be less than 2 MB.");
            e.target.value = "";
            return;
        }

        setError("");
        setFormData((previous) => ({
            ...previous,
            profilePicture: file || null
        }));
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setMessage("");
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!formData.termsAccepted) {
            setError("Please accept the Terms and Conditions.");
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();

            Object.keys(formData).forEach((key) => {
                if (key === "profilePicture") {
                    if (formData.profilePicture) {
                        data.append("profilePicture", formData.profilePicture);
                    }
                } else if (key === "hobbies") {
                    formData.hobbies.forEach((hobby) => {
                        data.append("hobbies", hobby);
                    });
                } else {
                    data.append(key, formData[key]);
                }
            });

            await registerUser(data);

            setMessage("User registered successfully!");
            setFormData(initialFormData);

            const fileInput = document.getElementById("profilePicture");
            if (fileInput) fileInput.value = "";
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <div className="register-header">
                    <h1>User Registration</h1>
                    <p>Create a new user account</p>
                </div>

                {message && <div className="success-message">{message}</div>}
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <h3 className="section-title">Personal Information</h3>

                    <div className="form-grid">
                        <div className="form-group">
                            <label>Full Name *</label>
                            <input
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address *</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password *</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength="8"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirm Password *</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Mobile Number *</label>
                            <input
                                type="tel"
                                name="mobileNumber"
                                placeholder="Enter mobile number"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Age *</label>
                            <input
                                type="number"
                                name="age"
                                placeholder="Enter your age"
                                value={formData.age}
                                onChange={handleChange}
                                min="1"
                                max="120"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Date of Birth *</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Gender *</label>
                            <div className="option-group">
                                {["Male", "Female", "Other"].map((gender) => (
                                    <label className="option-label" key={gender}>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value={gender}
                                            checked={formData.gender === gender}
                                            onChange={handleChange}
                                            required
                                        />
                                        {gender}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Country *</label>
                            <select
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Country</option>
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                                <option value="Canada">Canada</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>State *</label>
                            <input
                                name="state"
                                placeholder="Enter your state"
                                value={formData.state}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <h3 className="section-title">Additional Information</h3>

                    <div className="form-group full-width">
                        <label>Hobbies / Interests</label>
                        <div className="option-group">
                            {["Reading", "Sports", "Music", "Traveling"].map((hobby) => (
                                <label className="option-label" key={hobby}>
                                    <input
                                        type="checkbox"
                                        value={hobby}
                                        checked={formData.hobbies.includes(hobby)}
                                        onChange={handleHobbyChange}
                                    />
                                    {hobby}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Profile Picture</label>
                        <input
                            id="profilePicture"
                            type="file"
                            name="profilePicture"
                            accept="image/png, image/jpeg"
                            onChange={handleImageChange}
                        />
                        <small>JPG or PNG only. Maximum size: 2 MB.</small>
                    </div>

                    <div className="form-group full-width">
                        <label>Address *</label>
                        <textarea
                            name="address"
                            placeholder="Enter your complete address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="4"
                            required
                        />
                    </div>

                    <div className="terms-section">
                        <label className="option-label">
                            <input
                                type="checkbox"
                                name="termsAccepted"
                                checked={formData.termsAccepted}
                                onChange={handleChange}
                            />
                            I accept the Terms and Conditions *
                        </label>
                    </div>

                    <div className="button-group">
                        <button
                            type="submit"
                            className="register-button"
                            disabled={loading}
                        >
                            {loading ? "Registering..." : "Register User"}
                        </button>

                        <button
                            type="button"
                            className="reset-button"
                            onClick={handleReset}
                        >
                            Reset Form
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default Register;
