/* Shows the Tools section. Uses copy(), esc() from app.js */
(function(){
 const g=document.getElementById("toolgrid");if(!g)return;
 g.innerHTML=TOOLS.map((t,i)=>`<article class="card"><div class="pv"><div class="stage">${t.html}</div><span class="free" style="background:var(--acc2)">${esc(t.kind)}</span></div><div class="info"><div class="cat">Example of the result</div><h3>${esc(t.name)}</h3><p>${esc(t.what)}</p><p class="tn"><b>How:</b> ${esc(t.how)}</p><p class="tn"><b>Needs:</b> ${esc(t.needs)}</p>${t.local?`<p class="tn ok">✔ Local copy in <code>${esc(t.local)}</code></p>`:""}<div class="getbtns"><button class="btn pri" data-tp="${i}">Copy install prompt</button><a class="btn ghost" href="${esc(t.repo)}" target="_blank" rel="noopener noreferrer">Open repo</a><a class="btn ghost" href="${VIDEO}&t=${t.t}s" target="_blank" rel="noopener noreferrer">In the video</a></div></div></article>`).join("");
 g.onclick=e=>{const b=e.target.closest("[data-tp]");if(b)copy(TOOLS[+b.dataset.tp].prompt,b)};
 document.getElementById("more").innerHTML=MORE.map(m=>`<a class="mini" href="${esc(m[1])}" target="_blank" rel="noopener noreferrer"><b>${esc(m[0])}</b><span>${esc(m[2])}</span></a>`).join("");
})();

(function(){
 const g=document.getElementById("toolgrid2");if(!g)return;
 g.innerHTML=TOOLS20.map((t,i)=>`<article class="card"><div class="pv"><div class="stage ${t.cls||""}">${t.html}</div><span class="free" style="background:var(--acc2)">${esc(t.kind)}</span></div><div class="info"><div class="cat">Example of the result</div><h3>${esc(t.name)}</h3><p>${esc(t.what)}</p><p class="tn"><b>Needs:</b> ${esc(t.needs)}</p><div class="getbtns"><button class="btn pri" data-t2="${i}">Copy install prompt</button><a class="btn ghost" href="${esc(t.repo)}" target="_blank" rel="noopener noreferrer">Open repo</a><a class="btn ghost" href="${VIDEO2}&t=${t.t}s" target="_blank" rel="noopener noreferrer">In the video</a></div></div></article>`).join("");
 g.onclick=e=>{const b=e.target.closest("[data-t2]");if(b)copy(TOOLS20[+b.dataset.t2].prompt,b)};
})();

(function(){
 const g=document.getElementById("toolgrid3");if(!g)return;
 g.innerHTML=TOOLS3.map((t,i)=>`<article class="card"><div class="pv"><div class="stage">${t.html}</div><span class="free" style="background:var(--acc2)">${esc(t.kind)}</span></div><div class="info"><div class="cat">Example of the result</div><h3>${esc(t.name)}</h3><p>${esc(t.what)}</p><p class="tn"><b>Needs:</b> ${esc(t.needs)}</p><div class="getbtns"><button class="btn pri" data-t3="${i}">Copy install prompt</button>${t.repo?`<a class="btn ghost" href="${esc(t.repo)}" target="_blank" rel="noopener noreferrer">Open repo</a>`:`<a class="btn ghost" href="${esc(t.site)}" target="_blank" rel="noopener noreferrer">Open page</a>`}${t.t?`<a class="btn ghost" href="${VIDEO3}&t=${t.t}s" target="_blank" rel="noopener noreferrer">In the video</a>`:`<a class="btn ghost" href="${esc(t.site)}" target="_blank" rel="noopener noreferrer">Website</a>`}</div></div></article>`).join("");
 g.onclick=e=>{const b=e.target.closest("[data-t3]");if(b)copy(TOOLS3[+b.dataset.t3].prompt,b)};
})();

(function(){
 const g=document.getElementById("toolgrid4");if(!g)return;
 g.innerHTML=TOOLS4.map((t,i)=>`<article class="card"><div class="pv"><div class="stage">${t.html}</div><span class="free" style="background:var(--acc2)">${esc(t.kind)}</span></div><div class="info"><div class="cat">Example of the result</div><h3>${esc(t.name)}</h3><p>${esc(t.what)}</p><p class="tn"><b>Needs:</b> ${esc(t.needs)}</p>${t.warn?`<p class="t4-warn">Use it only on videos you have the right to use.</p>`:""}<div class="getbtns"><button class="btn pri" data-t4="${i}">Copy install prompt</button><a class="btn ghost" href="${esc(t.repo||t.site)}" target="_blank" rel="noopener noreferrer">${t.repo?"Open repo":"Open page"}</a><a class="btn ghost" href="${VIDEO4}&t=${t.t}s" target="_blank" rel="noopener noreferrer">In the video</a></div></div></article>`).join("");
 g.onclick=e=>{const b=e.target.closest("[data-t4]");if(b)copy(TOOLS4[+b.dataset.t4].prompt,b)};
 document.getElementById("more4").innerHTML=MORE4.map(m=>`<a class="mini" href="${esc(m[1])}" target="_blank" rel="noopener noreferrer"><b>${esc(m[0])}</b><span>${esc(m[2])}</span></a>`).join("");
})();
