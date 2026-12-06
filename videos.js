"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const catalogue=[{title:"Luciferium – Teaser officiel",description:"Découvrez l’univers de Luciferium.",src:"luciferium.mp4",poster:"poster.jpg",duration:"1:14"}];
 const root=document.getElementById("player"),list=document.getElementById("catalogue");
 let selected=0;
 catalogue.forEach((item,index)=>{
  const button=document.createElement("button");button.type="button";button.className="video-card";button.setAttribute("aria-pressed",String(index===selected));
  const img=document.createElement("img");img.src=item.poster;img.alt="";
  const label=document.createElement("span");label.textContent=item.title+" · "+item.duration;
  button.append(img,label);list.append(button);
  button.addEventListener("click",()=>{
   const api=root.nebulaPlayer;if(!api)return;
   const v=api.video;
   if(index!==selected){api.pause();v.src=item.src;v.poster=item.poster;v.setAttribute("aria-label",item.title);root.setAttribute("aria-label",item.title);selected=index;}
   else if(v.ended||Number.isFinite(v.duration)){v.currentTime=0;}
   document.getElementById("video-title").textContent=item.title;
   document.getElementById("video-description").textContent=item.description;
   [...list.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
   api.play();
  });
 });
});