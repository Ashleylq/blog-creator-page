import styles from './CreatePost.module.css'
import {useRef, useContext, useState} from "react"
import userContext from "../../userContext.jsx"
import { useNavigate } from 'react-router';

function CreatePost(){
    const [error, setError] = useState(null)
    const navigate = useNavigate();
    const titleRef = useRef(null);
    const textRef = useRef(null);
    const { accessToken, logOut } = useContext(userContext)
    async function create(e){
        e.preventDefault();
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}posts`, {
            method : "POST",
            headers : {
              "Authorization" : `Bearer ${accessToken}`,
              "Content-Type" : "application/json"
            },
            body : JSON.stringify({
              "text" : textRef.current.value,
              "title" : titleRef.current.value
            })
        })
        if(res.ok){
            navigate('/')
        }
        else if(res.status == 401){
            setError("Please login before performing this action.");
            logOut();
        }
        else if(res.status == 403){
            setError("Looks like you do not have permission to perform this action >:(");
        }
        else {
            setError("Oops! looks like there is an error on our side :(");
        }
    }
    if(error){
        return (
            <div className={styles.center}><p>{error}</p></div>
        )
    }
    return (
        <form className={styles.container} onSubmit={create}>
            <input name="title" id="title" ref={titleRef} required/>
            <textarea name="text" id="text" ref={textRef} required></textarea>
            <button type="submit">Create</button>  
        </form>
    )
}

export default CreatePost;