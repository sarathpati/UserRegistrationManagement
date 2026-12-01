
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getUserById,
    updateUser
} from "../services/userService.js";
import "./EditUser.css";

function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        mobileNumber: "",
        age: "",
        dateOfBirth: "",
        gender: "",
        country: "",
        state: "",
        hobbies: [],
        address: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getUserById(id);
                const user = response.data.user || response.data;

                setFormData({
                    fullName: user.fullName || "",
                    mobileNumber: user.mobileNumber || "",
                    age: user.age ?? "",
                    dateOfBirth: user.dateOfBirth
                        ? user.dateOfBirth.substring(0, 10)
                        : "",
                    gender: user.gender || "",
                    country: user.country || "",
                    state: user.state || "",
                    hobbies: user.hobbies || [],
                    address: user.address || ""
                });
            } catch (err) {
                setError("Unable to load user details.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (Number(formData.age) < 1 || Number(formData.age) > 120) {
            setError("Age must be between 1 and 120.");
            return;
        }

        try {
            setSaving(true);

            await updateUser(id, {
                ...formData,
                age: Number(formData.age)
            });

            setMessage("User updated successfully!");

            setTimeout(() => navigate("/users"), 1000);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update user."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="edit-message">Loading user details...</p>;
    }

    if (error && !formData.fullName) {
        return (
            <div className="edit-message">
                <p className="edit-error">{error}</p>
                <button onClick={() => navigate("/users")}>
                    Back to Users
                </button>
            </div>
        );
    }

    return (
        <div className="edit-page">
            <div className="edit-card">

                <div className="edit-header">
                    <h1>Edit User</h1>
                    <p>Update the registered user's information</p>
                </div>

                {message && <div className="edit-success">{message}</div>}
                {error && <div className="edit-error">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <h3 className="edit-section-title">
                        Personal Information
                    </h3>

                    <div className="edit-grid">

                        <div className="edit-group">
                            <label>Full Name *</label>
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="edit-group">
                            <label>Mobile Number *</label>
                            <input
                                type="tel"
                                name="mobileNumber"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="edit-group">
                            <label>Age *</label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                min="1"
                                max="120"
                                required
                            />
                        </div>

                        <div className="edit-group">
                            <label>Date of Birth *</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="edit-group">
                            <label>Gender *</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="edit-group">
                            <label>Country *</label>
                            <input
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="edit-group">
                            <label>State *</label>
                            <input
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <h3 className="edit-section-title">
                        Additional Information
                    </h3>

                    <div className="edit-group">
                        <label>Hobbies / Interests</label>

                        <div className="edit-options">
                            {["Reading", "Sports", "Music", "Traveling"].map(
                                (hobby) => (
                                    <label key={hobby}>
                                        <input
                                            type="checkbox"
                                            value={hobby}
                                            checked={formData.hobbies.includes(hobby)}
                                            onChange={handleHobbyChange}
                                        />
                                        {hobby}
                                    </label>
                                )
                            )}
                        </div>
                    </div>

                    <div className="edit-group">
                        <label>Address *</label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="4"
                            required
                        />
                    </div>

                    <div className="edit-buttons">
                        <button
                            type="submit"
                            className="edit-save-button"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Update User"}
                        </button>

                        <button
                            type="button"
                            className="edit-cancel-button"
                            onClick={() => navigate("/users")}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditUser;
