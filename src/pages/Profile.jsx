import useAuth from "../context/AuthContext";
import { useEffect } from "react";
import usePost from "../context/PostContext";


function Profile () {
    const { user, logout } = useAuth();
    const {posts, createPost} = usePost();
    
    function addPost (e) {
        e.preventDefault();

        const post = {
            title: e.target.title.value,
            desc: e.target.desc.value
        }

        createPost(post);
    }


    return (
        <>
            <h2>Profile</h2>
            <button onClick={logout}>Logout</button>

            <h4>Username: {user.username}</h4>
            <h4>Email: {user.email}</h4>
        
            <form onSubmit={addPost}>
                <input type="text" name="title" placeholder="Post Title" required />
                <br />
                <textarea name="desc"  placeholder="Post Description"></textarea>
                <br />
                <button type="submit">Add Post</button>
            </form>
            
            <section>
                {posts.map((item, index) => {
                    return (
                        <div key={index}>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                            <button>Delete</button>
                        </div>
                    )
                })}
            </section>
        </>
    )
};

export default Profile;