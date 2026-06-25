import useAuth from "../context/AuthContext";

function Register () {
    const { useForm } = useAuth();

    function handleRegister (e) {
        e.preventDefault();

        const account = {
            username: e.target.username.value,
            email: e.target.email.value,
            password: e.target.email.value
        }

        useForm(account, 'register');
    }

    return (
        <form onSubmit={handleRegister}>
            <h2>Register</h2>
            <input type="text" name="username" placeholder="Username" required />
            <br />
            <input type="email" name="email" placeholder="Email" required />
            <br />
            <input type="password" name="password" placeholder="Password" required />
            <br />
            <button type="submit">Register</button>
        </form>
    )
}

export default Register;