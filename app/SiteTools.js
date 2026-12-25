"use client";import {useEffect,useState} from "react";import {supabase} from "../lib/supabase";
export default function SiteTools(){const [text,setText]=useState("");
useEffect(()=>{const sb=supabase();
sb.from("site_settings").select("value").eq("key","announcement").maybeSingle().then(({data})=>{if(data?.value)setText(data.value)});
try{if(!sessionStorage.getItem("was_visit")){sessionStorage.setItem("was_visit","1");sb.from("page_views").insert({path:location.pathname})}}catch(e){}},[]);
if(!text)return null;
return <div style={{background:"linear-gradient(90deg,#b45309,#f5c542,#b45309)",color:"#111",textAlign:"center",padding:"11px 18px",fontWeight:700,fontSize:15}}>📣 {text}</div>}
