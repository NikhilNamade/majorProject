import React, { useState, useEffect, useContext, useRef } from "react";
import "../../ComponentCSS/Connection.css";
import ProfileImg from "../../assests/profile.png";
import { APIContext } from "../../context/APIContext";
const Connects = () => {
  const {
    connectToSocket,
    socket,
    fecthAllUsers,
    users,
    userId,
    onlineUser,
    currUser,
    fetchMsgs,
    Msgs,
    setMsgs,
  } = useContext(APIContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredConnections, setFilteredConnections] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  // const [newRoom, setNewRoom] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [media, setMedia] = useState("");
  const [preview, setPreview] = useState(null);

  const getType = (url) => {
    if (!url) return "";

    if (url.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i)) return "image";
    if (url.match(/\.(mp4|mov|mkv|webm)$/i)) return "video";
    if (url.match(/\.(mp3|wav|ogg)$/i)) return "audio";
    if (url.match(/\.pdf$/i)) return "pdf";
    return "other";
  };
  // const connections = [
  //   { id: 1, name: "John Doe", avatar: ProfileImg, lastSeen: "2 min ago" },
  //   { id: 2, name: "Jane Smith", avatar: ProfileImg, lastSeen: "5 min ago" },
  //   { id: 3, name: "Mike Johnson", avatar: ProfileImg, lastSeen: "10 min ago" },
  //   { id: 4, name: "Sarah Wilson", avatar: ProfileImg, lastSeen: "15 min ago" },
  //   { id: 5, name: "David Brown", avatar: ProfileImg, lastSeen: "1 hour ago" },
  //   { id: 6, name: "Emily Davis", avatar: ProfileImg, lastSeen: "2 hours ago" },
  // ];
  useEffect(() => {
    fecthAllUsers();
  }, [users]);

  useEffect(()=>{
    if(selectedChatUser){
      fetchMsgs(selectedChatUser._id);
    }
  },[Msgs]);

  useEffect(() => {
    const filtered = users
      .filter((u) => u._id !== userId)
      .filter((u) => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

    setAllUsers(filtered);
  }, [searchTerm, users, userId]);

  //SOKCETIO SETUP
  //  useEffect(() => {
  //   if (!socket) return;
  //   connectToSocket();

  //   return () => {
  //     if (socket.connected) {
  //       socket.disconnect();
  //     }
  //   };
  // }, [socket]);

  useEffect(() => {
    if (!socket) return;
    connectToSocket();
  }, [socket]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [Msgs]);

  const sendMsg = async (id) => {
    console.log(id);
    try {
      const formData = new FormData();
      formData.append("text", newMsg);
      formData.append("receiverId", id);
      formData.append("senderModel", currUser.role);
      formData.append("receiverModel", selectedChatUser.role);
      formData.append("media", media);
      console.log(formData);
      const response = await fetch("http://localhost:5000/api/msg/sendMsg", {
        method: "POST",
        headers: {
          token: localStorage.getItem("token") ?? "",
        },
        body: formData,
      });
      const data = await response.json();
      if (!data.success) {
        alert(data.msg);
      } else {
        console.log(data);
        setNewMsg("");
        setMsgs((prev) => [...prev, data.msg]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const parseDate = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  return (
    <div className="connects">
      <div className={preview ? "blurred" : ""}>
        <div className="chatBox">
          <div className="leftBar">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search connections"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="connections-list">
              {allUsers.map((conn) => (
                <div
                  key={conn._id}
                  className="connection-item"
                  onClick={() => {
                    if (
                      !selectedChatUser ||
                      selectedChatUser._id !== conn._id
                    ) {
                      setSelectedChatUser(conn);
                      fetchMsgs(conn._id);
                    } else {
                      setSelectedChatUser(null);
                    }
                  }}
                >
                  <div className="connection-avatar">
                    <img src={conn.Profile} alt={conn.name} />
                  </div>
                  <div className="connection-info">
                    <div className="connection-name">{conn.name}</div>
                    <div className="connection-time">{conn.role}</div>
                    {onlineUser.includes(conn._id) && (
                      <div
                        className="connection-time"
                        style={{ color: "green" }}
                      >
                        Online
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedChatUser ? (
            <div className="rightBar">
              <div className="rightBar-header">
                <div className="logo-container">
                  <img
                    src={selectedChatUser.Profile}
                    alt="Logo"
                    className="rightBar-logo"
                  />
                  <span className="rightBar-name">
                    {selectedChatUser.name}
                    {onlineUser.includes(selectedChatUser._id) && (
                      <span
                        style={{
                          color: "green",
                          fontSize: "1.5vmin",
                          marginLeft: "1vmin",
                        }}
                      >
                        Online
                      </span>
                    )}
                  </span>
                </div>
              </div>

              <div className="rightBar-content">
                {Msgs?.map((m) => {
                  const isMe = m.senderId === userId;
                  const profilePic = isMe
                    ? currUser.Profile
                    : selectedChatUser.Profile;

                  return (
                    <div
                      key={m._id}
                      className={isMe ? "msg-row right" : "msg-row left"}
                    >
                      {/* Profile Picture */}
                      <img src={profilePic} className="msg-avatar" />

                      <div className="msg-bubble">
                        {/* TEXT */}
                        {m.text && <div>{m.text}</div>}

                        {/* MEDIA */}
                        {m.media && (
                          <div className="media-box">
                            {getType(m.media) === "image" ? (
                              <img
                                src={m.media}
                                className="thumb"
                                alt="media"
                              />
                            ) : (
                              <div className="file-thumb">📎 File</div>
                            )}

                            <button
                              className="view-btn"
                              onClick={() => setPreview(m.media)}
                            >
                              🔍 View
                            </button>
                          </div>
                        )}

                        {/* TIME */}
                        <div className="msg-time">{parseDate(m.createdAt)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div ref={bottomRef}></div>
              <div className="rightBar-footer">
                <div className="message-input-container">
                  <div className="input-wrapper">
                    <input
                      type="file"
                      id="fileInput"
                      className="file-input"
                      onChange={(e) => setMedia(e.target.files[0])}
                    />
                    <label htmlFor="fileInput" className="file-input-label">
                      📎
                    </label>
                    <input
                      value={newMsg}
                      type="text"
                      placeholder="Type a message..."
                      className="message-input"
                      onChange={(e) => {
                        setNewMsg(e.target.value);
                      }}
                    />
                    {/* <input
                  value={newRoom}
                  type="text"
                  placeholder="Type a message..."
                  className="message-input"
                  onChange={(e) => {
                    setNewRoom(e.target.value);
                  }}
                /> */}
                    <button
                      className="send-button"
                      onClick={() => sendMsg(selectedChatUser._id)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rightBarDefault">
              <div style={{ letterSpacing: "1vmin" }}>
                <h1>Welcome</h1>
              </div>
              <div style={{ letterSpacing: "1vmin", fontSize: "1.8vmin" }}>
                Make Your Connection Interactive
              </div>
            </div>
          )}
        </div>
        {preview && (
          <div className="modal-overlay" onClick={() => setPreview(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              {(() => {
                const type = getType(preview);

                if (type === "image")
                  return <img src={preview} className="preview-img" />;

                if (type === "video")
                  return (
                    <video src={preview} controls className="preview-vid" />
                  );

                if (type === "audio")
                  return (
                    <audio src={preview} controls className="preview-audio" />
                  );

                if (type === "pdf")
                  return (
                    <iframe
                      src={preview}
                      className="preview-pdf"
                      title="PDF Preview"
                    ></iframe>
                  );

                return (
                  <div className="other-box">
                    <h3>📄 File Preview Not Available</h3>
                    <a href={preview} download className="download-btn">
                      ⬇ Download File
                    </a>
                  </div>
                );
              })()}

              <button className="close-btn" onClick={() => setPreview(null)}>
                ✖
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Connects;
