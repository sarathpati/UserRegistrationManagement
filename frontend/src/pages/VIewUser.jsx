
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../services/userService";
import "./ViewUser.css";

function ViewUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getUserById(id);
                setUser(response.data.user);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load user details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) {
        return <p className="view-message">Loading user details...</p>;
    }

    if (error) {
        return <p className="view-error">{error}</p>;
    }

    if (!user) {
        return <p className="view-message">User not found.</p>;
    }

    const profileImage = user.profilePicture
        ? `http://localhost:5000${user.profilePicture}`
        : null;

    const details = [
        ["Full Name", user.fullName],
        ["Email Address", user.email],
        ["Mobile Number", user.mobileNumber],
        ["Age", user.age],
        ["Date of Birth", user.dateOfBirth?.substring(0, 10)],
        ["Gender", user.gender],
        ["Country", user.country],
        ["State", user.state],
        ["Hobbies", user.hobbies?.join(", ") || "Not specified"],
        ["Address", user.address],
        ["Terms Accepted", user.termsAccepted ? "Yes" : "No"],
        [
            "Registered Date",
            user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "Not available"
        ]
    ];

    return (
        <div className="view-user-page">
            <div className="view-user-card">

                <div className="view-user-header">
                    <h1>User Profile</h1>
                    <p>Complete information about the registered user</p>
                </div>

                <div className="profile-summary">
                    {profileImage ? (
                        <img
                            className="profile-image"
                            src={profileImage}
                            alt={`${user.fullName}'s profile`}
                        />
                    ) : (
                        <div className="profile-placeholder">
                            {user.fullName?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                    )}

                    <div className="profile-heading">
                        <h2>{user.fullName}</h2>
                        <p>{user.email}</p>
                        <span className={`profile-status ${
                            user.status === "Active" ? "active" : "inactive"
                        }`}>
                            {user.status || "Unknown"}
                        </span>
                    </div>
                </div>

                <h3 className="details-heading">Personal Information</h3>

                <div className="user-details-grid">
                    {details.map(([label, value]) => (
                        <div className="detail-item" key={label}>
                            <span className="detail-label">{label}</span>
                            <span className="detail-value">
                                {value || "Not available"}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="view-user-actions">
                    <button
                        className="view-edit-button"
                        onClick={() => navigate(`/edit-user/${id}`)}
                    >
                        Edit User
                    </button>

                    <button
                        className="view-back-button"
                        onClick={() => navigate("/users")}
                    >
                        Back to Users
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ViewUser;
