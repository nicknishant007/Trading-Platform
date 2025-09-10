import Home from "./Components/Home";
import Details from "./Components/CoinDetails/Graph";
import Buy from "./Components/Market";
import "./App.css";
import { React, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Components/signup.jsx";
import Dashboard from "./Components/UserInformation/Dashboard.jsx";
import Nav from "./Components/Nav.jsx";
import UpdateInfo from "./Components/UserInformation/UpdateInfo";
import ProtectedBuyTransaction from "./Components/Protected/ProtectedBuyTransaction.jsx";
import ProtectedSellTransaction from "./Components/Protected/ProtectedSellTransaction.jsx";
import Login from "./Components/login.jsx";

// ✅ Import axios instance with CORS setup
import api from "./api";

function App() {
  const [openSignUp, setOpenSignUp] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);


  // ✅ optional: backend connection check on mount
  useEffect(() => {
    api.get("/dashboard")
      .then((res) => console.log("✅ Backend Connected:", res.data))
      .catch((err) => console.error("❌ Backend Error:", err));
  }, []);

  return (
    <Router>


      {/* ✅ Full screen wrapper */}
      <div className="min-h-screen w-full flex flex-col bg-white">
        <Nav open={[setOpenSignUp, setOpenLogin]} />

        {/* ✅ Page content */}
        <main className="flex-1 pt-[70px] px-4">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route
              exact
              path="/transaction"
              element={<ProtectedBuyTransaction />}
            />
            <Route
              exact
              path="/transactionSell"
              element={<ProtectedSellTransaction/>}
            />
            <Route
              exact
              path="/coin"
              element={<Details/>}
            />
            <Route exact path="/market" element={<Buy />} />
            <Route exact path="/dashboard" element={<Dashboard />} />
            <Route exact path="/profileUpdate" element={<UpdateInfo />} />
            <Route exact path="/signup" element={<Signup />} />
            <Route exact path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
