
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getUsers,
    deleteUser,
    updateUserStatus
} from "../services/userService.js";
import "./Users.css";

function Users() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);

            try {
                const response = await getUsers(search, status);
                setUsers(response.data.users || response.data);
                setError("");
            } catch (err) {
                setError("Unable to load users.");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [search, status]);

    const handleReset = () => {
        setSearch("");
        setStatus("");
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await deleteUser(id);
            setUsers((previousUsers) =>
                previousUsers.filter((user) => user._id !== id)
            );
            alert("User deleted successfully!");
        } catch (err) {
            alert("Unable to delete user.");
        }
    };

    const handleStatusChange = async (id, currentStatus) => {
        const newStatus =
            currentStatus === "Active" ? "Inactive" : "Active";

        try {
            await updateUserStatus(id, newStatus);

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user._id === id
                        ? { ...user, status: newStatus }
                        : user
                )
            );

            alert(`User ${newStatus} successfully!`);
        } catch (err) {
            alert("Unable to update user status.");
        }
    };

    return (
        <div className="users-container">
            <div className="users-header">
                <div>
                    <h2>User Management</h2>
                    <p>Manage all registered users in one place.</p>
                </div>

                <Link to="/" className="add-user-btn">
                    + Add New User
                </Link>
            </div>

            <div className="users-filters">
                <input
                    type="text"
                    placeholder="Search name, email or mobile..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Users</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <button className="reset-btn" onClick={handleReset}>
                    Reset Filters
                </button>
            </div>

            <div className="users-count">
                {loading ? "Loading total users..." : `Users Found: ${users.length}`}            </div>

            {loading ? (
                <p className="loading-message">Loading users...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : users.length === 0 ? (
                <p className="empty-message">No users found.</p>
            ) : (
                <div className="table-wrapper">
                    <table className="users-table">
                        <thead>
                        <tr>
                            <th>Profile</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Country</th>
                            <th>Registration Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>
                                    {user.profilePicture ? (
                                        <img
                                            src={`http://localhost:5000${user.profilePicture}`}
                                            alt={user.fullName}
                                            className="user-avatar"
                                        />
                                    ) : (
                                        <span className="no-image">
                                                No Image
                                            </span>
                                    )}
                                </td>

                                <td>{user.fullName}</td>
                                <td>{user.email}</td>
                                <td>{user.mobileNumber}</td>
                                <td>{user.age}</td>
                                <td>{user.gender}</td>
                                <td>{user.country}</td>
                                <td>
                                    {user.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString("en-IN")
                                        : "N/A"}
                                </td>
                                <td>
                                        <span
                                            className={`status-badge ${
                                                user.status === "Active"
                                                    ? "active"
                                                    : "inactive"
                                            }`}
                                        >
                                            {user.status}
                                        </span>
                                </td>

                                <td>
                                    <div className="action-buttons">
                                        <Link
                                            to={`/view-user/${user._id}`}
                                            className="action-btn view-btn"
                                        >
                                            View
                                        </Link>

                                        <Link
                                            to={`/edit-user/${user._id}`}
                                            className="action-btn edit-btn"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="action-btn status-btn"
                                            onClick={() =>
                                                handleStatusChange(
                                                    user._id,
                                                    user.status
                                                )
                                            }
                                        >
                                            {user.status === "Active"
                                                ? "Deactivate"
                                                : "Activate"}
                                        </button>

                                        <button
                                            className="action-btn delete-btn"
                                            onClick={() =>
                                                handleDelete(user._id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Users;
