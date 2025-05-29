import { useState, useEffect} from "react";
import {useNavigate, useLocation} from "react-router-dom";
import {url} from "./global.js";
import axios from "axios";
function Complaint()
{
    
    const [complaint, setComplaint] = useState({id:0, category:"Electrical", complaintDescription:"", block:"A", roomNo:0, emailId:"", status:"", feedback:"", rating:0, createdAt:new Date(), resolvedAt: new Date()});
    const loc = useLocation();
    const go = useNavigate();      
    const {emailId} =  loc.state||localStorage.getItem("emailId");
    const [hs, setHS] = useState(0);
    localStorage.setItem('emailId', emailId);
    const em = emailId;
    useEffect(() => {
        if (!loc.state) {go('/user')}
        const type = loc.state?.type;
        if (type === "edit") {
            const { id, category, complaintDescription, block, roomNo, emailId, status, feedback, rating, createdAt, resolvedAt } = loc.state;
            setComplaint({ id, category, complaintDescription, block, roomNo, emailId, status, feedback, rating, createdAt, resolvedAt });
        }
        else if (type === "create") {
            const { emailId } = loc.state;
            setComplaint({
                category: "ELECTRICAL",
                complaintDescription: "",
                block: "A",
                roomNo: 1,
                emailId:emailId});
        }
        else if (type === "feedback") {
            const { id, category, complaintDescription, block, roomNo, emailId, status, feedback, rating, createdAt, resolvedAt } = loc.state;
            setComplaint({ id, category, complaintDescription, block, roomNo, emailId, status, feedback, rating, createdAt, resolvedAt });
        }
    }, [loc.state,go]);
    
    if (!loc.state || !loc.state.type) {
        return <p>Loading...</p>; 
    } 

    const starColor = (star) =>
    {
        if(loc.state.type!=="feedback")
        {
            return("gray");
        }
        else if(hs===0 && (star <= complaint.rating))
        {
            return("gold");
        }
        else if(hs===0)
        {
            return("gray");
        }
        else if(star<=hs)
        {
            return("gold");
        }
        else
        {
            return("gray")
        }
    }

    const postComplaint = async() =>
    {
        if(loc.state.type === "create"){
            console.log(complaint);
            const res = await axios.post(`${url}complaint`, complaint);
            console.log(res.data.success);
            go('/user', {state:{em:em}});
        }
        else if(loc.state.type === "edit")
        {
                console.log(complaint);
                var c = {category:complaint.category, block:complaint.block, roomNo:complaint.roomNo, complaintDescription:complaint.complaintDescription, status:"PENDING"}
                const res = await axios.patch(url+'complaint/'+complaint.id, c);
                console.log(res.data);
                go('/user', {state:{em:em}});
        }
        else
        {
            var c = {feedback:complaint.feedback, rating:complaint.rating};
            const res = await axios.patch(url+'complaint/'+complaint.id, c);
            console.log(res.data);
            go('/user', {state:{em:em}});
        }
    }

    return(
        <>
            <>
            <label>Category :
                <select className="select" onChange={(e)=>{
                setComplaint({...complaint, category:e.target.value})
            }} value={complaint.category} disabled = {loc.state.type==="feedback"}>
                    <option value="ELECTICAL">Electrical</option>
                    <option value="WATER">Water</option>
                    <option value="INFRASTRUCTURE">Infrastructure</option>
                    <option value="OTHERS">Others</option>
                </select>
            </label>
            <br />

            <label> Block no :
            <select className = "select" onChange={(e)=>{
                setComplaint({...complaint, block:e.target.value})
            }}value={complaint.block} disabled = {loc.state.type==="feedback"}>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
            </select>
            </label>

            <label> 
                Room : <input type="number" min="1" max="10" value={complaint.roomNo} onChange={(e)=>{setComplaint({...complaint, roomNo:parseInt(e.target.value)})}} disabled = {loc.state.type==="feedback"}/>
            </label>

            <label>Description : <input type = "text" onChange={(e)=>{setComplaint({...complaint, complaintDescription:e.target.value})}} value={complaint.complaintDescription} disabled = {loc.state.type==="feedback"}/></label>

            <label>Feedback : <input type = "text" onChange={(e)=>{setComplaint({...complaint, feedback:e.target.value})}} value={complaint.feedback} disabled = {loc.state.type!=="feedback"}/></label>
            <label>
                    Rating :
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span
                            key={star}
                            style={{
                                cursor: loc.state.type === "feedback" ? "pointer" : "default",
                                color: starColor(star),
                                fontSize: "1.5rem",
                                marginRight: "4px"
                                }}
                                onMouseEnter={() => {setHS(star);console.log(star);}}
                                onMouseLeave={()=>{setHS(0);}}
                                
                            onClick={() => {
                                if (loc.state.type === "feedback") {
                                    setComplaint({ ...complaint, rating: star });
                                }
                            }}
                        >
                            ★
                        </span>
                    ))}
                </label>

            <input type="button" value="Submit" onClick={() => {
                postComplaint();
                go('/user', {state:{em:em}});
            }}/>
            </>
        </>
    )
}
export default Complaint;