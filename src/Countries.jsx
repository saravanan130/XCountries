import { useEffect, useState } from "react";
const Card = ({name, flag, abbr}) =>{
    return(
        <div 
        style={{display: "flex", 
            flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid black", borderRadius: "4px", gap: "4px", height:"200px", width:"200px", textAlign: "center" }}
        >
            <img src= {flag} alt= {abbr} style={{width:"75px", height:"75px" }} />
        <h2>{name}</h2>
        </div>
    );
}

const API = "https://xcountries-backend.azurewebsites.net/all"

export default function Countries(){
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch(API).then((res) => res.json()).then((jsonRes)=> setData(jsonRes)).catch((error)=> console.error("Error fetching data: ", error));
    })
    return<div style={{display: "flex", flexWrap: "wrap", gap: "10px"}}>
    {data.map(({name, flag, abbr}) => (<Card name = {name} flag={flag} abbr={abbr} key = {abbr}/>))}
    </div>
}