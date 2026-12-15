const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const user=()=>ls.get("user",null),reports=()=>ls.get("reports",REPORTS),okMail=e=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
function msg(el,type,text){el.className="msg "+type;el.setAttribute("role",type=="error"?"alert":"status");el.textContent=(type=="error"?"Error: ":"Success: ")+text;el.hidden=false;el.focus()}
function applySettings(){const s=ls.get("settings",{size:"normal",hc:false,rm:false});document.body.dataset.size=s.size;document.body.classList.toggle("hc",s.hc);document.body.classList.toggle("rm",s.rm);return s}
function chrome(){const u=user(),cur=document.body.dataset.page+".html";
const nav=[["index.html","Home"],["map.html","Find route"],["places.html","Places"],["report.html","Report"],["help.html","Help"],[u?"dashboard.html":"login.html",u?"My account":"Log in"]];
document.body.insertAdjacentHTML("afterbegin",`<a class="skip" href="#main">Skip to main content</a><header><div class="bar"><a class="logo" href="index.html">CampusEase</a><nav aria-label="Main"><ul>${nav.map(([h,t])=>`<li><a href="${h}"${h==cur?' aria-current="page"':""}>${t}</a></li>`).join("")}</ul></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><p>CampusEase: campus navigation for every student.</p><p><a href="about.html">About and pricing</a><a href="saved.html">Saved routes</a><a href="settings.html">Accessibility settings</a><a href="admin.html">Admin</a></p><p>&copy; 2026 CampusEase</p></footer>`)}
const P={};
P.login=()=>{const q=new URLSearchParams(location.search),m=$("#msg");
if(q.get("need"))msg(m,"error","Please log in to use that page.");if(q.get("out"))msg(m,"success","You have logged out.");
$("#f").onsubmit=e=>{e.preventDefault();const em=$("#email").value.trim().toLowerCase(),pw=$("#pw").value;
if(!em)return msg(m,"error","Enter your email address.");if(!okMail(em))return msg(m,"error","Enter a valid email, like name@campus.edu.");if(!pw)return msg(m,"error","Enter your password.");
const u=[{email:"demo@campus.edu",pw:"Campus@123",name:"Demo Student"},...ls.get("users",[])].find(x=>x.email==em&&x.pw==pw);
if(!u)return msg(m,"error","Email or password is incorrect. Check both and try again.");
ls.set("user",{email:u.email,name:u.name});msg(m,"success","Login successful. Taking you to your dashboard...");setTimeout(()=>location.href="dashboard.html",900)}};
P.register=()=>{const m=$("#msg");$("#f").onsubmit=e=>{e.preventDefault();const name=$("#name").value.trim(),em=$("#email").value.trim().toLowerCase(),pw=$("#pw").value;
if(!name)return msg(m,"error","Enter your full name.");if(!okMail(em))return msg(m,"error","Enter a valid email, like name@campus.edu.");
if(pw.length<8||!/\d/.test(pw))return msg(m,"error","Password must be at least 8 characters and include a number.");if(pw!=$("#pw2").value)return msg(m,"error","The two passwords do not match.");
const users=ls.get("users",[]);if(users.some(u=>u.email==em))return msg(m,"error","This email is already registered. Please log in.");
users.push({name,email:em,pw,needs:[...document.querySelectorAll("input[name=need]:checked")].map(x=>x.value)});ls.set("users",users);
msg(m,"success","Account created. Taking you to the login page...");setTimeout(()=>location.href="login.html",1200)}};
P.dashboard=()=>{$("#hi").textContent="Welcome, "+user().name;const o=reports().filter(r=>r.status=="Open");
$("#alerts").innerHTML=o.length?o.map(r=>`<li class="card"><strong>${esc(r.type)}</strong> at ${esc(r.place)}. Status: ${r.status}.</li>`).join(""):"<li>No open alerts.</li>";
$("#out").onclick=e=>{e.preventDefault();ls.set("user",null);location.href="login.html?out=1"}};
P.map=()=>{const d=$("#dest"),m=$("#msg");PLACES.forEach(p=>d.add(new Option(p.name,p.id)));
$("#f").onsubmit=e=>{e.preventDefault();if(!d.value)return msg(m,"error","Choose a destination first.");location.href=`route.html?to=${d.value}&t=${$("input[name=t]:checked").value}`}};
P.route=()=>{const q=new URLSearchParams(location.search),p=PLACES.find(x=>x.id==q.get("to")),t=q.get("t")=="sh"?"sh":"sf",m=$("#msg");
if(!p){$("#h").textContent="Route not found";$("#save").hidden=true;return msg(m,"error","We could not find that destination. Please choose one again.")}
const r=ROUTES[p.id][t];$("#h").textContent="Route to "+p.name;$("#sum").textContent=(t=="sf"?"Step-free route":"Shortest route (may include stairs)")+", about "+r.mins+" minutes from the Main Gate.";
$("#steps").innerHTML=r.steps.map(s=>`<li>${esc(s)}</li>`).join("");
$("#save").onclick=()=>{if(!user())return msg(m,"error","Please log in to save routes.");const s=ls.get("saved",[]);
if(s.some(x=>x.id==p.id&&x.t==t))return msg(m,"error","This route is already saved.");s.push({id:p.id,t});ls.set("saved",s);msg(m,"success","Route saved. Find it under Saved routes.")}};
P.saved=()=>{const m=$("#msg"),draw=()=>{const s=ls.get("saved",[]);$("#list").innerHTML=s.length?s.map((x,i)=>{const p=PLACES.find(y=>y.id==x.id);
return `<li class="card"><h2>${esc(p.name)}</h2><p>${x.t=="sf"?"Step-free route":"Shortest route"}</p><a class="link" href="route.html?to=${x.id}&t=${x.t}">View steps</a><button class="link" data-i="${i}" aria-label="Remove route to ${esc(p.name)}">Remove</button></li>`}).join(""):"<li>You have no saved routes yet.</li>"};
draw();$("#list").onclick=e=>{const i=e.target.dataset.i;if(i===undefined||!confirm("Remove this saved route?"))return;const s=ls.get("saved",[]);s.splice(i,1);ls.set("saved",s);draw();msg(m,"success","Route removed.")}};
P.places=()=>{const ty=$("#ty");[...new Set(PLACES.map(p=>p.type))].forEach(t=>ty.add(new Option(t,t)));
const draw=()=>{const need=[...document.querySelectorAll("input[name=ft]:checked")].map(x=>x.value),r=PLACES.filter(p=>(!ty.value||p.type==ty.value)&&need.every(n=>p.f.includes(n)));
$("#count").textContent=r.length+(r.length==1?" place found":" places found");
$("#list").innerHTML=r.map(p=>`<li class="card"><h2>${esc(p.name)}</h2><p>${esc(p.type)}. ${esc(p.note)}</p>${p.f.map(f=>`<span class="badge">${FEAT[f]}</span>`).join("")}<p><a href="route.html?to=${p.id}&t=sf">Step-free route</a></p></li>`).join("")};
$("#flt").onchange=draw;draw()};
P.report=()=>{const m=$("#msg");PLACES.forEach(p=>$("#pl").add(new Option(p.name,p.name)));
$("#f").onsubmit=e=>{e.preventDefault();const ty=$("#ty").value,pl=$("#pl").value,d=$("#desc").value.trim();
if(!ty)return msg(m,"error","Choose the type of problem.");if(!pl)return msg(m,"error","Choose where the problem is.");if(d.length<10)return msg(m,"error","Describe the problem in at least 10 characters.");
const r=reports(),id="R-"+(101+r.length);r.push({id,type:ty,place:pl,desc:d,status:"Open",date:new Date().toISOString().slice(0,10)});ls.set("reports",r);e.target.reset();
msg(m,"success","Thank you. Your report "+id+" was sent to the disability office. We will update its status within one working day.")}};
P.admin=()=>{const m=$("#msg"),draw=()=>{$("#rows").innerHTML=reports().map((r,i)=>`<tr><td>${r.id}</td><td>${esc(r.type)}</td><td>${esc(r.place)}</td><td>${esc(r.desc)}</td><td>${r.status}</td><td>${r.status=="Open"?`<button class="link" data-a="res" data-i="${i}">Mark resolved</button>`:""}<button class="link" data-a="del" data-i="${i}">Delete</button></td></tr>`).join("")};
draw();$("#rows").onclick=e=>{const a=e.target.dataset.a;if(!a)return;const r=reports(),i=+e.target.dataset.i;
if(a=="del"){if(!confirm("Delete report "+r[i].id+"? This cannot be undone."))return;r.splice(i,1);msg(m,"success","Report deleted.")}else{r[i].status="Resolved";msg(m,"success","Report marked as resolved.")}
ls.set("reports",r);draw()}};
P.settings=()=>{const s=applySettings(),m=$("#msg");$("#size").value=s.size;$("#hc").checked=s.hc;$("#rm").checked=s.rm;
$("#f").onsubmit=e=>{e.preventDefault();ls.set("settings",{size:$("#size").value,hc:$("#hc").checked,rm:$("#rm").checked});applySettings();msg(m,"success","Settings saved and applied.")}};
P.help=()=>{const m=$("#msg");$("#f").onsubmit=e=>{e.preventDefault();const n=$("#name").value.trim(),em=$("#email").value.trim(),t=$("#text").value.trim();
if(!n)return msg(m,"error","Enter your name.");if(!okMail(em))return msg(m,"error","Enter a valid email address.");if(t.length<10)return msg(m,"error","Write a message of at least 10 characters.");
e.target.reset();msg(m,"success","Message sent. The disability office will reply to "+em+" within one working day.")}};
const pg=document.body.dataset.page;applySettings();chrome();
if(["dashboard","saved","report","admin"].includes(pg)&&!user())location.replace("login.html?need=1");else if(P[pg])P[pg]();
