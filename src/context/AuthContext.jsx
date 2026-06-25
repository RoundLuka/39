import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";

const AuthContext = createContext();

const useAuth = () => useContext(AuthContext);
export default useAuth;


export function AuthContextProvider ({children}) {
    const [accounts, setAccounts] = useState(() => {
        try {
            const savedAccounts = localStorage.getItem("accounts");
            return savedAccounts ? JSON.parse(savedAccounts) : [];
        } catch (error) {
            console.error("Failed to load accounts from localStorage:", error);
            return [];
        }
    });

    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("user");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            console.error("Failed to load user from localStorage:", error);
            return null;
        }
    });

    const navigate = useNavigate();

    useEffect(() => {
        localStorage.setItem("accounts", JSON.stringify(accounts));
    }, [accounts]);

    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);

    function useForm(account, type) {
        if (type === "register") {
            const alreadyExists = accounts.find((acc) => acc.email === account.email || acc.username === account.username)
            
            if (alreadyExists) {
                alert("Email or username is alreday in use")
                return
            }
            setAccounts([...accounts, account])
            setUser(account)
            alert("Account created succesfully")

            navigate("/profile")
        }
        else if (type==="login") {
            const alreadyExists = accounts.find((acc) => acc.password === account.password || acc.username === account.username)

            if (alreadyExists) {
                setUser(alreadyExists)
                navigate("/profile")
            } else {
                alert("Credentials are incorrect, login failed")
            }
        }
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider value={{accounts, user, useForm, logout}}>
            {children}
        </AuthContext.Provider>
    )
}