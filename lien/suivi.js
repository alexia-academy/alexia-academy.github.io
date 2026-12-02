/* Suivi du lien en bio (anonyme, sans cookie) : visites et clics -> appli d'Ali (espace Alexia > Linktree).
   Réseau d'origine : chemin /instagram /tiktok /youtube /threads, sinon ?s=, sinon site d'où on arrive. */
(function(){
if(location.protocol==='file:')return;
var URL_='https://pcxwrktmspkeumwyqlji.supabase.co/rest/v1/rpc/lf_lien_track',KEY='sb_publishable_7x5l6JvUSfXUVvgmrz4G5A_YdZMUfRn';
var K=['instagram','tiktok','youtube','threads','x','snapchat','facebook'];
var q=new URLSearchParams(location.search),p=location.pathname.toLowerCase().split('/');
var ref='';try{ref=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(e){}
var src=q.get('s')||q.get('utm_source')||p.filter(function(x){return K.indexOf(x)>-1})[0]||'';
if(!src&&ref){var m={'instagram':'instagram','tiktok':'tiktok','youtube':'youtube','youtu.be':'youtube','threads':'threads','facebook':'facebook','fb.':'facebook','t.co':'x','twitter':'x','x.com':'x','snapchat':'snapchat'};
 for(var k in m){if(ref.indexOf(k)>-1){src=m[k];break}}}
src=src||'direct';
var vid='';try{vid=localStorage.getItem('lf_v');if(!vid){vid=(Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^a-z0-9]/g,'').slice(0,20);localStorage.setItem('lf_v',vid)}}catch(e){}
var page=p.filter(Boolean).join('/')||'accueil';
var ua=navigator.userAgent||'',tact=(navigator.maxTouchPoints||0)>1,W=window.innerWidth||0,H=window.innerHeight||0,SW=Math.min(screen.width||W,screen.height||H);
var genre=/iPad|Tablet/.test(ua)||(/Android/.test(ua)&&!/Mobile/.test(ua))||(/Macintosh/.test(ua)&&tact)?'tablette':/iPhone|iPod|Android|Mobi/.test(ua)?'telephone':(tact&&SW>=600&&SW<1100&&!/Windows/.test(ua)?'tablette':'ordinateur');
function send(type,cible){try{return fetch(URL_,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},
 body:JSON.stringify({type:type,source:src,cible:cible||'',visiteur:vid,page:page,ref:ref.indexOf('alexia-academy')>-1?'':ref,genre:genre,largeur:W||null,hauteur:H||null})}).catch(function(){})}catch(e){return Promise.resolve()}}
var dejaVu=false;try{var cle='lf_vu_'+page;if(sessionStorage.getItem(cle))dejaVu=true;else sessionStorage.setItem(cle,'1')}catch(e){}
if(!dejaVu)send('visite');
var NOM={ig:'instagram',tt:'tiktok',yt:'youtube',th:'threads'};
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 var c=a.getAttribute('data-c');if(!c){for(var k in NOM){if(a.classList.contains(k)){c='reseau-'+NOM[k];break}}}
 if(!c)c='autre';
 var neuf=a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0;
 if(neuf){send('clic',c);return}
 e.preventDefault();var h=a.href,fait=false,go=function(){if(!fait){fait=true;location.href=h}};
 send('clic',c).then(go);setTimeout(go,450);
},true);
})();
