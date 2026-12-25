/* Motion Market: browse, search, save and get animations. Plain JavaScript, no internet needed. */
const ICONS={Text:"🔤",Titles:"🎬",Transitions:"🔀",Callouts:"👉",Numbers:"🔢",Social:"👍",Background:"🌈",Camera:"🎥",Styles:"🎨",Captions:"💬",Layouts:"🧩",Effects:"✨","My finds":"⭐"};
let MINE=[];try{MINE=JSON.parse(localStorage.getItem("mgl-mine")||"[]")}catch(e){}
let SAVED=[];try{SAVED=JSON.parse(localStorage.getItem("mm-saved")||"[]")}catch(e){}
const S={c:null,m:null,q:"",sort:"def",onlySaved:false};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function promptFor(it){
 const z=ZTXT[it.pos]||it.posText||"[say where on the screen]";
 const det=(it.details||[]).map(d=>"- "+d+": [your answer]").join("\n");
 return `Make a "${it.name}" motion graphic for my video.

What it looks like: ${it.desc}
Where in the frame: ${z}
How long: about ${it.len}
Use it when: ${it.when}

Please ask me for anything missing. These are the details I should give you:
${det}

Make it for: [my editor, for example CapCut, Premiere, After Effects, DaVinci, or "a transparent video I can drop on top"]
Video size and speed: [for example 1920x1080, 30 fps]${it.url?`\n\nI saw this in: ${it.url}${it.time?" at "+it.time:""}`:""}`;
}
function codeFor(it){
 return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(it.name)}</title>
