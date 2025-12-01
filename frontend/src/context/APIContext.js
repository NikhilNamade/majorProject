// src/context/AuthContext.js
import { createContext, useEffect, useMemo, useRef, useState } from "react";
import { io } from "socket.io-client";
// Create Context
export const APIContext = createContext();

// Provider Component
export const AuthProvider = ({ children }) => {
  const [currUser, setcurrUser] = useState({});
  const [userId, setUserId] = useState("");
  const [users, setUsers] = useState([]);
  const [onlineUser, setOnlineUsers] = useState([]);
  const [Msgs, setMsgs] = useState([]);

  const fecthByToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("User is Login");
      return;
    }

    const response = await fetch("http://localhost:5000/api/user/fetch", {
      method: "GET",
      headers: {
        token: token,
      },
    });
    const data = await response.json();
    if (!data.success) {
      alert(data.msg);
      return;
    } else {
      setcurrUser(data.user);
      setUserId(data.user._id);
    }
  };

  // fetch all users and filter out curretn user
  const fecthAllUsers = async () => {
    try {
      const reponse = await fetch("http://localhost:5000/api/user/allUsers", {
        method: "GET",
      });
      const data = await reponse.json();
      if (data.success) {
        setUsers(data.users);
        // console.log(data.users);
      } else {
        console.log("No user found");
      }
    } catch (error) {
      console.log("FetchAllUsers:" + error);
    }
  };

  // fetch user msgs
  const fetchMsgs = async (id) => {
    try {
      if (id == null || id === "undefine") {
        console.log("User is not found");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/msg/fetch/${id}`,
        {
          method: "GET",
          headers: {
            token: localStorage.getItem("token") ?? "",
          },
        }
      );

      const data = await response.json();
      if (data.success) {
        const sort = data.msgs.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setMsgs(sort);
        console.log(data.msgs);
      } else {
        console.log(data.msg);
      }
    } catch (error) {
      console.log("fetch msgs:", error);
    }
  };

  // SOCKET SETUP
  const socketRef = useRef(null);
  // console.log(userId);
  useEffect(() => {
    if (!userId) return;
    socketRef.current = io("http://localhost:5000", {
      query: {
        userId: userId,
      },
      autoConnect: false,
      transports: ["websocket"], // avoid polling
    });

    console.log("Socket created");

    return () => {
      socketRef.current.disconnect();
      console.log("Socket destroyed");
    };
  }, [userId]);

  const connectToSocket = () => {
    const socket = socketRef.current;
    if (!socket.connected) socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("welcome", (data) => {
      console.log("welcome:", data);
    });

    socket.on("msg-recieve", (data) => {
      console.log(data);
      setMsgs((prev)=>[...prev,data]);
    });

    socket.on("OnlineUsers", (data) => {
      // console.log(data);
      setOnlineUsers(data);
    });
  };

  return (
    <APIContext.Provider
      value={{
        fecthByToken,
        currUser,
        socket: socketRef.current,
        connectToSocket,
        fecthAllUsers,
        users,
        userId,
        onlineUser,
        fetchMsgs,
        Msgs,
        setMsgs
      }}
    >
      {children}
    </APIContext.Provider>
  );
};
