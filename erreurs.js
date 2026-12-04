/* Surveillance légère (lien en bio, appel, Élévation) : toute erreur de la page est enregistrée dans alex_errors,
   puis remontée dans l'appli d'Ali (écran Santé du site). Pas de cookie, pas de suivi d'audience ici. */
(function(){
  if(location.protocol==="file:"||location.hostname==="localhost")return;
  var URL="https://phqfpqzrpdfvpewkvqdh.supabase.co/rest/v1/alex_errors",KEY="sb_publishable_W-z46a0Mhkojf2X8YkTJ8A_QJNKWmHA",sent=0,seen={};
  var BRUIT=/MetaMask|chrome-extension:|moz-extension:|safari-extension:|^Script error\.?$|ResizeObserver loop/i;
  function report(kind,msg,detail){
    try{
      msg=String(msg||"erreur").slice(0,480);if(BRUIT.test(msg)||BRUIT.test(String(detail||"")))return;
      var k=kind+msg;if(sent>=5||seen[k])return;seen[k]=1;sent++;
      fetch(URL,{method:"POST",keepalive:true,headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json",Prefer:"return=minimal"},
        body:JSON.stringify({kind:kind,message:msg,page:location.pathname,detail:String(detail||"").slice(0,1900),ua:navigator.userAgent.slice(0,200)})}).catch(function(){});
    }catch(e){}
  }
  window.alexReport=window.alexReport||report;
  window.addEventListener("error",function(e){
    var t=e.target;
    if(t&&t!==window&&(t.src||t.href)){var fu=t.src||t.href;if(document.visibilityState==="hidden")return;
      fetch(fu,{method:"HEAD",cache:"no-store"}).then(function(r){if(r.status===404||r.status===410)report("ressource","Fichier introuvable : "+fu)}).catch(function(){});return}
    report("js",e.message,(e.filename||"")+":"+(e.lineno||"")+":"+(e.colno||""));
  },true);
  window.addEventListener("unhandledrejection",function(e){var r=e.reason;report("promesse",(r&&r.message)||r,(r&&r.stack)||"")});
  /* blocage par la sécurité de la page (CSP) = un service oublié dans la liste autorisée */
  document.addEventListener("securitypolicyviolation",function(e){report("csp","Bloqué par la sécurité : "+(e.blockedURI||"?"),e.violatedDirective||"")});
})();
