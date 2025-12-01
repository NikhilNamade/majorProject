import React, { useState, useEffect, useContext } from "react";
import "./App.css";
import Login from "./Components/Login";
import Register from "./Components/Register";
import LoadingBar from "react-top-loading-bar";
import Navbar from "./NavigationBar/Navbar";
import OverView from "./Components/componetsStudents/OverView";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/APIContext";
import AlumniDirectory from "./Components/basicComponents/AlumniDirectory";
import Events from "./Components/basicComponents/Events";
import Posts from "./Components/basicComponents/Posts";
import JobBoards from "./Components/basicComponents/JobBoard";
import Campaign from "./Components/basicComponents/Campaign";
import Main from "./Components/Main";
import Home from "./Components/Home";
import Connects from "./Components/componetsStudents/Connects";
import ProtectRoute from "./ProtectRoute";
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
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route
              path="overview"
              element={
                <ProtectRoute>
                  <OverView />
                </ProtectRoute>
              }
            />
            <Route
              path="connects"
              element={
                <ProtectRoute>
                  <Connects />
                </ProtectRoute>
              }
            />
          </Route>
          <Route
            path="alumniDirectory"
            element={
              <ProtectRoute>
                <AlumniDirectory />
              </ProtectRoute>
            }
          />
          <Route
            path="events"
            element={
              <ProtectRoute>
                <Events />
              </ProtectRoute>
            }
          />
          <Route
            path="posts"
            element={
              <ProtectRoute>
                <Posts />
              </ProtectRoute>
            }
          />
          <Route
            path="jobBoards"
            element={
              <ProtectRoute>
                <JobBoards />
              </ProtectRoute>
            }
          />
          <Route
            path="campaign"
            element={
              <ProtectRoute>
                <Campaign />
              </ProtectRoute>
            }
          />
        </Route>
        <Route path="/login" element={<Login setProgress={setProgress} />} />
        <Route
          path="/register"
          element={<Register setProgress={setProgress} />}
        />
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
