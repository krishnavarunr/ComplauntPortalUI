import { useState } from "react";
import {useNavigate, Link} from "react-router-dom";
import {url} from "./global.js";
import axios from "axios";
import "./auth_forms.css"
function Signup()
{
    const go = useNavigate();
    const [logdata, setLog] = useState({emailId:"", name :"", password:""});
    const handleSignup = async() =>
    {
        try{
        console.log(logdata);
        const res = await axios.post(url+'auth/signup', logdata);
        console.log(res);
        if(res.data.success)
        {
            window.alert("Account creation successful");
            go("/");
        }}
        catch(e)
        {
            window.alert("Account Already Exist");
        }
    }
    return(
       <div className="auth-container">
            <h2 className="form-title">Sign Up</h2>
            <div className="auth-form">
            <label>Name : <input type="text" onChange={(e)=>{
                setLog({...logdata, name:e.target.value});
            }
            }/> 
            </label>

           

            <label>E-mail : <input type="email" onChange={(e)=>{
                setLog({...logdata, emailId:e.target.value});
            }
            }/> 
            </label>

            

            <label>Password : <input type="text" onChange={(e)=>{
                setLog({...logdata, password: e.target.value});
            }
            }/> 
            </label>

            

            
            <input type="button" onClick={handleSignup} value="Sign Up" />
            <Link to='/'>Back</Link>
            </div>
        </div>
    )
}
export default Signup;