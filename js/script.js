/* ---- Configuration: update these when the apps and legal pages are live ---- */
var APP_LINKS = { ios: "https://apps.apple.com/", android: "https://play.google.com/" };
var CONTACT = { email: "support@fixaplex.ie", phone: "+353892756492", whatsapp: "+353892756492", endpoint: "" }; /* phone / whatsapp in international format, */ /* set the support email and the approved form endpoint */
var LEGAL = { privacy: "privacy.html", terms: "terms.html", cookies: "cookies.html" };
var SOCIAL = { facebook: "https://www.facebook.com/share/1FFH2k5hmc/?mibextid=wwXIfr", instagram: "https://www.instagram.com/fixaplexhomeservices?cplk=MTJpY3pkd2lzNno5NA%3D%3D&utm_source=qr", tiktok: "https://www.tiktok.com/@fixaplexhomeservices?_r=1&_t=ZN-9AiecXRqe8M", linkedin: "https://www.linkedin.com/company/fixaplex/" }; 

(function(){
 var ua = navigator.userAgent, isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1), isAndroid = /Android/.test(ua);
 function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
 /* Scroll animations: fade elements in as they scroll into view. */
 (function(){
  var groups=["main > section:not(.hero-bg) > .wrap > *","footer .wrap > *"];
  var nodes=[];groups.forEach(function(sel){$$(sel).forEach(function(n){nodes.push(n);});});
  /* grids, step lists, area chips and store badges animate card by card */
  $$(".grid > .card, .steps > li, .chips > li, .stores > a, .cols > div").forEach(function(n,i,arr){
   var idx=Array.prototype.indexOf.call(n.parentNode.children,n);n.style.setProperty("--d",Math.min(idx*90,360)+"ms");nodes.push(n);
  });
  /* skip the containers whose children animate individually */
  nodes=nodes.filter(function(n){return !(n.matches&&n.matches(".grid,.steps,.chips,.stores,.cols"));});
  var uniq=[];nodes.forEach(function(n){if(uniq.indexOf(n)<0)uniq.push(n);});
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){return;}
  uniq.forEach(function(n){n.classList.add("reveal");});
  var io=new IntersectionObserver(function(entries){
   entries.forEach(function(e){
    /* reveal when on screen, or already scrolled past (e.g. after jumping to an anchor lower down) */
    if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add("is-visible");io.unobserve(e.target);}
   });
  },{threshold:0.12,rootMargin:"0px 0px -6% 0px"});
  uniq.forEach(function(n){io.observe(n);});
 })();
 /* Mobile menu  */
 var nav=document.getElementById("nav"),btn=document.getElementById("menu");
 if(nav&&btn){
 var setMenu=function(o){nav.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.textContent=o?"✕":"☰";btn.setAttribute("aria-label",o?"Close menu":"Open menu");};
 btn.addEventListener("click",function(){setMenu(!nav.classList.contains("open"));});
 nav.addEventListener("click",function(e){if(e.target.tagName==="A")setMenu(false);});
 }
 $$(".store-ios").forEach(function(a){a.href=APP_LINKS.ios;a.rel="noopener";});
 $$(".store-android").forEach(function(a){a.href=APP_LINKS.android;a.rel="noopener";});
 /* On phones, primary download buttons go straight to the right store; on desktop they jump to the section showing both. */
 if(isIOS||isAndroid){$$("a.dl").forEach(function(a){a.href=isIOS?APP_LINKS.ios:APP_LINKS.android;if(a.dataset.event!=="professional_cta_click")a.dataset.event=isIOS?"app_download_ios_click":"app_download_android_click";});}
 var l=$$("[data-legal]");["privacy","terms","cookies"].forEach(function(k,i){if(l[i])l[i].href=LEGAL[k];});
 /* Support buttons in the FAQ: they link to the contact form until real details are set above. */
 var w=document.getElementById("a-wa");if(CONTACT.whatsapp&&w){w.href="https://wa.me/"+CONTACT.whatsapp.replace(/\D/g,"");w.target="_blank";w.rel="noopener";}
 var ac=document.getElementById("a-call");if(CONTACT.phone&&ac){ac.href="tel:"+CONTACT.phone.replace(/[^\d+]/g,"");}
  Object.keys(SOCIAL).forEach(function(k){var a=document.getElementById("s-"+k),u=(SOCIAL[k]||"").trim();if(a&&u){if(!/^https?:\/\//i.test(u))u="https://"+u.replace(/^\/+/,"");a.href=u;a.target="_blank";a.rel="noopener noreferrer";}});
 var am=document.getElementById("a-mail");if(CONTACT.email&&am){am.href="mailto:"+CONTACT.email;}
 var m=document.getElementById("mail");if(CONTACT.email&&m){m.href="mailto:"+CONTACT.email;m.textContent=CONTACT.email;}
 /* Analytics hook: pushes named events only; connect to the approved analytics setup. */
 window.dataLayer=window.dataLayer||[];
 document.addEventListener("click",function(e){var t=e.target.closest("[data-event]");if(t)window.dataLayer.push({event:t.dataset.event});});
 $$("details").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)window.dataLayer.push({event:"faq_open"});});});
 /* Open the collapsed FAQ / Contact section when a link or URL hash points to it. */
 function openHash(){var t=location.hash&&document.querySelector(location.hash+" details.faq-all");if(t)t.open=true;}
 document.addEventListener("click",function(e){var a=e.target.closest('a[href="#faq"],a[href="#contact"]');if(a){var d=document.querySelector(a.getAttribute("href")+" details.faq-all");if(d)d.open=true;}});
 window.addEventListener("hashchange",openHash);openHash();
 var cform=document.getElementById("cform");
 if(cform)cform.addEventListener("submit",function(e){
  e.preventDefault();var f=e.target,msg=document.getElementById("fmsg");
  if(f.website.value)return;
  if(!f.name.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)||!f.message.value.trim()){msg.textContent="Please enter your name, a valid email address and a message.";return;}
  if(!CONTACT.endpoint){msg.textContent="The contact form is not connected yet. Please email us instead.";return;}
  msg.textContent="Sending…";
  fetch(CONTACT.endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({name:f.name.value,email:f.email.value,type:f.type.value,message:f.message.value})})
   .then(function(r){if(!r.ok)throw 0;f.reset();msg.textContent="Thanks. Your message has been sent.";window.dataLayer.push({event:"contact_form_submit"});})
   .catch(function(){msg.textContent="Something went wrong. Please try again or email us.";});
 });
})();

(function(){
 if(!("IntersectionObserver" in window))return;
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var sel="main section .wrap > *:not(.grid):not(.steps):not(.chips), .grid > .card, .steps > li, .chips > li, footer .cols > div";
 var items=[].slice.call(document.querySelectorAll(sel));
 var vh=window.innerHeight||document.documentElement.clientHeight;
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(en.isIntersecting){en.target.classList.add("is-visible");io.unobserve(en.target);}
  });
 },{threshold:0,rootMargin:"0px 0px -8% 0px"});
 items.forEach(function(el){
  if(el.getBoundingClientRect().top<vh*0.92)return; /* already on screen at load: leave as is */
  var sib=el.parentElement?[].slice.call(el.parentElement.children).indexOf(el):0;
  var grouped=el.matches(".grid > .card, .steps > li, .chips > li, footer .cols > div");
  if(grouped)el.style.transitionDelay=Math.min(sib*90,360)+"ms";
  el.classList.add("reveal");
  io.observe(el);
 });
})();

