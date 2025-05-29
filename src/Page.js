import { useState, useEffect} from "react";
import {url} from "./global.js";
import axios from "axios";



function Load(api)
{
    const[page,setPage]=useState(0);
    cont[list, setList] = useState([]);
    const fetchData = async(api)=>
    {
        const res = await axios.get(url+api+page);
    }
}