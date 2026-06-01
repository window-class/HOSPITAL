import React, { createContext, useContext, useState, useEffect } from "react"; 
import axios from "axios"; 
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"; 

import Register from './components/Register'; 
import Login from './components/Login';

import Home from "./Home";

// Subject/Teacher/Class pages removed

import AddDoctor from "./Add/AddDoctor";
import GetDoctor from "./Get/GetDoctor";
import UpdateDoctor from "./Update/UpdateDoctor";

import AddPatient from "./Add/AddPatient";
import GetPatient from "./Get/GetPatient";
import UpdatePatient from "./Update/UpdatePatient";

import AddRecord from "./Add/AddRecord";
import GetRecord from "./Get/GetRecord";
import UpdateRecord from "./Update/UpdateRecord";

import AddAppointment from "./Add/AddAppointment";
import GetAppointment from "./Get/GetAppointment";
import UpdateAppointment from "./Update/UpdateAppointment";

import FinalReport from "./FinalReport";


const AuthContext = createContext({}); 
export const useAuth = () => useContext(AuthContext); 
//  Protect with Outlet for hihg scalable pages... 
const Protected = () => { 
  const { isAuthenticated, loading } = useAuth(); 
  if (loading) return <div>Loading...</div>; 
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />; 
};


function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true); 
 
  const setAuthToken = (token) => { 
    if (token) { 
      axios.defaults.headers.common["x-auth-token"] = token; 
      localStorage.setItem("token", token); 
    } else { 
      delete axios.defaults.headers.common["x-auth-token"]; 
      localStorage.removeItem("token"); 
    } 
  }; 
 
  useEffect(() => { 
    const checkAuth = async () => { 
      const token = localStorage.getItem("token"); 
      if (token) { 
        setAuthToken(token); 
        try { 
          const res = await axios.get("http://localhost:8080/api/auth/user"); 
          setUser(res.data); 
          setIsAuthenticated(true); 
        } catch { 
          setAuthToken(null); 
        } 
      } 
setLoading(false); 
}; 
checkAuth(); 
}, []); 
// use loginUser function 
const loginUser = async (token) => { 
setAuthToken(token); 
try { 
const res = await axios.get("http://localhost:8080/api/auth/user"); 
setUser(res.data); 
setIsAuthenticated(true); 
return true; 
} catch { 
setAuthToken(null); 
return false; 
} 
}; 
const logoutUser = () => { 
setAuthToken(null); 
setIsAuthenticated(false); 
setUser(null); 
}; 
const authContextValue = { 
isAuthenticated, 
    user, 
    loading, 
    loginUser,   // again use loginUser and logoutUser functions 
    logoutUser, 
  };
  
  
    return (
       <AuthContext.Provider value={authContextValue}> 
       <BrowserRouter>
       <Routes>
          <Route path="/register" element={<Register />} /> 
          <Route path="/login" element={<Login />} /> 

        <Route element={<Protected />}>
                <Route path="/" element={<Home />} />
                {/* Subject/Teacher/Class routes removed */}

                <Route path="/AddDoctor" element={<AddDoctor />} />
                <Route path="/GetDoctor" element={<GetDoctor />} />
                <Route path="/UpdateDoctor/:id" element={<UpdateDoctor />} />

                <Route path="/AddPatient" element={<AddPatient />} />
                <Route path="/GetPatient" element={<GetPatient />} />
                <Route path="/UpdatePatient/:id" element={<UpdatePatient />} />

                <Route path="/AddRecord" element={<AddRecord />} />
                <Route path="/GetRecord" element={<GetRecord />} />
                <Route path="/UpdateRecord/:id" element={<UpdateRecord />} />

                <Route path="/AddAppointment" element={<AddAppointment />} />
                <Route path="/GetAppointment" element={<GetAppointment />} />
                <Route path="/UpdateAppointment/:id" element={<UpdateAppointment />} />

                <Route path="/report" element={<FinalReport />} />
                </Route>
            </Routes>
        </BrowserRouter>
        </AuthContext.Provider>
    )
}

export default App;