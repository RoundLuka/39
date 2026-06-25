import { NavLink } from "react-router";
import useAuth from "../context/AuthContext";

function Navbar () {
    const {user} = useAuth();

    if (!user) {
        return (
            <nav>
                <ul>
                    <li><button><NavLink to='/'>Home</NavLink></button></li>
                    <li><button><NavLink to='/register'>Register</NavLink></button></li>
                    <li><button><NavLink to='/login'>Login</NavLink></button></li>
                </ul>
            </nav>
        )
    }
    return (
        <nav>
            <ul>
                <li><button><NavLink to='/'>Home</NavLink></button></li>
                <li><button><NavLink to='/profile'>Profile</NavLink></button></li>
            </ul>
        </nav>
    )
}
export default Navbar;