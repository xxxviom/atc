(function(){
var $=function(i){return document.getElementById(i)},ib=$("ib");if(!ib)return;
var API="https://api.github.com/repos/xxxviom/atc/releases/tags/atc-latest",NK="upd_notify",CK="upd_last";
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
var local=null,remote=null;
function loadLocal(){return fetch("version.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){local=j.build;return local}).catch(function(){local=null})}
function showVer(){$("iv").textContent=local?("Версія: build "+local):"Версія: веб (оновлюється автоматично)"}
function check(){
 return fetch(API,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  var m=/build:\s*(\d+)/i.exec(j.body||""),a=(j.assets||[]).filter(function(x){return /\.apk$/i.test(x.name)})[0];
  remote={build:m?+m[1]:null,url:a?a.browser_download_url:null,date:j.published_at};
  var isNew=!!(remote.url&&remote.build&&local&&remote.build>local);
  return isNew}).then(function(n){ib.classList.toggle("nw",n);return n})
}
function render(n,manual){
 var st=$("ist"),dl=$("idl");st.hidden=false;
 if(!remote){st.textContent="Не вдалося перевірити (немає зʼєднання).";dl.hidden=true;return}
 if(n){st.textContent="Доступна нова версія"+(remote.build?" (build "+remote.build+")":"")+". Завантажте файл і відкрийте його, щоб встановити.";dl.href=remote.url;dl.hidden=false}
 else{st.textContent=local?"У вас остання версія.":"Для веб-версії оновлення не потрібні. Android-додаток можна завантажити нижче.";dl.hidden=!(remote.url&&!local);if(!dl.hidden)dl.href=remote.url}
}
function open(){$("ip").hidden=false;showVer();$("in").checked=ls(NK)!=="0";if(remote){render(ib.classList.contains("nw"))}}
function close(){$("ip").hidden=true}
ib.onclick=open;$("ix").onclick=close;$("ip").addEventListener("click",function(e){if(e.target===$("ip"))close()});
$("ic").onclick=function(){var s=$("ist");s.hidden=false;s.textContent="Перевіряю…";$("idl").hidden=true;
 check().then(function(n){render(n,1)},function(){remote=null;render(false,1)})};
$("in").onchange=function(){ls(NK,this.checked?"1":"0")};
function toast(t){var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + max(env(safe-area-inset-bottom,0px),var(--sab,0px)));z-index:65;max-width:86%;padding:11px 16px;border-radius:14px;background:#0f2a43;border:2px solid #f2f6fa;color:#fff;font:600 14px system-ui,sans-serif;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.5)";document.body.appendChild(d);setTimeout(function(){d.remove()},6000)}
loadLocal().then(function(){showVer();
 if(ls(NK)==="0")return;
 var last=+ls(CK)||0;if(Date.now()-last<6*3600*1000&&!ib.classList.contains("nw")&&last)return;
 ls(CK,String(Date.now()));
 setTimeout(function(){check().then(function(n){if(n)toast("Доступна нова версія застосунку — натисніть «i»")}).catch(function(){})},3500)});
})();
