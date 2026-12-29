
import { useEffect, useState } from "react";
import { supabase } from "../../Services/supabase";

import {
  FaEdit,
  FaSearch,
} from "react-icons/fa";

import "../Styles/Users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    role: "user",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  // FETCH USERS
  const fetchUsers = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .order("id");

    if (error) {
      console.error("Error fetching users:", error);
      alert("Unable to load users. Please try again.");
      setLoading(false);
      return;
    }

    setUsers(data || []);
    setLoading(false);
  };

  // OPEN EDIT POPUP
  const handleEdit = (user) => {
    setSelectedUser(user);

    setUserForm({
      username: user.username || "",
      email: user.email || "",
      role: user.role || "user",
    });

    setShowEdit(true);
  };

  // CLOSE EDIT POPUP
  const closeEdit = () => {
    if (saving) return;

    setShowEdit(false);
    setSelectedUser(null);

    setUserForm({
      username: "",
      email: "",
      role: "user",
    });
  };

  // UPDATE USER
  const updateUser = async (e) => {
    e.preventDefault();

    if (!selectedUser) return;

    const username = userForm.username.trim();
    const email = userForm.email.trim();

    if (!username || !email) {
      alert("Please enter both username and email.");
      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("Users")
      .update({
        username,
        email,
        role: userForm.role,
      })
      .eq("id", selectedUser.id);

    if (error) {
      console.error("Error updating user:", error);
      alert(error.message);
      setSaving(false);
      return;
    }

    await fetchUsers();

    setSaving(false);
    closeEdit();
  };

  // SEARCH FILTER
  const filteredUsers = users.filter((user) => {
    const username = (user.username || "").toLowerCase();
    const email = (user.email || "").toLowerCase();
    const searchValue = search.toLowerCase().trim();

    return (
      username.includes(searchValue) ||
      email.includes(searchValue)
    );
  });

  return (
    <div className="users-page">

      <div className="users-header">
        <h1>Users Management</h1>
        <p>Manage and monitor registered users.</p>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* USERS TABLE */}
      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  Loading users...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  {search
                    ? "No users match your search."
                    : "No users found."}
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>

                  <td>{user.username || "N/A"}</td>

                  <td>{user.email || "N/A"}</td>

                  <td>
                    <span className={`role ${user.role || "user"}`}>
                      {user.role || "user"}
                    </span>
                  </td>

                  <td>
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => handleEdit(user)}
                      title="Edit user"
                    >
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* EDIT USER POPUP */}
      {showEdit && (
        <div
          className="popup"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEdit();
          }}
        >
          <form className="popup-box" onSubmit={updateUser}>
            <h2>Edit User</h2>

            <input
              type="text"
              placeholder="Username"
              value={userForm.username}
              onChange={(e) =>
                setUserForm({
                  ...userForm,
                  username: e.target.value,
                })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={userForm.email}
              onChange={(e) =>
                setUserForm({
                  ...userForm,
                  email: e.target.value,
                })
              }
              required
            />

            <select
              value={userForm.role}
              onChange={(e) =>
                setUserForm({
                  ...userForm,
                  role: e.target.value,
                })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <div className="popup-buttons">
              <button
                type="button"
                onClick={closeEdit}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

export default Users;