<!-- ${esc(it.name)}: ${esc(it.desc)} -->
<!-- Open this file in a browser to see the animation. Use screen recording to capture it, or give it to Claude to rebuild it for your editor. -->
<style>
${PREVIEW_CSS}
body{margin:0;background:#0e1015;display:grid;place-items:center;min-height:100vh}
.wrapper{width:min(960px,96vw)}
</style></head><body>
<div class="wrapper"><div class="stage ${it.cls}">${it.html}</div></div>
</body></html>
`;
}
function mapHTML(pos){const z=ZONES[pos]||ZONES.center;return `<div class="map"><i style="left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%"></i></div>`}
function allItems(){return MINE.map(x=>({...x,mine:1,id:"m-"+x.name})).concat(ITEMS)}
function stageFor(it){
 if(it.mine)return `<div class="stage"><div class="mine c"><div><b>${esc(it.name)}</b><small>${esc(it.time?("From video at "+it.time):"From a video you studied")}</small></div></div></div>`;
 return `<div class="stage ${it.cls}">${it.html}</div>`}

function catList(){return CATS.concat(MINE.length?["My finds"]:[])}
function catOf(it){return it.mine?"My finds":it.cat}
function tiles(){
 const all=allItems();
 $("tiles").innerHTML=`<button class="tile" data-c="" aria-pressed="${S.c===null}"><i>✨</i><b>All</b><small>${all.length} items</small></button>`+
  catList().map(c=>`<button class="tile" data-c="${esc(c)}" aria-pressed="${S.c===c}"><i>${ICONS[c]||"•"}</i><b>${esc(c)}</b><small>${all.filter(x=>catOf(x)===c).length} items</small></button>`).join("");
}
function whenOpts(){
 $("when").innerHTML=`<option value="">Any time</option>`+MOMENTS.map(m=>`<option>${esc(m)}</option>`).join("");
 $("when").value=S.m||"";
}
function savedCount(){$("savedN").textContent=SAVED.length}
function saveSaved(){try{localStorage.setItem("mm-saved",JSON.stringify(SAVED))}catch(e){}savedCount()}

function render(){
 const q=S.q.toLowerCase().trim();
 let list=allItems().filter(it=>(!S.m||(it.moments||[]).includes(S.m))&&(!S.c||catOf(it)===S.c)&&(!S.onlySaved||SAVED.includes(it.id))&&(!q||[it.name,it.cat,it.desc,it.when,(it.moments||[]).join(" ")].join(" ").toLowerCase().includes(q)));
 if(S.sort==="az")list=list.slice().sort((a,b)=>a.name.localeCompare(b.name));
 $("count").textContent=(S.onlySaved?"My list: ":"")+list.length+" item"+(list.length==1?"":"s");
 $("grid").innerHTML=list.length?list.map(it=>`<article class="card"><div class="pv" data-get="${esc(it.id)}">${stageFor(it)}<span class="free">FREE</span></div><button class="heart" data-save="${esc(it.id)}" aria-pressed="${SAVED.includes(it.id)}" title="Add to my list">${SAVED.includes(it.id)?"♥":"♡"}</button><div class="info"><div class="cat">${it.mine?"My finds · ":""}${esc(it.cat)}</div><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p><button class="btn pri get" data-get="${esc(it.id)}">Get</button></div></article>`).join(""):`<div class="empty">${S.onlySaved?"Your list is empty. Press the heart on any item to add it.":"Nothing found. Try another word or clear the filters."}</div>`;
 const sb=$("savedbar");sb.hidden=!SAVED.length;$("savedtxt").textContent=SAVED.length+" saved";
 $("navSaved").style.borderColor=S.onlySaved?"var(--acc)":"";
 tiles();
}

/* ---- helpers: copy and download ---- */
async function copy(t,btn){
 try{await navigator.clipboard.writeText(t);if(btn){const o=btn.textContent;btn.classList.add("ok");btn.textContent="Copied ✓";setTimeout(()=>{btn.classList.remove("ok");btn.textContent=o},1400)}}
 catch(e){$("dtxt").textContent=t;$("dlg").showModal()}}
function download(name,text,type){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:type||"text/plain"}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

/* ---- Get dialog ---- */
function openGet(id){
 const it=allItems().find(x=>x.id===id);if(!it)return;
 $("getBody").innerHTML=`${stageFor(it)}<div class="cat">${esc(it.cat)}${it.mine?" · My finds":""}</div><h2>${esc(it.name)}</h2><p>${esc(it.desc)}</p><p><b>Use it:</b> ${esc(it.when)}</p>
 <div class="meta">${mapHTML(it.pos)}<small>Where: ${esc((ZTXT[it.pos]||it.pos||"").split(" (")[0])}<br>Length: ${esc(it.len)}</small></div>
 <b>Details to tell Claude or your editor:</b><ul>${(it.details||[]).map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
 ${it.url?`<p class="src">Source: ${esc(it.url)}</p>`:""}
 <div class="getbtns">
  <button class="btn pri" id="gP">Copy prompt for Claude</button>
  <button class="btn ghost" id="gT">Download prompt (.txt)</button>
  ${it.mine?"":`<button class="btn ghost" id="gC">Copy code</button><button class="btn ghost" id="gD">Download animation (.html)</button>`}
  <button class="btn ghost" id="gS">${SAVED.includes(it.id)?"♥ In my list":"♡ Add to my list"}</button>
 </div>
 <p class="hint">${it.mine?"This one came from a video. Use the prompt to get Claude to make it.":"The .html file opens in any browser and shows the animation. Screen-record it, or give it to Claude to rebuild for CapCut, Premiere or After Effects."}</p>`;
 $("gP").onclick=e=>copy(promptFor(it),e.target);
 $("gT").onclick=()=>download(slug(it.name)+"-prompt.txt",promptFor(it));
 if(!it.mine){$("gC").onclick=e=>copy(codeFor(it),e.target);$("gD").onclick=()=>download(slug(it.name)+".html",codeFor(it),"text/html")}
 $("gS").onclick=e=>{toggleSave(it.id);e.target.textContent=SAVED.includes(it.id)?"♥ In my list":"♡ Add to my list"};
 $("get").showModal();
}
function toggleSave(id){SAVED=SAVED.includes(id)?SAVED.filter(x=>x!==id):SAVED.concat(id);saveSaved();render()}

/* ---- events ---- */
$("grid").onclick=e=>{
 const h=e.target.closest("[data-save]");if(h){toggleSave(h.dataset.save);return}
 const g=e.target.closest("[data-get]");if(g)openGet(g.dataset.get)};
$("tiles").onclick=e=>{const t=e.target.closest(".tile");if(!t)return;S.c=t.dataset.c||null;S.onlySaved=false;render()};
$("q").oninput=e=>{S.q=e.target.value;render()};
$("q").onkeydown=e=>{if(e.key==="Enter")$("browse").scrollIntoView({behavior:"smooth"})};
$("go").onclick=()=>$("browse").scrollIntoView({behavior:"smooth"});
$("when").onchange=e=>{S.m=e.target.value||null;render()};
$("sort").onchange=e=>{S.sort=e.target.value;render()};
$("pause").onclick=e=>{const p=document.body.classList.toggle("paused");e.target.setAttribute("aria-pressed",p);e.target.textContent=p?"▶ Play previews":"⏸ Pause previews"};
$("navSaved").onclick=()=>{S.onlySaved=!S.onlySaved;render();$("browse").scrollIntoView({behavior:"smooth"})};
$("navBrowse").onclick=()=>{S.onlySaved=false;render()};
$("home").onclick=e=>{e.preventDefault();S.c=S.m=null;S.q="";S.onlySaved=false;$("q").value="";whenOpts();render();scrollTo({top:0,behavior:"smooth"})};
$("getX").onclick=()=>$("get").close();
$("dlgX").onclick=()=>$("dlg").close();
["get","dlg"].forEach(i=>$(i).addEventListener("click",e=>{if(e.target===$(i))$(i).close()}));
$("dlList").onclick=()=>{
 const its=allItems().filter(x=>SAVED.includes(x.id));
 download("my-list-prompts.txt",its.map(it=>"=== "+it.name+" ===\n"+promptFor(it)).join("\n\n\n"))};
$("clrList").onclick=()=>{SAVED=[];S.onlySaved=false;saveSaved();render()};

/* ---- add from a video ---- */
const ANALYZE=`Here is a YouTube video whose EDITING STYLE I like: [paste the video link here]

Study how it is edited, not what it is about. Go through the video step by step (look at a frame every 1 to 2 seconds, and at every cut). Find:
1. Every motion graphic: text animations, lower thirds, callouts, counters, subscribe prompts, backgrounds.
2. Every transition and camera move (zooms, shakes, wipes, flashes).
3. The pacing: average shot length, cuts per minute, and how the first 5 seconds hook the viewer.
4. The art style (cartoon, isometric, flat, pixel, comic, paper cut, etc.), if there is a clear one.
5. Small tricks: sound effects on cuts, text placed behind the speaker, speed ramps, captions style.

For each one, give: a name, the time it appears, where in the frame, how long, how it moves (start, middle, end), layers, speed and easing, and the details I must give you to recreate it.

Then return everything as JSON so I can paste it into my Motion Market ("My finds"). Use this format, one object per item:
[{"name":"","cat":"Text | Titles | Transitions | Callouts | Numbers | Social | Background | Camera | Styles | Captions | Layouts | Effects","moments":["Start of video"],"pos":"center | lower-left | lower-center | top | full | corner | top-corner | behind | point","len":"2 seconds","desc":"what it looks like, in simple words","when":"when to use it","details":["detail I must give to recreate it"],"time":"0:42","url":"the video link"}]

If you cannot open the link, tell me, and I will upload the video file instead.`;
function analyzeText(){
 const l=$("vlink").value.trim();
 if(l&&!/^https?:\/\//i.test(l)){$("vmsg").textContent="That does not look like a link. It should start with https://";return null}
 $("vmsg").textContent=l?"":"No link yet. You can add it in the brackets later.";
 return l?ANALYZE.replace("[paste the video link here]",l):ANALYZE}
$("cpA").onclick=e=>{const t=analyzeText();if(t)copy(t,e.target)};
$("showA").onclick=()=>{const t=analyzeText();if(t){$("dtxt").textContent=t;$("dlg").showModal()}};
$("add").onclick=()=>{
 const m=$("impmsg");let d;
 try{d=JSON.parse($("imp").value.trim().replace(/^```(json)?|```$/g,""))}catch(e){m.textContent="That is not valid JSON. Paste exactly what Claude sent.";return}
 if(!Array.isArray(d))d=[d];
 const ok=d.filter(x=>x&&typeof x.name==="string"&&x.name).map(x=>({name:x.name.slice(0,80),cat:CATS.includes(x.cat)?x.cat:"Text",moments:(x.moments||[]).filter(y=>MOMENTS.includes(y)),pos:ZONES[x.pos]?x.pos:"center",len:String(x.len||"a few seconds").slice(0,40),desc:String(x.desc||"").slice(0,400),when:String(x.when||"").slice(0,300),details:(Array.isArray(x.details)?x.details:[]).map(String).slice(0,10),time:String(x.time||"").slice(0,12),url:/^https?:\/\//.test(x.url||"")?String(x.url).slice(0,120):""}));
 if(!ok.length){m.textContent="No items found in that text.";return}
 MINE=MINE.filter(a=>!ok.some(b=>b.name===a.name)).concat(ok);
 try{localStorage.setItem("mgl-mine",JSON.stringify(MINE))}catch(e){}
 $("imp").value="";m.textContent=ok.length+" added. Open the 'My finds' category.";render()};
$("clr").onclick=()=>{MINE=[];try{localStorage.removeItem("mgl-mine")}catch(e){}if(S.c==="My finds")S.c=null;render();$("impmsg").textContent="Cleared."};

whenOpts();savedCount();render();
