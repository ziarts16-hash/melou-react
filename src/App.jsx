import React, {useEffect} from "react";
import Chrome from "./components/Chrome.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Shop from "./components/Shop.jsx";
import ShadeMatch from "./components/ShadeMatch.jsx";
import Looks from "./components/Looks.jsx";
import Routine from "./components/Routine.jsx";
import Footer from "./components/Footer.jsx";
import Overlays from "./components/Overlays.jsx";
let boot;
function initialize(){return boot ||= (async()=>{for(let i=0;i<3;i++){await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=`/legacy/${i}.js`;script.onload=resolve;script.onerror=reject;document.body.appendChild(script);});}})();}
export default function App(){useEffect(()=>{initialize().catch(console.error)},[]);return <><Chrome/><Header/><main><Hero/><Shop/><ShadeMatch/><Looks/><Routine/></main><Footer/><Overlays/></>}
