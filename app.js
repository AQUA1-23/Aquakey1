(() => {
 const button=document.getElementById("continueBtn"),status=document.getElementById("status");
 document.getElementById("year").textContent=new Date().getFullYear();
 button.addEventListener("click",()=>{
  let target; try{target=new URL(window.AQUA_CONFIG?.WEBSITE2_URL)}catch(_){}
  if(!target||target.protocol!=="https:"||target.hostname.endsWith(".example")){
   status.textContent="Portal setup is not complete yet. Please try again later.";return;
  }
  window.location.assign(target.href);
 });
})();
