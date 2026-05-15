import styles from './EditPost.module.css'
import {useRef, useContext, useState, useEffect} from "react"
import userContext from "../../userContext.jsx"
import { useNavigate, useParams } from 'react-router';

function EditPost(){
    const [error, setError] = useState(null);
    const [post, setPost] = useState(null)
    const navigate = useNavigate();
    const titleRef = useRef(null);
    const textRef = useRef(null);
    const { accessToken, logOut } = useContext(userContext)
    const {id} = useParams();
    useEffect(() => {
        async function fetchPost(){
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}posts/${id}`, {
                headers : {
                    "Authorization" : "Bearer " + accessToken
                }
            })
            if(res.ok){
                const result = await res.json()
                setPost(result.post)
            }
            else if(res.status == 404){
                setError("Looks like the resource you are searching for does not exist.")
            }
            else if(res.status == 401){
                setError("Looks like you are not authorized to view this resource");
            }
            else {
                setError("Oops! looks like there has been an error on our side :(");
            }
        }
        fetchPost();
    }, [])
    async function edit(e){
        e.preventDefault();
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}posts/${id}`, {
            method : "PUT",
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
            navigate(`/posts/${id}`)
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
    if(!post){
        return <div className={styles.center}><p>Loading...</p></div>
    }
    return (
        <form className={styles.container} onSubmit={edit}>
            <input name="title" id="title" defaultValue={post.title} ref={titleRef} required/>
            <textarea name="text" id="text" defaultValue={post.text} ref={textRef} required></textarea>
            <button type="submit">Edit</button>
        </form>
    )
}

export default EditPost;