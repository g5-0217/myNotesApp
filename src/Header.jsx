import React,{useState,useEffect} from "react";
import {BiSun} from "react-icons/bi";
export function Header(){
    const [dark,setDark]=useState(false);

    useEffect(()=>{
        if (dark){
            document.body.style.backgroundColor="hsl(215,100%,50%)";
            document.body.style.color="#f1f1f1";
        }else{
             document.body.style.backgroundColor="black";
            document.body.style.color="skyblue";
        }
    },[dark]);
    function handleClick(){
        setDark(!dark);
    }
    return (
        <div 
        className="fx"
        style={{
            height:"4rem",
            justifyContent:"space-between",
            alignItems:"center",
          
        }}
        />
    )
}