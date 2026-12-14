/* ===== CONFIG: edit these ===== */
var CFG={
 whatsapp:"https://chat.whatsapp.com/D8htzjaiRKaDjYppVSHAJp?mode=wwt",
 telegram:"https://t.me/flamingswordsministry",
 mwsDate:"2027-02-28T15:00:00+01:00",
 youtube:"https://www.youtube.com/embed/RFPAD8iS9l0?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&loop=1&playlist=RFPAD8iS9l0",
 mixlr:""
};

var MAND=[
["SOSBI","School of the Holy Spirit Bible Institute","Trains children, teenagers and youths in the Good News, with a divine focus on biblical terms as instructed by the Holy Spirit.","Four Saturdays every 3 months · 9–11 AM"],
["HGH","Holy Ghost Hub","A daily morning gathering to wait and pray in the Holy Spirit, to set up your day and command it before you step out.","Daily · 5:30 AM · 30 minutes"],
["HPC","Household Prayer Chamber","Our weekly online prayer hub, where households gather to pray together on WhatsApp and Mixlr Live.","Wed &amp; Thu · 9:00 PM"],
["MWS","Mega Worship Summit","A worship, praise and prayer atmosphere where the people of God gather to meet Him.","Every 3 months",1],
["Reaching the Needy","Reaching Out to the Needy","Showing God’s love to the less privileged through foodstuffs, scholarships and training, meeting both physical and spiritual needs.","Practical love in action"],
["Revamping Dead Assemblies","Revamping Dead Assemblies","Bringing fresh fire, prayer and purpose back to assemblies that have lost their life.","Restoring the local church"]];
var POD=[["Rising as a Giant","Flaming Swords Podcast",2412],["The Power of Household Prayer","Flaming Swords Podcast",1840],["Fighting From Victory","Flaming Swords Podcast",2105]];
var DEV=[["Day 1 · More Than a Conqueror","Romans 8:37",300],["Day 2 · Mind Renewed, Calling Secure","Daily devotional",280],["Day 3 · Command Your Day","Daily devotional",310]];
var HYM=[["Hymn title one","Hymnal",210],["Hymn title two","Hymnal",195],["Hymn title three","Hymnal",230]];
var POSTS=[["Why We Pray at 5:30 in the Morning","Holy Ghost Hub","Before the world speaks to you, let the Spirit speak. A morning altar changes how you walk through the day."],
["Fighting From Victory, Not For Victory","Teaching","The battle was won at the cross. See why a believer stands on triumph instead of begging for it."],
["The Household as a Prayer Chamber","Household Prayer","Every home can become a place where heaven meets earth. Learn how to start tonight."],
["Love You Can Touch","Reaching the Needy","Faith without works is dead. Stories from our food, scholarship and training outreaches."],
["Raising the Next Generation","SOSBI","Children and youths are not the church of tomorrow. They are carrying fire today."],
["When Delay and Distraction Come","Prayer","Bind the spirit of delay and keep your eyes on the assignment God gave you."]];
/* ===== helpers ===== */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("on")},2600)}
function mmss(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function ico(n){return'<svg><use href="#'+n+'"/></svg>'}
/* links */
$$("[data-wa]").forEach(function(a){a.addEventListener("click",function(e){if(CFG.whatsapp){a.href=CFG.whatsapp;a.target="_blank";a.rel="noopener"}else{e.preventDefault();toast("Add your WhatsApp invite link in the config.")}})});
$$("[data-tg]").forEach(function(a){a.addEventListener("click",function(e){if(CFG.telegram){a.href=CFG.telegram;a.target="_blank";a.rel="noopener"}else{e.preventDefault();toast("Add your Telegram link in the config.")}})});
/* embeds */
function embed(el,src,title){var f=document.createElement("iframe");f.src=src;f.title=title;f.allow="autoplay; encrypted-media; picture-in-picture";f.allowFullscreen=true;f.style.cssText="width:100%;height:100%;border:0;border-radius:20px";el.innerHTML="";el.style.border="0";el.style.padding="0";el.appendChild(f)}
if(CFG.youtube)embed($("#yt"),CFG.youtube,"YouTube Live stream");
if(CFG.mixlr){var m=$("#mx");m.style.height="140px";embed(m,CFG.mixlr,"Mixlr player")}
/* mandates */
$("#mg").innerHTML=MAND.map(function(m){return'<article class="card'+(m[4]?" feat":"")+'"><span class="ab">'+m[0]+'</span><h3>'+m[1]+'</h3><p>'+m[2]+'</p><div class="meta">'+m[3]+'</div></article>'}).join("");
/* blog */
$("#bg").innerHTML=POSTS.map(function(p){return'<article class="card post"><div class="img"><svg style="color:#E6C976"><use href="#flame"/></svg></div><div class="bd"><small>'+p[1]+'</small><h3>'+p[0]+'</h3><p>'+p[2]+'</p><a href="#blog" data-soon>Read article</a></div></article>'}).join("");
$$("[data-soon]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();toast("Article pages will open here once published.")})});
/* countdown */
function cd(){var el=$("#cd");if(!CFG.mwsDate){el.innerHTML='<div class="tbd">Next date announced in our WhatsApp community.</div>';return}
var d=new Date(CFG.mwsDate)-new Date();if(d<0){el.innerHTML='<div class="tbd">The summit is here. Join us live.</div>';return}
var s=d/1000,v=[[Math.floor(s/86400),"Days"],[Math.floor(s%86400/3600),"Hours"],[Math.floor(s%3600/60),"Min"],[Math.floor(s%60),"Sec"]];
el.innerHTML='<div class="cd">'+v.map(function(x){return"<div><b>"+x[0]+"</b><span>"+x[1]+"</span></div>"}).join("")+"</div>"}
cd();setInterval(cd,1000);
/* media */
var TABS=[["pod","Podcasts"],["dev","Daily Devotionals"],["hym","Daily Hymnals"]],cur=null,tab="pod",tm=null,aud=null,pos=0,playing=false;
function data(k){return{pod:POD,dev:DEV,hym:HYM}[k]}
function drawTabs(){$("#tabs").innerHTML=TABS.map(function(t){return'<button role="tab" data-k="'+t[0]+'" aria-selected="'+(t[0]==tab)+'">'+t[1]+"</button>"}).join("");
$$("#tabs button").forEach(function(b){b.onclick=function(){tab=b.dataset.k;drawTabs();drawPanel(1)}})}
function drawPanel(a){$("#panel").className=a?"fresh":"";var h="";
if(tab=="dev")h+='<div class="txt" style="margin-bottom:28px"><h3>Today’s devotional</h3><cite>Romans 8:37 (KJV)</cite><p>“Nay, in all these things we are more than conquerors through him that loved us.”</p><p style="margin-top:16px;font-size:1.1rem;font-family:var(--sans);color:var(--mut)">Write today’s reflection here. Keep it short enough to read in under a minute, and close with a prayer.</p></div>';
if(tab=="hym")h+='<div class="txt" style="margin-bottom:28px"><h3>Hymn title</h3><cite>Add the author and source</cite><p>Paste the hymn text here, one verse per paragraph. Use hymns you have the right to publish.</p></div>';
h+='<div class="list">'+data(tab).map(function(t,i){var on=cur&&cur.k==tab&&cur.i==i;return'<div class="row'+(on?" cur":"")+'"><button class="ic" data-i="'+i+'" aria-label="Play '+t[0]+'">'+ico(on&&playing?"pause":"play")+'</button><div class="t"><b>'+t[0]+"</b><small>"+t[1]+" · "+mmss(t[2])+"</small></div></div>"}).join("")+"</div>";
$("#panel").innerHTML=h;$$("#panel .ic").forEach(function(b){b.onclick=function(){select(tab,+b.dataset.i)}})}
function select(k,i){if(cur&&cur.k==k&&cur.i==i){toggle();return}stop();cur={k:k,i:i,t:data(k)[i]};pos=0;drawPlayer();toggle()}
function stop(){clearInterval(tm);playing=false;if(aud){aud.pause();aud=null}}
function toggle(){if(!cur)return;playing=!playing;clearInterval(tm);
if(playing){tm=setInterval(function(){pos+=1;if(pos>=cur.t[2]){pos=0;playing=false;clearInterval(tm)}upd()},1000)}
upd();drawPanel()}
function drawPlayer(){var p=$("#player");p.hidden=false;p.innerHTML='<button class="pp" id="pp" aria-label="Play or pause"></button><div><small>Now playing <span class="eq"><i></i><i></i><i></i><i></i></span></small><h3>'+cur.t[0]+'</h3><div class="bar" id="bar"><i id="fill"></i></div><div class="tm"><span id="t1">0:00</span><span>'+mmss(cur.t[2])+"</span></div></div>";
$("#pp").onclick=toggle;$("#bar").onclick=function(e){var r=this.getBoundingClientRect();pos=(e.clientX-r.left)/r.width*cur.t[2];upd()};upd()}
function upd(){if(!cur)return;$("#player").classList.toggle("pl",playing);var pp=$("#pp");if(pp)pp.innerHTML=ico(playing?"pause":"play");$("#fill").style.width=(pos/cur.t[2]*100)+"%";$("#t1").textContent=mmss(pos)}
$("#dl").innerHTML=POD.concat(DEV,HYM).map(function(t){return'<div class="row"><div class="t"><b>'+t[0]+"</b><small>MP3 · "+t[1]+'</small></div><button class="ic" data-dl aria-label="Download '+t[0]+'">'+ico("dn")+"</button></div>"}).join("");
$$("[data-dl]").forEach(function(b){b.onclick=function(){toast("Link this button to your MP3 file to enable the download.")}});
drawTabs();drawPanel();
/* ===== animation ===== */
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function split(el){var t=el.textContent.trim();el.setAttribute("aria-label",t);el.innerHTML=t.split(/\s+/).map(function(w,i){return'<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w+"</span></span> "}).join("")}
$$("h1,h2,.quote p").forEach(split);
$$(".card,#dl .row,.rhy>div,.ev,.mx,.frame,.tabs,.dl h3,.dl>p,.lead,.ctas,.sub,.side>*,.tag").forEach(function(e,i){e.classList.add("rv");e.style.setProperty("--d",((i%3)*.12)+"s")});
$(".sub").style.setProperty("--d",".55s");$(".ctas").style.setProperty("--d",".75s");
var rn=["SOSBI","HGH","HPC","MWS","Reaching the Needy","Revamping Dead Assemblies"],u="<div>"+rn.map(function(n){return"<span>"+n+'</span><svg><use href="#flame"/></svg>'}).join("")+"</div>";
$("#rib").innerHTML='<div class="trk">'+u+u+"</div>";
var em=$("#em");for(var k=0;k<18;k++){var b=document.createElement("i");b.className="em";b.style.cssText="--x:"+Math.random()*100+"%;--dx:"+(Math.random()*120-60)+"px;--t:"+(5+Math.random()*6)+"s;--dl:"+(-Math.random()*8)+"s;width:"+(3+Math.random()*5)+"px;height:"+(3+Math.random()*5)+"px";em.appendChild(b)}
var PX=$$("[data-speed]"),tk=false;
function par(){if(RM)return;var vh=innerHeight;PX.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(!r.height||r.bottom<0||r.top>vh)return;e.style.transform="translate3d(0,"+((r.top+r.height/2-vh/2)*-e.dataset.speed)+"px,0)"})}
function sc(){var m=document.documentElement.scrollHeight-innerHeight;$("#prog").style.width=(m>0?scrollY/m*100:0)+"%";if(!tk){tk=true;requestAnimationFrame(function(){par();tk=false})}}
addEventListener("scroll",sc,{passive:true});addEventListener("resize",sc);
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -5% 0px"});
function replay(v){$$("#v-"+v+" .rv,#v-"+v+" h1,#v-"+v+" h2,#v-"+v+" .quote p,#v-"+v+" .rv-img").forEach(function(e){e.classList.remove("in");io.unobserve(e);io.observe(e)});sc()}
/* router */
var first=true;
function route(){var v=(location.hash||"#home").slice(1);if(!$("#v-"+v))v="home";
if(first||RM){swap(v);first=false}else{var c=$("#cur");c.classList.remove("go");void c.offsetWidth;c.classList.add("go");setTimeout(function(){swap(v)},420)}}
function swap(v){
$$(".view").forEach(function(e){e.classList.toggle("on",e.id=="v-"+v)});
$$(".links a").forEach(function(a){a.classList.toggle("on",a.dataset.v==v)});
$("#links").classList.remove("open");$("#tog").setAttribute("aria-expanded","false");window.scrollTo({top:0,behavior:"instant"});replay(v)}
window.addEventListener("hashchange",route);route();
$("#tog").onclick=function(){var o=$("#links").classList.toggle("open");this.setAttribute("aria-expanded",o)};
