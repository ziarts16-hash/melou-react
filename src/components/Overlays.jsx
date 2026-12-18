import React from "react";
export default function Overlays(){return <>
<dialog id={"drawer"} aria-labelledby={"drawerName"}><div className={"dbar"}><button data-act={"back"} id={"back"}>{"Back"}</button><span id={"drawerName"}></span><button className={"circle"} aria-label={"Close"} data-act={"close"}><svg><use href={"#close"}></use></svg></button></div><div id={"inside"}></div></dialog>
<output id={"notice"} role={"status"}></output>
</>;}
