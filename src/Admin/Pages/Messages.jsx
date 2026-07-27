import { useEffect, useState } from "react";

import { supabase } from "../../Services/supabase";

import {
  FaSearch,
  FaTrash,
  FaEnvelope,
} from "react-icons/fa";

import PopUp from "../../Layout/PopUp";

import "../Styles/Messages.css";

function Messages() {

  const [messages, setMessages] = useState([]);

  const [search, setSearch] = useState("");

  const [showDelete, setShowDelete] = useState(false);

  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {

    fetchMessages();

  }, []);

  const fetchMessages = async () => {

    const { data, error } = await supabase
      .from("Messages")
      .select("*")
      .order("id", { ascending: false });

    if (!error) {

      setMessages(data);

    }

  };

  const deleteMessage = async () => {

    const { error } = await supabase
      .from("Messages")
      .delete()
      .eq("id", selectedMessage.id);

    if (!error) {

      fetchMessages();

      setShowDelete(false);

    }

  };

  const filteredMessages = messages.filter((message) =>

    message.name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||

    message.email
      ?.toLowerCase()
      .includes(search.toLowerCase())

  );

    return (

    <div className="messages-page">

      <div className="messages-header">

        <h1>Messages</h1>

      </div>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="messages-table">

        <table>

          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Subject</th>

              <th>Message</th>

              <th>Date</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredMessages.map((message) => (

              <tr key={message.id}>

                <td>{message.name}</td>

                <td>{message.email}</td>

                <td>{message.subject}</td>

                <td className="message-text">

                  {message.message}

                </td>

                <td>

                  {new Date(
                    message.created_at
                  ).toLocaleDateString()}

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() => {

                      setSelectedMessage(message);

                      setShowDelete(true);

                    }}
                  >

                    <FaTrash />

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
            <PopUp
        open={showDelete}
        title="Delete Message"
        message="Are you sure you want to delete this message?"
        confirmText="Delete"
        cancelText="Cancel"
        onClose={() => setShowDelete(false)}
        onConfirm={deleteMessage}
      />

    </div>

  );

}

export default Messages;