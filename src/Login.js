import { useState } from "react";
import "./auth_forms.css";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import {url} from "./global.js";
function Login()
{
    const go = useNavigate();
    const [role, setRole] = useState("U");
    const [logdata, setLog] = useState({emailId:"", password:""});
    const handleLogin = async() =>
    {
        if(role ==="U")
        {
            //axios
            //if(axios)
            try{
            console.log(logdata);
            const res = await axios.post(url+"auth/login", logdata);
            console.log(res.data.success);
            if(res.data.success)
            {
                go('/user', {state:{em:logdata.emailId}});
            }}
            catch(e){
                window.alert("Invalid credentials");
            }
        }

        if(role ==="M")
        {
            if(logdata.password==="12345" && logdata.emailId ==="manager@gmail.com")
            {
                go('/manager', {state:{email:logdata.emailId}});
            }
            else
            {
                window.alert("Invalid credentials");
            }
        }
    }
    return(
        <div className="auth-container">
            <h2 className="form-title">Login</h2>
            <div className="auth-form">
            <div className="role-selector">
            <label>
            Role :
            <select onChange={(e)=>setRole(e.target.value)}>
                <option value="U">User</option>
                <option value="M">Manager</option>
            </select>
            </label>
            </div>

            <label>E-mail : <input type="email" onChange={(e)=>{
                setLog({...logdata, emailId:e.target.value});
            }
            } required/> 
            </label>

           

            <label>Password : <input type="password" onChange={(e)=>{
                setLog({...logdata, password: e.target.value});
            }
            } required/> 
            </label>

            

            <input type="button" onClick={handleLogin} value="Log in" />

            

            <Link to='/signup'>Don't have an account? Sign Up</Link>
            </div>
        </div>
    )
}
export default Login;