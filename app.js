const OWNER="goodtobeannonymous",REPO="ChatReverse",API=`https://api.github.com/repos/${OWNER}/${REPO}/releases`;
const fmt=n=>Number(n||0).toLocaleString();
const date=s=>s?new Date(s).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):"Date unavailable";
const apks=r=>(r.assets||[]).filter(a=>typeof a.name==="string"&&a.name.toLowerCase().endsWith(".apk"));
const trustedGitHubUrl=value=>{try{const u=new URL(value);return u.protocol==="https:"&&["github.com","objects.githubusercontent.com","release-assets.githubusercontent.com"].includes(u.hostname)?u.href:null;}catch{return null;}};
async function load(){
 const status=document.getElementById("apiStatus");
 try{
  const res=await fetch(`${API}?per_page=100`,{method:"GET", mode:"cors", credentials:"omit", cache:"no-store", redirect:"error", referrerPolicy:"no-referrer", headers:{Accept:"application/vnd.github+json"}});
  if(!res.ok)throw Error(res.status===404?"Repository or releases not found. Confirm the repository is public.":`GitHub API error ${res.status}`);
  const all=await res.json(),rels=all.filter(r=>!r.draft);
  if(!rels.length)throw Error("No published releases found.");
  const top=rels[0],assets=apks(top),latestCount=assets.reduce((s,a)=>s+a.download_count,0);
  const total=rels.reduce((s,r)=>s+apks(r).reduce((x,a)=>x+a.download_count,0),0);
  document.getElementById("version").textContent=top.tag_name||top.name||"Latest";
  document.getElementById("date").textContent="Released "+date(top.published_at);
  document.getElementById("total").textContent=fmt(total);
  document.getElementById("latest").textContent=fmt(latestCount);
  const list=document.getElementById("releaseList");list.replaceChildren();
  rels.slice(0,8).forEach(r=>{
   const aa=apks(r),count=aa.reduce((s,a)=>s+a.download_count,0),row=document.createElement("div");row.className="release";
   const left=document.createElement("div"),name=document.createElement("strong"),sub=document.createElement("small"),right=document.createElement("div"),b=document.createElement("b");
   name.textContent=r.name||r.tag_name||"Release";sub.textContent=`${r.tag_name||""} · ${date(r.published_at)} · ${aa.length} APK asset(s)`;
   left.append(name,sub);right.className="count";b.textContent=fmt(count);right.append(b,document.createTextNode(" downloads"));row.append(left,right);list.append(row);
  });
  const chosen=assets.find(a=>/universal|release/i.test(a.name))||assets[0],btn=document.getElementById("downloadButton"),hero=document.getElementById("heroDownload");
  const apkUrl=chosen?trustedGitHubUrl(chosen.browser_download_url):null;
  const releaseUrl=trustedGitHubUrl(top.html_url);
  if(chosen&&apkUrl){btn.href=apkUrl;hero.href=apkUrl;document.getElementById("downloadMeta").textContent=`${top.tag_name||top.name} · ${chosen.name} · ${(chosen.size/1048576).toFixed(1)} MB`;}
  else if(releaseUrl){btn.href=releaseUrl;hero.href=releaseUrl;document.getElementById("downloadMeta").textContent="Open the official release page to view its files.";}
  else{throw Error("GitHub returned an unexpected release link.");}
  document.getElementById("downloadDesc").textContent=`Download ChatReverse ${top.tag_name||""} for Android from the official GitHub release.`;
  status.textContent=`Live GitHub data · ${rels.length} published releases checked · APK asset downloads only`;
 }catch(e){status.textContent="Live release statistics are temporarily unavailable. You can still open the official GitHub Releases page to download the app.";status.className="status error";document.getElementById("version").textContent="Unavailable";document.getElementById("date").textContent="Check GitHub Releases";document.getElementById("releaseList").replaceChildren();}
}
document.getElementById("year").textContent=new Date().getFullYear();load();
// Discourage casual copying; this is not a security boundary and cannot prevent source inspection.
document.addEventListener("contextmenu",event=>event.preventDefault());
document.addEventListener("copy",event=>{event.preventDefault();});
