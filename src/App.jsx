import userContext from "./userContext.jsx";
import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import Navbar from "./pages/navbar/Navbar.jsx";

function App(){
    const [user, setUser] = useState({});
    const [accessToken, setAccessToken] = useState(null);
    const logIn = (accessToken, user) => {
        setUser(user);
        setAccessToken(accessToken);
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("user", JSON.stringify(user));
    }
    const getCredentials = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        if(!user){
            return;
        }
        const accessToken = localStorage.getItem("accessToken")
        setUser(user);
        setAccessToken(accessToken);
    }
    const logOut = () => {
        setAccessToken(null);
        setUser({});
        localStorage.clear();
    }
    useEffect(() => {
        getCredentials();
    }, [])
    return(
        <userContext.Provider value={{user, accessToken, logIn, getCredentials, logOut}}>
            <Navbar/>
            <Outlet/>
        </userContext.Provider>
    )
}

export default App