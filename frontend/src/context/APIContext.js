// src/context/AuthContext.js
import { createContext, useState, useEffect } from "react";

// Create Context
export const APIContext = createContext();

// Provider Component
export const AuthProvider = ({ children }) => {
    const [currUser,setcurrUser] = useState({})

    const fecthByToken = async()=>{
        const token = localStorage.getItem("token")
        if(!token){
            alert("User is Login");
            return;
        }

        const response = await fetch("http://localhost:5000/api/user/fetch",{
            method:"GET",
            headers:{
                "token":token
            }
        });
        const data = await response.json();
        if(!data.success){
            alert(data.msg)
            return
        }else{
            setcurrUser(data.user)
        }
    }
  return (
    <APIContext.Provider value={{ fecthByToken,currUser}}>
      {children}
    </APIContext.Provider>
  );
};
