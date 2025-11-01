import React, { useState, useEffect } from "react";
import './App.css';
import Login from './Components/Login';
import Register from './Components/Register';
import LoadingBar from "react-top-loading-bar";
import Navbar from "./Components/Navbar";
import OverView from "./Components/OverView";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/APIContext";
import AlumniDirectory from "./Components/AlumniDirectory";
import Events from "./Components/Events";
import Posts from "./Components/Posts"
import JobBoards from "./Components/JobBoard"
import Campaign from "./Components/Campaign";
import Main from "./Components/Main";
// ✅ Wrapper component so we can use useLocation() inside BrowserRouter
function AppContent({ setProgress, progress }) {
  const location = useLocation();
  useEffect(() => {
    const isAuthPage =
      location.pathname.startsWith("/login") ||
      location.pathname.startsWith("/register");

    document.body.style.paddingTop = isAuthPage ? "0px" : "70px";
  }, [location.pathname]);
  return (
    <>
      {/* ✅ Show Navbar only when not on login/register */}
      {!location.pathname.startsWith("/login") &&
        !location.pathname.startsWith("/register") && <Navbar />}

      <LoadingBar
        color="#ff0000"
        height={4}
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />
      <Routes>
        <Route path="/" element={<Main />}>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="overview" element={<OverView />} />
          <Route path="alumniDirectory" element={<AlumniDirectory />} />
          <Route path="events" element={<Events />} />
          <Route path="posts" element={<Posts />} />
          <Route path="jobBoards" element={<JobBoards />} />
          <Route path="campaign" element={<Campaign />} />
        </Route>
        <Route path="/login" element={<Login setProgress={setProgress} />} />
        <Route path="/register" element={<Register setProgress={setProgress} />} />
      </Routes>
    </>
  );
}

function App() {
  const [progress, setProgress] = useState(0);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent setProgress={setProgress} progress={progress} />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
