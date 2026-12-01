
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Users from "./pages/Users";
import EditUser from "./pages/EditUser";
import ViewUser from "./pages/ViewUser.jsx";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Register User</Link>
                {" | "}
                <Link to="/users">View Users</Link>
            </nav>

            <hr />

            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/users" element={<Users />} />
                <Route path="/edit-user/:id" element={<EditUser />} />
                <Route path="/view-user/:id" element={<ViewUser />} />

                <Route path="*" element={<Navigate to="/" />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
