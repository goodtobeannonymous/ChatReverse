const allShots = Array.from({length:23}, (_,i) => `assets/screenshots/Screenshot_20261207-${["194628","194634","194648","194707","194730","194739","194743","194750","194801","194805","194838","194841","194844","194847","194850","194853","194857","194859","194902","194905","194912","194915","194918"][i]}.jpg`);
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
menu.addEventListener("click",()=>{
  const nav = document.querySelector(".nav-links");
  const opened = menu.getAttribute("aria-expanded")==="true";
  menu.setAttribute("aria-expanded",String(!opened));
  if(!opened){nav.classList.add("mobile-menu");}else{nav.classList.remove("mobile-menu");}
});
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>{
  document.querySelector(".nav-links").classList.remove("mobile-menu");
  menu.setAttribute("aria-expanded","false");
}));
const lightbox=document.getElementById("lightbox");
const lightboxImg=lightbox.querySelector("img");
const count=lightbox.querySelector(".lightbox-count");
let current=0;
function showShot(index){current=(index+allShots.length)%allShots.length;lightboxImg.src=allShots[current];count.textContent=`${current+1} / ${allShots.length}`;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");}
document.querySelectorAll(".gallery-item").forEach((item)=>item.addEventListener("click",()=>showShot(Number(item.dataset.index))));
document.getElementById("show-more").addEventListener("click",()=>showShot(0));
lightbox.querySelector(".lightbox-close").addEventListener("click",()=>{lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");});
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>showShot(current-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>showShot(current+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");}});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape"){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");}if(e.key==="ArrowLeft")showShot(current-1);if(e.key==="ArrowRight")showShot(current+1);});
