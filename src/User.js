import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { url } from "./global.js";
import axios from "axios";
import "./users.css"
function User() {
    const [page, setPage] = useState(0);
    const [userdata, setUser] = useState({ emailId: "", password: "", name: "" });
    const [searchText, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [list, setList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loc = useLocation();
    const { em } = loc.state || localStorage.getItem("emailId");;
    localStorage.setItem('emailId', em);
    const go = useNavigate();
    const fetchuser = async () => {
        const res = await axios.get(url + 'user/' + em);
        const { name } = res.data;
        setUser({ emailId: em, name: name });
    }

    const searchFunction = async () => {
        
        if (searchText === "" && filter === "All") {
            setIsLoading(true);
            try {
                console.log(url + 'complaint/' + em +"?page="+page);
                const res = await axios.get(url + 'complaint/' + em +"?page="+page);
                console.log(res.data);
                setHasMore(!res.data.last);
                setTimeout(()=>{
                setList(prev=>[...prev,...res.data.content]);
                
                }, 5000);

                
                
            }
            catch (e) {

                var l = []
                setList(l)

            }
            finally
            {
                setIsLoading(false);
            }
        }

        /*else {
            //axios complaints by this user + filter using search text
            try {
                var c = { emailId: em, query: searchText }
                const res = await axios.post(url + 'complaint/search', c);
                setList(res.data);

            }
            catch (e) {
                var l = [];
                setList(l);
            }
        }*/
    }



    const deleteComplaint = async (id) => {
        const res = await axios.delete(url + 'complaint/' + id);
        await searchFunction();
    }

    const getStatusColor = (status) => {
        const statusStyles = {
            PENDING: { color: "#FF4D4F", bg: "#ff4d4f33" },
            ONGOING: { color: "#1890FF", bg: "#1890ff33" },
            RESOLVED: { color: "#52C41A", bg: "#52c41a33" },
            IRRELEVANT: { color: "#aaa", bg: "#aaa3" },
        };
        const { color, bg } = statusStyles[status] || { color: "#ccc", bg: "#ccc3" };
        return (
            <span
                style={{
                    color,
                    backgroundColor: bg,
                    border: `1px solid ${color}`,
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "12px",
                    fontWeight: "600",
                    display: "inline-block",
                    marginTop: "8px",
                    textTransform: "uppercase",
                }}
            >
                {status}
            </span>
        );
    };

    const getFeedback = (c) => {
        if (c.status === "PENDING" || c.status === "IRRELEVANT") {
            return (<>
                <input type="button" value="Delete" onClick={() => {
                    deleteComplaint(c.id);
                }
                } />

                <input type="button" value="Edit" onClick={() => {
                    console.log("User Complaint : ", c);
                    go('/complaint', { state: { type: "edit", ...c, emailId: em } });
                }
                } />
                <p className="time">Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                })}</p>
            </>
            )
        }
        else if (c.status === "RESOLVED") {
            if (c.rating === null) {
                return (<>
                    <input type="button" value="Give Feedback" onClick={() => {
                        go('/complaint', { state: { type: "feedback", ...c, emailId: em } });
                    }
                    } />
                    <p className="time">Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}</p>
                    <p className="time">Resolved time : {new Date(c.resolvedAt).toLocaleString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}</p>
                </>
                );
            }
            else {
                return (
                    <>
                        <div>
                            Rating : {[...Array(5)].map((_, index) => (
                                <span key={index} style={{ color: index < c.rating ? "gold" : "gray", fontSize: "1.5rem" }}>
                                    ★
                                </span>
                            ))}
                        </div>

                        <p>Feedback : {c.feedback}</p>
                        <input type="button" value="Edit Feedback and Rating" onClick={() => {
                            go('/complaint', { state: { type: "feedback", ...c, emailId: em } });
                        }
                        } />
                        <p className="time">Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}</p>
                        <p className="time">Resolved time : {new Date(c.resolvedAt).toLocaleString("en-IN", {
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
        else {
            return (<><p className="time">Created time : {new Date(c.createdAt).toLocaleString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            })}</p></>)
        }
    }

    useEffect(()=>{
        function handleScroll()
        {
            if(isLoading||!hasMore){
                return;
            }

            if(window.innerHeight + window.scrollY >= document.body.offsetHeight -100)
            {
                setPage(prevPage=>prevPage+1);
            }
        }
        window.addEventListener('scroll',handleScroll);
        return ()=>{window.removeEventListener('scroll', handleScroll)}
    }, [isLoading, hasMore])
    useEffect(() => { fetchuser() }, [em]);
    useEffect(() => { searchFunction() }, [searchText, filter, em, page]);
    useEffect(() => {
        setList([]);
        setPage(0);
        setHasMore(true);
    }, [searchText, filter, em]);

    return (
        <>
            <div className="user-header">
                <h1>Welcome {userdata.name}</h1>
                <input type="button" value="Log Out" onClick={() => {
                    localStorage.removeItem('emailId');
                    go('/');
                }
                } />
            </div>
            <div className="controls">
                <input type="text" placeholder="Search Complaints...." name="searchbar" onChange={(e) => {
                    setSearch(e.target.value);
                }
                } />
                <input type="button" value="Create new Complaint" onClick={() => { go('/complaint', { state: { emailId: userdata.emailId, type: "create" } }) }} />

                <select className="select" onChange={(e) => {
                    setFilter(e.target.value);
                }}>
                    <option value="All">All</option>
                    <option value="PENDING">Pending</option>
                    <option value="ONGOING">Ongoing</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="IRRELEVANT">Irrelevant</option>
                </select>
            </div>
            <div className="complaintList">
                {list.filter((c) => filter === "All" || filter === c.status).map((c) => {
                    return (
                        <div className="complaint" key={c.id}>
                            <p>Room : {c.block}-{c.roomNo}</p>
                            <p>Category : {c.category}</p>
                            <p className="desc">{c.complaintDescription}</p>
                            {getStatusColor(c.status)}
                            {getFeedback(c)}
                        </div>
                    )
                })}
                {isLoading && <p>Loading...</p>}
                {!hasMore && <p>No more complaints</p>}
            </div>

        </>
    )
}
export default User;