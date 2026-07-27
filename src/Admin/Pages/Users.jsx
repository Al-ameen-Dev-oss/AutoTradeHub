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

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    role: "",
  });

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .order("id");

    if (error) {

      console.log(error);

      return;

    }

    setUsers(data);

  };

  const updateUser = async () => {

    const { error } = await supabase
      .from("Users")
      .update({
        username: userForm.username,
        email: userForm.email,
        role: userForm.role,
      })
      .eq("id", selectedUser.id);

    if (error) {

      alert(error.message);

      return;

    }

    await fetchUsers();

    setShowEdit(false);

    setSelectedUser(null);

  };

  const filteredUsers = users.filter((user) =>

    user.username
      .toLowerCase()
      .includes(search.toLowerCase()) ||

    user.email
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  return (

    <div className="users-page">

      <div className="users-header">

        <h1>Users Management</h1>

      </div>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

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

            {filteredUsers.map((user) => (

              <tr key={user.id}>

                <td>{user.id}</td>

                <td>{user.username}</td>

                <td>{user.email}</td>

                <td>

                  <span className={`role ${user.role}`}>
                    {user.role}
                  </span>

                </td>

                <td>

                  {new Date(
                    user.created_at
                  ).toLocaleDateString()}

                </td>

                <td>

                                      <button
                    className="edit-btn"
                    onClick={() => {

                      setSelectedUser(user);

                      setUserForm({
                        username: user.username,
                        email: user.email,
                        role: user.role,
                      });

                      setShowEdit(true);

                    }}
                  >
                    <FaEdit />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* EDIT USER */}

      {showEdit && (

        <div className="popup">

          <div className="popup-box">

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

              <option value="user">
                User
              </option>

              <option value="admin">
                Admin
              </option>

            </select>

            <div className="popup-buttons">

              <button
                onClick={() => {

                  setShowEdit(false);

                  setSelectedUser(null);

                }}
              >
                Cancel
              </button>

              <button
                onClick={updateUser}
              >
                Save Changes
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default Users;