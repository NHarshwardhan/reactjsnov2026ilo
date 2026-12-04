import { useNavigate } from "react-router-dom";

const Login = () => {
    
    // navigate is a variable that holds the function (used to programmatically navigate)
    const navigate =  useNavigate()


    const handleLogin = ()=>{
         // Programmatic Navigation
         // Navigate to "/" route
         navigate('/')

    }
    return (
        <div>
            <h2>Login Page</h2>
            <button onClick={handleLogin}>Login</button>
        </div>
    );
};
export default Login;