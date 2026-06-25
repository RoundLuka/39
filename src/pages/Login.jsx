import useAuth from "../context/AuthContext";

function Login () {
    const { useForm } = useAuth();

    function handleLogin (e) {
        e.preventDefault();

        const account = {
            username: e.target.username.value,
            password: e.target.password.value
        }

        useForm(account, 'login');
    }

    return (
        <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input type="text" name="username" placeholder="Username" required />
            <br />
            <input type="password" name="password" placeholder="Password" required />
            <br />
            <button type="submit">Login</button>
        </form>
    )
}

export default Login;