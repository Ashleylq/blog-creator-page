import { useContext, useEffect, useState } from "react";
import styles from "./Posts.module.css";
import userContext from "../../userContext.jsx";
import { NavLink } from "react-router";

function Posts(){
    const { accessToken, user } = useContext(userContext);
    const [posts, setPosts] = useState(null);
    const [error, setError] = useState(null)
    async function deletePost(id){
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}posts/${id}`, {
            method : "DELETE",
            headers : {
                "Authorization" : "Bearer " + accessToken
            }
        })
        if(res.status == 200){
            setPosts((prev) => prev.filter((val) => val.id != id));
        }
        else {
            setError("Oops! looks like there has been an error on our side :(")
        }
    }
    useEffect(() => {
        async function fetchPosts(){
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}posts`)
            const result = await res.json();
            if(res.status == 200){
                setPosts(result.posts);
            }
            else {
                setError("Oops! looks like there has been an error on our side :(")
            }
        }
        fetchPosts();
    }, [])
    if(error){
        return <div className={styles.center}><p>{error}</p></div>
    }
    if(!posts){
        return <div className={styles.center}><p>Loading...</p></div>
    }
    return (
        <>
        <div className={styles.postContainer}>
            {posts.map((post) => (
                <div className={styles.post}>
                    <NavLink to={`/posts/${post.id}`}><p className={styles.title}>{post.title}</p></NavLink>
                    {post.userid == user.id &&
                        <div className={styles.buttons}>
                            <button className={styles.delete} onClick={async () => await deletePost(post.id)}>Delete</button>
                            <NavLink to={`/posts/${post.id}/edit`}><button className={styles.edit}>Edit</button></NavLink>
                        </div>
                    }
                </div>
            ))}
        </div>
        <NavLink to="/posts/create"><button className={styles.create}>Create</button></NavLink>
        </>
    )
}

export default Posts;