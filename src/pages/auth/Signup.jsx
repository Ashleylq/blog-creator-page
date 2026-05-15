import { useContext, useEffect, useRef, useState } from "react";
import styles from "./auth.module.css";
import userContext from "../../userContext";
import { useNavigate } from "react-router";

function Signup(){
    const navigate = useNavigate()
    const { logIn, accessToken } = useContext(userContext);
    const [error, setError] = useState(null);
    const [passwords, setPasswords] = useState({
        password : "",
        confirmPassword : ""
    });
    const usernameRef = useRef(null);
    const emailRef = useRef(null);
    const passcodeRef = useRef(null)
    useEffect(() => {
        if(passwords.password !== passwords.confirmPassword){
            setError("Passwords should match")
        }
        else {
            setError(null)
        }
    }, [passwords.password, passwords.confirmPassword])
    const changeRole = async (accessToken) => {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}auth/role`, {
            method : "PATCH",
            headers : {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${accessToken}`
            },
            body : JSON.stringify({
                "passcode" : passcodeRef.current.value
            })
        })
        if(res.status == 401){
            setError("Incorrect creator passcode")
        }
        else if(res.status == 200){
            const result = await res.json();
            alert(JSON.stringify(result))
            logIn(accessToken, result)
        }
        else {
            setErro("Oops! looks like there has been an error on our side :(")
        }
    }
    const submit = async (e) => {
        e.preventDefault();
        if(passwords.password !== passwords.confirmPassword) return;
        try{
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}auth/signup`, {
                method : "POST",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({
                    "username" : usernameRef.current.value,
                    "password" : passwords.password,
                    "confirmPassword" : passwords.confirmPassword,
                    "email" : emailRef.current.value
                })
            })
            const result = await res.json();
            if(res.status == 400){
                const errors = result.errors;
                const exceptions = ["Email already exists", "Username already exists"];
                const exempted = exceptions.every(val => errors.some(obj => obj.msg == val))
                if (exempted){
                    await changeRole(accessToken)
                }
                else {
                    setError(errors[0].msg);
                }
            }
            else if(res.status == 200){
                logIn(result.token, result.user);
                await changeRole(result.token);
                navigate("/");
            }
            else {
                setError("Oops! looks like there has been an error on our side :(")
            }
        }
        catch(err){
            throw(err)
        }
    }
    return (
        <form className={styles.signup} onSubmit={submit}>
            <div className={styles.table}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" name="email" id="email" ref={emailRef} required/>
                </div>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input type="text" name="username" id="username" ref={usernameRef} required/>
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" onChange={e => setPasswords(p => ({...p, password : e.target.value}))} required/>
                </div>
                <div>
                    <label htmlFor="confirmPassword">Confirm Password:</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" onChange={e => setPasswords(p => ({...p, confirmPassword : e.target.value}))} required/>
                </div>
                <div>
                    <label htmlFor="passcode">Creator Passcode:</label>
                    <input type="password" id="passcode" ref={passcodeRef} name="passcode"/>
                </div>
            </div>
            <button type="submit">Sign Up</button>
            {error && <div className={styles.error}> {error} </div>}
        </form>
    )
}

export default Signup