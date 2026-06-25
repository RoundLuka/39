import { createContext, useContext, useState, useEffect } from "react";

const PostContext = createContext();

const usePost = () => useContext(PostContext);
export default usePost;


export function PostContextProvider ({children}) {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        if (!posts) {
            const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
            if (savedPosts) {
                setAccounts(savedPosts)
            }
        } else {
            if (posts) {
                localStorage.setItem("posts", JSON.stringify(posts))
            }
        }
    }, [posts])


    function createPost (post) {
        setPosts([...posts, post])
        alert("Post created succesfully")
    }

    return (
        <PostContext.Provider value={{createPost, posts}}>
            {children}
        </PostContext.Provider>
    )
}