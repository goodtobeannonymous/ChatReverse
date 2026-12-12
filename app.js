const OWNER="goodtobeannonymous";
const REPO="ChatReverse";
const API=`https://api.github.com/repos/${OWNER}/${REPO}/releases`;
const fmt=value=>{
  const n=Number(value);
  return Number.isFinite(n)&&n>=0?Math.floor(n).toLocaleString():"0";
};
const date=value=>{
  if(!value)return "Date unavailable";
  const d=new Date(value);
  return Number.isNaN(d.getTime())?"Date unavailable":d.toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"});
};
const apks=release=>Array.isArray(release?.assets)
  ?release.assets.filter(asset=>asset&&typeof asset.name==="string"&&asset.name.toLowerCase().endsWith(".apk"))
  :[];
const trustedGitHubUrl=(value,type)=>{
  try{
    const url=new URL(value);
    if(url.protocol!=="https:"||url.username||url.password)return null;
    if(url.hostname==="github.com"){
      const prefix=`/${OWNER}/${REPO}/releases`;
      return (url.pathname===prefix||url.pathname.startsWith(prefix+"/"))?url.href:null;
    }
    if(type==="asset"&&["objects.githubusercontent.com","release-assets.githubusercontent.com"].includes(url.hostname))return url.href;
    return null;
  }catch{return null;}
};
async function load(){
  const status=document.getElementById("apiStatus");
  const byId=id=>document.getElementById(id);
  try{
    const response=await fetch(`${API}?per_page=100`,{
      method:"GET",mode:"cors",credentials:"omit",cache:"no-store",
      redirect:"error",referrerPolicy:"no-referrer",
      headers:{Accept:"application/vnd.github+json"}
    });
    if(!response.ok){
      throw new Error(response.status===404
        ?"Repository or releases not found. Confirm the repository is public."
        :`GitHub API error ${response.status}`);
    }
    const payload=await response.json();
    if(!Array.isArray(payload))throw new Error("Unexpected GitHub response.");
    const releases=payload.filter(release=>release&&release.draft!==true);
    if(!releases.length)throw new Error("No published releases found.");

    const latest=releases[0];
    const latestAssets=apks(latest);
    const countOf=assets=>assets.reduce((sum,asset)=>{
      const count=Number(asset.download_count);
      return sum+(Number.isFinite(count)&&count>0?count:0);
    },0);
    const latestCount=countOf(latestAssets);
    const total=releases.reduce((sum,release)=>sum+countOf(apks(release)),0);

    byId("version").textContent=String(latest.tag_name||latest.name||"Latest");
    byId("date").textContent="Released "+date(latest.published_at);
    byId("total").textContent=fmt(total);
    byId("latest").textContent=fmt(latestCount);

    const list=byId("releaseList");
    list.replaceChildren();
    releases.slice(0,8).forEach(release=>{
      const assets=apks(release);
      const row=document.createElement("div");
      row.className="release";
      const left=document.createElement("div");
      const name=document.createElement("strong");
      const subtitle=document.createElement("small");
      const right=document.createElement("div");
      const number=document.createElement("b");
      name.textContent=String(release.name||release.tag_name||"Release");
      subtitle.textContent=`${String(release.tag_name||"")} · ${date(release.published_at)} · ${assets.length} APK asset(s)`;
      left.append(name,subtitle);
      right.className="count";
      number.textContent=fmt(countOf(assets));
      right.append(number,document.createTextNode(" downloads"));
      row.append(left,right);
      list.append(row);
    });

    const chosen=latestAssets.find(asset=>/universal|release/i.test(asset.name))||latestAssets[0];
    const button=byId("downloadButton");
    const hero=byId("heroDownload");
    const apkUrl=chosen?trustedGitHubUrl(chosen.browser_download_url,"asset"):null;
    const releaseUrl=trustedGitHubUrl(latest.html_url,"release");
    if(chosen&&apkUrl){
      button.href=apkUrl;
      hero.href=apkUrl;
      const size=Number(chosen.size);
      byId("downloadMeta").textContent=`${String(latest.tag_name||latest.name||"Latest")} · ${chosen.name} · ${((Number.isFinite(size)&&size>0?size:0)/1048576).toFixed(1)} MB`;
    }else if(releaseUrl){
      button.href=releaseUrl;
      hero.href=releaseUrl;
      byId("downloadMeta").textContent="Open the official release page to view its files.";
    }else{
      throw new Error("GitHub returned an unexpected release link.");
    }
    byId("downloadDesc").textContent=`Download ChatReverse ${String(latest.tag_name||"")} for Android from the official GitHub release.`;
    status.textContent=`Live GitHub data · ${releases.length} published releases checked (maximum 100) · APK asset downloads only`;
    status.className="status";
  }catch(error){
    status.textContent="Live release statistics are temporarily unavailable. You can still open the official GitHub Releases page to download the app.";
    status.className="status error";
    byId("version").textContent="Unavailable";
    byId("date").textContent="Check GitHub Releases";
    byId("releaseList").replaceChildren();
  }
}
document.getElementById("year").textContent=new Date().getFullYear();
load();
// These listeners only discourage casual copying; browser tools and source access can bypass them.
document.addEventListener("contextmenu",event=>event.preventDefault());
document.addEventListener("copy",event=>event.preventDefault());
