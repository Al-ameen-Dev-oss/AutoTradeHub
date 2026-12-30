
import { useCallback, useContext, useEffect, useRef, useState } from "react";

import { supabase } from "../../Services/supabase";
import { UserContext } from "../../Context/UserContext";

import {
  FaSearch,
  FaPaperPlane,
  FaComments,
  FaUser,
  FaEnvelope,
  FaCircle,
  FaCheck,
  FaCheckDouble,
} from "react-icons/fa";

import "../Styles/Messages.css";

function Messages() {
  const { currentUser } = useContext(UserContext);

  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");

  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Ref points directly to the scrollable message container.
  const messagesBodyRef = useRef(null);

  // =====================================
  // FETCH CONVERSATIONS
  // =====================================

  const fetchConversations = useCallback(async () => {
    const { data, error: conversationError } = await supabase
      .from("Conversations")
      .select("*")
      .order("updated_at", { ascending: false });

    if (conversationError) {
      console.error(conversationError);
      setError("Unable to load conversations.");
      return;
    }

    const conversationData = data || [];

    const customerIds = [
      ...new Set(conversationData.map((item) => item.user_id)),
    ];

    let customers = [];

    if (customerIds.length > 0) {
      const { data: customerData, error: customerError } = await supabase
        .from("Users")
        .select("id, username, email")
        .in("id", customerIds);

      if (customerError) {
        console.error(customerError);
        setError("Unable to load customer details.");
        return;
      }

      customers = customerData || [];
    }

    const combined = conversationData.map((item) => ({
      ...item,
      customer: customers.find(
        (customer) => String(customer.id) === String(item.user_id)
      ),
    }));

    setConversations(combined);

    setSelectedConversation((previous) => {
      if (!previous) return previous;

      return combined.find(
        (item) => String(item.id) === String(previous.id)
      ) || previous;
    });
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchConversations();
      setLoading(false);
    };

    load();
  }, [fetchConversations]);

  // =====================================
  // FETCH MESSAGES
  // =====================================

  const fetchMessages = useCallback(async (conversationId) => {
    if (!conversationId) return;

    setMessagesLoading(true);

    const { data, error: messagesError } = await supabase
      .from("ChatMessages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (messagesError) {
      console.error(messagesError);
      setError("Unable to load chat messages.");
      setMessagesLoading(false);
      return;
    }

    setMessages(data || []);
    setMessagesLoading(false);
  }, []);

  useEffect(() => {
    if (!selectedConversation?.id) {
      setMessages([]);
      return;
    }

    setMessages([]);
    fetchMessages(selectedConversation.id);
  }, [selectedConversation?.id, fetchMessages]);

  // =====================================
  // REALTIME UPDATES
  // =====================================

  useEffect(() => {
    const channel = supabase
      .channel("admin-conversations-live")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "Conversations",
        },
        () => {
          fetchConversations();
        }
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "ChatMessages",
        },
        (payload) => {
          fetchConversations();

          if (
            String(payload.new.conversation_id) ===
            String(selectedConversation?.id)
          ) {
            setMessages((previous) => {
              const exists = previous.some(
                (item) => String(item.id) === String(payload.new.id)
              );

              return exists ? previous : [...previous, payload.new];
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchConversations, selectedConversation?.id]);

  // =====================================
  // MARK CUSTOMER MESSAGES AS READ
  // =====================================

  useEffect(() => {
    if (!selectedConversation?.id || !currentUser?.id) return;

    const markAsRead = async () => {
      const unreadIds = messages
        .filter(
          (item) =>
            item.sender_role === "user" && !item.is_read
        )
        .map((item) => item.id);

      if (unreadIds.length === 0) return;

      const { error: readError } = await supabase
        .from("ChatMessages")
        .update({ is_read: true })
        .in("id", unreadIds);

      if (readError) {
        console.error("Read status error:", readError);
        return;
      }

      setMessages((previous) =>
        previous.map((item) =>
          unreadIds.includes(item.id)
            ? { ...item, is_read: true }
            : item
        )
      );
    };

    markAsRead();
  }, [messages, selectedConversation?.id, currentUser?.id]);

  // =====================================
  // AUTO SCROLL - CHAT ONLY
  // =====================================

  useEffect(() => {
    const chatBody = messagesBodyRef.current;

    if (!chatBody) return;

    chatBody.scrollTo({
      top: chatBody.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  // =====================================
  // SEND ADMIN REPLY
  // =====================================

  const sendReply = async (e) => {
    e.preventDefault();

    const cleanReply = reply.trim();

    if (
      !cleanReply ||
      !selectedConversation ||
      !currentUser?.id ||
      sending
    ) return;

    if (selectedConversation.status !== "open") {
      setError("This conversation is closed.");
      return;
    }

    setSending(true);
    setError("");

    const { data, error: sendError } = await supabase
      .from("ChatMessages")
      .insert([
        {
          conversation_id: selectedConversation.id,
          sender_id: currentUser.id,
          sender_role: "admin",
          message: cleanReply,
        },
      ])
      .select()
      .single();

    if (sendError) {
      console.error(sendError);
      setError(sendError.message || "Unable to send your reply.");
      setSending(false);
      return;
    }

    setMessages((previous) => {
      const exists = previous.some(
        (item) => String(item.id) === String(data.id)
      );

      return exists ? previous : [...previous, data];
    });

    await supabase
      .from("Conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", selectedConversation.id);

    setReply("");
    setSending(false);

    fetchConversations();
  };

  // =====================================
  // SEARCH
  // =====================================

  const filteredConversations = conversations.filter((item) => {
    const customerName = item.customer?.username || "";
    const customerEmail = item.customer?.email || "";

    return (
      customerName.toLowerCase().includes(search.toLowerCase()) ||
      customerEmail.toLowerCase().includes(search.toLowerCase()) ||
      item.subject?.toLowerCase().includes(search.toLowerCase())
    );
  });

  // =====================================
  // FORMAT DATE
  // =====================================

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="messages-page">

      <div className="messages-header">
        <div>
          <h1>Live Messages</h1>
          <p>Manage customer support conversations.</p>
        </div>

        <div className="messages-total">
          <FaComments />
          <span>{conversations.length} Conversations</span>
        </div>
      </div>

      {error && (
        <div className="messages-error">
          {error}
        </div>
      )}

      <div className="messages-chat-layout">

        {/* CONVERSATIONS */}

        <aside className="messages-sidebar">

          <div className="messages-sidebar-heading">
            <h2>Conversations</h2>
            <span>{filteredConversations.length}</span>
          </div>

          <div className="messages-search">
            <FaSearch />

            <input
              type="search"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="messages-conversation-list">

            {loading ? (
              <div className="messages-empty">
                Loading conversations...
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="messages-empty">
                <FaComments />
                <p>No conversations found.</p>
              </div>
            ) : (
              filteredConversations.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`conversation-item ${
                    String(selectedConversation?.id) === String(item.id)
                      ? "active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedConversation(item);
                    setError("");
                  }}
                >
                  <div className="conversation-avatar">
                    <FaUser />
                  </div>

                  <div className="conversation-info">
                    <div className="conversation-top">
                      <strong>
                        {item.customer?.username || "Customer"}
                      </strong>

                      <small>{formatTime(item.updated_at)}</small>
                    </div>

                    <p>{item.subject || "Customer Support"}</p>

                    <span className={`conversation-status ${item.status}`}>
                      <FaCircle />
                      {item.status}
                    </span>
                  </div>
                </button>
              ))
            )}

          </div>
        </aside>

        {/* CHAT PANEL */}

        <section className="messages-chat-panel">

          {!selectedConversation ? (
            <div className="messages-welcome">
              <FaComments />

              <h2>Select a Conversation</h2>

              <p>
                Choose a customer conversation to view messages
                and send a reply.
              </p>
            </div>
          ) : (
            <>
              {/* FIXED CHAT HEADER */}

              <div className="messages-chat-header">

                <div className="chat-customer-avatar">
                  <FaUser />
                </div>

                <div className="chat-customer-info">
                  <h3>
                    {selectedConversation.customer?.username || "Customer"}
                  </h3>

                  <p>
                    <FaEnvelope />
                    {" "}
                    {selectedConversation.customer?.email || "No email available"}
                  </p>
                </div>

                <span className={`chat-header-status ${selectedConversation.status}`}>
                  {selectedConversation.status}
                </span>
              </div>

              <div className="messages-chat-subject">
                Subject: {selectedConversation.subject}
              </div>

              {/* ONLY THIS SECTION SCROLLS */}

              <div
                className="messages-chat-body"
                ref={messagesBodyRef}
              >

                {messagesLoading ? (
                  <div className="messages-empty">
                    Loading messages...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="messages-empty">
                    No messages in this conversation.
                  </div>
                ) : (
                  messages.map((item) => (
                    <div
                      key={item.id}
                      className={`admin-chat-message ${
                        item.sender_role === "admin"
                          ? "admin-sent"
                          : "customer-sent"
                      }`}
                    >
                      <div className="admin-chat-bubble">

                        <span className="admin-chat-sender">
                          {item.sender_role === "admin"
                            ? "You"
                            : selectedConversation.customer?.username || "Customer"}
                        </span>

                        <p>{item.message}</p>

                        <div className="admin-chat-meta">
                          <small>{formatTime(item.created_at)}</small>

                          {item.sender_role === "admin" && (
                            item.is_read
                              ? <FaCheckDouble />
                              : <FaCheck />
                          )}
                        </div>

                      </div>
                    </div>
                  ))
                )}

              </div>

              {/* FIXED REPLY AREA */}

              <form
                className="messages-reply-form"
                onSubmit={sendReply}
              >
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder={
                    selectedConversation.status === "closed"
                      ? "This conversation is closed."
                      : "Write your reply..."
                  }
                  rows={1}
                  disabled={
                    sending || selectedConversation.status === "closed"
                  }
                />

                <button
                  type="submit"
                  disabled={
                    sending ||
                    !reply.trim() ||
                    selectedConversation.status === "closed"
                  }
                >
                  <FaPaperPlane />
                  <span>{sending ? "Sending..." : "Send Reply"}</span>
                </button>
              </form>
            </>
          )}

        </section>
      </div>
    </div>
  );
}

export default Messages;
