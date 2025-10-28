import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./config/firebase";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import IdeaForm from "./pages/IdeaForm";
import MyPitches from "./pages/MyPitches";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-xl text-blue-700 font-semibold">
        Loading...
      </div>
    );

  return (
    <Router>
      <Navbar user={user} />
      <Routes>
       
        <Route path="/" element={<Home user={user} />} />

       
        <Route
          path="/ideaform"
          element={user ? <IdeaForm user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/mypitches"
          element={user ? <MyPitches user={user} /> : <Navigate to="/login" />}
        />

       
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

       
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
