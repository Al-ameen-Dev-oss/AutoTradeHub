
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { UserContext } from "../Context/UserContext";
import { supabase } from "../Services/supabase";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaPaperPlane,
  FaHeadset,
  FaComments,
} from "react-icons/fa";

import "../Styles/Contact.css";

const Contact = () => {
  const { currentUser } = useContext(UserContext);

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // =====================================
  // LOAD CUSTOMER'S OPEN CONVERSATION
  // =====================================

  useEffect(() => {
    let active = true;

    const loadConversation = async () => {
      if (!currentUser?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      const { data: existingConversation, error: conversationError } =
        await supabase
          .from("Conversations")
          .select("*")
          .eq("user_id", currentUser.id)
          .eq("status", "open")
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

      if (!active) return;

      if (conversationError) {
        console.error(conversationError);
        setError("Unable to load your conversation. Please try again.");
        setLoading(false);
        return;
      }

      if (existingConversation) {
        setConversation(existingConversation);

        const { data: chatMessages, error: messagesError } =
          await supabase
            .from("ChatMessages")
            .select("*")
            .eq("conversation_id", existingConversation.id)
            .order("created_at", { ascending: true });

        if (!active) return;

        if (messagesError) {
          console.error(messagesError);
          setError("Unable to load your messages.");
        } else {
          setMessages(chatMessages || []);
        }
      }

      setLoading(false);
    };

    loadConversation();

    return () => {
      active = false;
    };
  }, [currentUser?.id]);

  // =====================================
  // REALTIME MESSAGES
  // =====================================

  useEffect(() => {
    if (!conversation?.id) return;

    const channel = supabase
      .channel(`customer-chat-${conversation.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "ChatMessages",
          filter: `conversation_id=eq.${conversation.id}`,
        },
        (payload) => {
          setMessages((previousMessages) => {
            const alreadyExists = previousMessages.some(
              (item) => item.id === payload.new.id
            );

            if (alreadyExists) return previousMessages;

            return [...previousMessages, payload.new];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversation?.id]);

  // =====================================
  // SCROLL TO LATEST MESSAGE
  // =====================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  // =====================================
  // SEND MESSAGE
  // =====================================

  const handleSendMessage = async (e) => {
    e.preventDefault();

    const cleanMessage = message.trim();

    if (!cleanMessage || !currentUser?.id || sending) return;

    setSending(true);
    setError("");

    try {
      let activeConversation = conversation;

      // Create a conversation when the customer starts a new chat.
      if (!activeConversation) {
        const { data: newConversation, error: createError } =
          await supabase
            .from("Conversations")
            .insert([
              {
                user_id: currentUser.id,
                subject: subject.trim() || "Customer Support",
              },
            ])
            .select()
            .single();

        if (createError) throw createError;

        activeConversation = newConversation;
        setConversation(newConversation);
      }

      const { data: newMessage, error: sendError } = await supabase
        .from("ChatMessages")
        .insert([
          {
            conversation_id: activeConversation.id,
            sender_id: currentUser.id,
            sender_role: "user",
            message: cleanMessage,
          },
        ])
        .select()
        .single();

      if (sendError) throw sendError;

      setMessages((previousMessages) => {
        const alreadyExists = previousMessages.some(
          (item) => item.id === newMessage.id
        );

        return alreadyExists
          ? previousMessages
          : [...previousMessages, newMessage];
      });

      setMessage("");
      setSubject("");
    } catch (err) {
      console.error("Chat message error:", err);
      setError(err.message || "Unable to send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const customerName =
    currentUser?.username || currentUser?.name || "Customer";

  // =====================================
  // PAGE
  // =====================================

  return (
    <section className="contact-page">
      <div className="contact-wrapper">

        <div className="contact-heading">
          <span className="contact-tag">CONTACT AUTOTRADEHUB</span>

          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>

          <p>
            Have questions about a vehicle, pricing, or booking?
            Our support team is ready to help you.
          </p>
        </div>

        <div className="contact-container">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">
            <div className="contact-info-content">

              <span className="contact-small-title">
                GET IN TOUCH
              </span>

              <h2>We're Here to Help You.</h2>

              <p className="contact-description">
                Whether you're looking for your dream car or need
                assistance with a booking, our team is ready to help.
                Start a conversation with us.
              </p>

              <div className="contact-details">

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <h3>Email Address</h3>
                    <p>autotradehub@gmail.com</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <h3>Phone Number</h3>
                    <p>+234 901 158 7408</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h3>Our Location</h3>
                    <p>Lagos, Nigeria</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="contact-info-bottom">
              <h3>Let's make your journey easier.</h3>
              <p>Smart mobility starts with the right conversation.</p>
            </div>
          </div>

          {/* CUSTOMER CHAT */}

          <div className="contact-form customer-chat">

            <div className="contact-form-heading chat-heading">
              <span>LIVE CUSTOMER SUPPORT</span>

              <h2>
                <FaHeadset /> Chat With Our Team
              </h2>

              <p>
                Welcome, {customerName}. Send us a message and
                our support team will get back to you.
              </p>
            </div>

            {!currentUser?.id ? (
              <div className="chat-login-required">
                <FaComments />

                <h3>Login Required</h3>

                <p>
                  Please log in to your AutoTradeHub account
                  before starting a support conversation.
                </p>

                <Link to="/login" className="contact-submit">
                  Login to Continue <FaArrowRight />
                </Link>
              </div>
            ) : loading ? (
              <div className="chat-loading">
                <span className="chat-spinner"></span>
                <p>Loading your conversation...</p>
              </div>
            ) : (
              <>
                <div className="chat-status">
                  <span className="chat-status-dot"></span>

                  <span>
                    {conversation
                      ? "Your support conversation"
                      : "Ready to assist you"}
                  </span>
                </div>

                <div className="chat-messages">

                  {!conversation && (
                    <div className="chat-empty">
                      <div className="chat-empty-icon">
                        <FaComments />
                      </div>

                      <h3>Start a Conversation</h3>

                      <p>
                        Send your first message to connect with
                        the AutoTradeHub support team.
                      </p>
                    </div>
                  )}

                  {messages.map((item) => (
                    <div
                      key={item.id}
                      className={`chat-message ${
                        item.sender_role === "user"
                          ? "customer-message"
                          : "admin-message"
                      }`}
                    >
                      <div className="chat-message-content">
                        <span className="chat-sender">
                          {item.sender_role === "user"
                            ? "You"
                            : "AutoTradeHub Support"}
                        </span>

                        <p>{item.message}</p>

                        <small>{formatTime(item.created_at)}</small>
                      </div>
                    </div>
                  ))}

                  <div ref={messagesEndRef}></div>
                </div>

                {error && (
                  <div className="chat-error">
                    {error}
                  </div>
                )}

                <form
                  className="chat-send-form"
                  onSubmit={handleSendMessage}
                >

                  {!conversation && (
                    <div className="contact-input-group">
                      <label htmlFor="chat-subject">
                        Conversation Subject
                      </label>

                      <input
                        id="chat-subject"
                        type="text"
                        placeholder="e.g. Booking assistance"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        maxLength={120}
                      />
                    </div>
                  )}

                  <div className="contact-input-group">
                    <label htmlFor="chat-message">
                      Your Message
                    </label>

                    <textarea
                      id="chat-message"
                      rows="4"
                      placeholder="Type your message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={sending || !message.trim()}
                  >
                    {sending ? "Sending..." : "Send Message"}
                    {!sending && <FaPaperPlane />}
                  </button>

                </form>

                <p className="contact-form-note">
                  <FaArrowRight />
                  Your conversation is private and linked to your account.
                </p>
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
