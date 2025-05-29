import { useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import {url} from "./global.js";
import "./users.css";
function Manager()
{
    const [searchText, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [list, setList] = useState([]);
    const go = useNavigate();
    const [complaint, setComplaint] = useState({id:0, category:"", complaintDescription:"", block:"", roomNo:0, emailId:"", status:"PENDING", 
        feedback:"", rating:5, createdAt: new Date(), resolvedAt:new Date()});
    
    
    const searchFunction = async()=>
    {
        if(searchText==="")
        {
            try
            {
                const res = await axios.get(url+'fetchAllComplaints');
                console.log(res.data);
                setList(res.data);
            }
            catch(e)
            {
                
                    var l=[]
                    setList(l)
            }
        }
        else
        {
            try
            {
                var c = {query:searchText}
                const res = await axios.post(url+'complaint/searchAll',c);
                setList(res.data);

            }
            catch(e)
            {
                var l = [];
                setList(l);
            }
        }

    }

    const editStatus = async(c)=>
    {
        const res = await axios.patch(url+'complaint/'+c.id, c);
        searchFunction();
    }

    const getStatus = (c) => {
        return(<select className="select" value={c.status} onChange={(e)=>{
            c.status = e.target.value;
            if(c.status==="RESOLVED")
            {
                c.resolvedAt = new Date();
            }
            setComplaint(c);
            editStatus(c);
            
        }}>
            <option value="PENDING">PENDING</option>
            <option value="ONGOING">ONGOING</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="IRRELEVANT">IRRELEVANT</option>
        </select>)
    }

    const getFeedback = (c) => {
        if(c.status === "PENDING" || c.status === "IRRELEVANT")
        {
            return(
                <>
                    <p>Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p>
                </>
            )
        }
        else if(c.status === "RESOLVED")
        {
            if(c.feedback===null)
            {
                return(<>
                
                    <p>Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p>
                    <p>Resolved time : {new Date(c.resolvedAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p>
                    </>
                );
            }
            else
            {
                return(
                    <>
                        <div>
                            Rating : {[...Array(5)].map((_, index) => (
                                <span key={index} style={{ color: index < c.rating ? "gold" : "gray", fontSize: "1.5rem" }}>
                                    ★
                                </span>
                            ))}
                        </div>

                        <p>Feedback : {c.feedback}</p>
                        
                        <p>Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p>
                        <p>Resolved time : {new Date(c.resolvedAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p>
                    </>
                );
            }
        }
        else{
            return(<><p>Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}</p></>)
        }
    }

    //useEffect(()=>{searchFunction()}, [searchText, filter]);
    return(
        <>
            <select className="select" onChange={(e)=>{
                setFilter(e.target.value);
            }}>
                <option value="All">All</option>
                <option value="PENDING">Pending</option>
                <option value="ONGOING">Ongoing</option>
                <option value="RESOLVED">Resolved</option>
                <option value="IRRELEVANT">Irrelevant</option>
            </select>
            <input type="text" placeholder="Search" name="searchbar" onChange={(e)=>
                {
                    setSearch(e.target.value);
                }
                }/>
            <input type="button" value="Log Out" onClick={()=>{go('/');}} />
            <div className="complaintList">
            {list.filter((c)=> filter==="All"||filter===c.status).map((c)=>
            {return(
                <div key={c.id} className="complaint">
                    <p>Room : {c.block}-{c.roomNo}</p>
                    <p>Category : {c.category}</p>
                    <p className="desc">{c.complaintDescription}</p>
                    <p>Posted by : {c.emailId}</p>
                    {getStatus(c)}
                    {getFeedback(c)}
                </div>
            )})}
            </div>
            
        </>
    )
}
export default Manager;