import {mountStudioHeader} from "./studio-menu.mjs?v=brand015";
import {BAG_KEY,CLUB_TYPES,FIELDS,readBag,persistBag,putClub,removeClub,newClubId,exportBag} from "./bag.mjs";
import {categories,sources,findCategory,findLesson,lessonsIn,searchLessons} from "./education.mjs?v=0.2B";
const main=document.getElementById("studio-main"),announcement=document.getElementById("announcement");
const getStorage=()=>window.localStorage;
let bag;
try{bag=readBag(getStorage())}catch{bag={clubs:[],error:"Device storage is unavailable. No changes have been made."}}
let currentHash="",dirty=false,initialRender=true;
const productHeader=mountStudioHeader(document.getElementById("studio-header"),()=>mayLeave());
const escape=(s="")=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const say=text=>{announcement.textContent=text};
const mayLeave=()=>!dirty||window.confirm("Leave this page without saving your draft?");
const homeLink='<a class="back-link" href="#/home">← Home</a>';
const bagLink='<a class="back-link" href="#/bag">← My Bag</a>';
const pageTitle=(name,copy)=>'<div class="page-title"><h1>'+escape(name)+'</h1><p class="muted">'+escape(copy)+'</p></div>';
// Decorative line icons; the visible link heading is its accessible name.
const tileIcons={
 understand:'<path d="M12 7v14M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v14h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3H3z"/>',
 bag:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',
 workshop:'<path d="m14 7 3 3-9 9a2.1 2.1 0 0 1-3-3l9-9ZM11 4l2-2 7 7-2 2-3-3-1-1-3-3ZM17 3l3 3"/>'
};
function tile(href,title,copy,icon,primary=false){
 return '<a class="tile destination'+(primary?' destination-primary':'')+'" href="'+href+'"><svg class="destination-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+tileIcons[icon]+'</svg><div><h2>'+escape(title)+'</h2><p>'+escape(copy)+'</p></div><span class="arrow" aria-hidden="true">›</span></a>';
}
function home(){
 const bagCopy=bag.error?"Review device storage":bag.clubs.length?bag.clubs.length+" saved club"+(bag.clubs.length===1?"":"s"):"Know the clubs you play.";
 return '<section class="home-intro"><h1>Know your equipment.</h1><p>Make better decisions about the clubs in your bag.</p></section>'+
 '<nav class="tile-list home-destinations" aria-label="Studio destinations">'+
 tile("#/understand","Understand","Explore equipment, specifications and fitting.","understand",true)+
 tile("#/bag","My Bag",bagCopy,"bag")+
 tile("#/workshop","The Workshop","Explore craftsmanship and custom work.","workshop")+'</nav>';
}
const SPEC_FIELDS=[["shaft","Shaft"],["flex","Flex"],["loft","Loft"],["lie","Lie"],["length","Length"],["swingweight","Swingweight"],["grip","Grip"]];
function clubCard(club){
 const specs=SPEC_FIELDS.filter(([key])=>club[key]);
 return '<article class="card club-card"><div class="club-title"><div><small>'+escape(club.type)+'</small><h2>'+escape(club.name)+'</h2>'+(club.brand?'<p class="muted">'+escape(club.brand)+'</p>':'')+'</div><a class="button-secondary" href="#/bag/edit/'+encodeURIComponent(club.id)+'" aria-label="Edit '+escape(club.name)+'">Edit</a></div>'+
 (specs.length?'<dl class="spec-grid">'+specs.map(([key,label])=>'<div><dt>'+label+'</dt><dd>'+escape(club[key])+'</dd></div>').join("")+'</dl>':'<p class="muted">No specifications recorded yet.</p>')+
 (club.notes?'<p class="club-notes">'+escape(club.notes)+'</p>':'')+'</article>';
}
function bagPage(){
 if(bag.error)return homeLink+pageTitle("My Bag","Your equipment, kept on this device.")+'<div class="card"><p role="alert" class="form-error">'+escape(bag.error)+'</p><button class="button-secondary" data-action="export-raw">Download existing data</button><p class="muted">Editing is disabled to protect your records.</p></div>';
 return homeLink+pageTitle("My Bag","Know the clubs you play.")+
 (bag.clubs.length?'<section class="card summary"><div><strong>'+bag.clubs.length+'</strong><small>Saved club'+(bag.clubs.length===1?"":"s")+'</small></div><a class="button" href="#/bag/new">Add club</a></section><div class="club-list">'+bag.clubs.map(clubCard).join("")+'</div><button class="button-secondary" data-action="export">Export My Bag</button>':'<section class="card"><h2>Start with one club.</h2><p class="muted">Record a club you already play. Add the details you know and fill in the rest later.</p><a class="button" href="#/bag/new">Add club</a></section>')+
 '<p class="notice">Saved on this device only. No account or online sync. Export a copy to keep a backup.</p>';
}
function input(club,key,label,placeholder="",required=false){
 return '<div class="field"><label for="field-'+key+'">'+label+(required?" (required)":"")+'</label><input id="field-'+key+'" name="'+key+'" type="text" maxlength="'+FIELDS[key]+'" value="'+escape(club[key]??"")+'" placeholder="'+escape(placeholder)+'"'+(required?" required":"")+'></div>';
}
function clubForm(existing){
 if(bag.error)return bagPage();
 const club=existing??{type:"Iron"};
 return bagLink+pageTitle(existing?"Edit club":"Add club","Record only the details you know.")+'<section class="card"><form id="club-form" data-id="'+escape(existing?.id??"")+'">'+
 '<fieldset><legend>Club details</legend><div class="field"><label for="club-type">Club type</label><select id="club-type" name="type">'+CLUB_TYPES.map(t=>'<option'+(club.type===t?" selected":"")+'>'+escape(t)+'</option>').join("")+'</select></div>'+
 input(club,"name","Club name","e.g. 7 iron",true)+input(club,"brand","Brand / model","Optional")+'</fieldset>'+
 '<fieldset><legend>Specifications</legend>'+input(club,"shaft","Shaft","Model or material")+
 '<div class="field-grid">'+input(club,"flex","Shaft flex","e.g. R")+input(club,"loft","Loft","Include units")+input(club,"lie","Lie","Include units")+input(club,"length","Length","Include units")+input(club,"swingweight","Swingweight","e.g. D2")+input(club,"grip","Grip","Model or size")+'</div></fieldset>'+
 '<div class="field"><label for="field-notes">Notes</label><textarea id="field-notes" name="notes" maxlength="600" placeholder="Feel, condition or work to discuss">'+escape(club.notes??"")+'</textarea></div>'+
 '<p id="form-error" class="form-error" role="alert" hidden></p><div class="actions"><button class="button" type="submit">Save club</button><a class="button-secondary" href="#/bag">Cancel</a></div>'+
 (existing?'<button type="button" class="button-danger" data-action="delete" data-id="'+escape(existing.id)+'">Remove club</button>':'')+'</form></section>';
}
const services=[
 ["Club building","Custom builds and rebuilds, reshafting, assembly and specification checks."],
 ["Equipment checks","Loft, lie, length, swingweight and club condition."],
 ["Repairs & restoration","Discuss repair, component replacement or restoration needs."],
 ["Personalisation","Grips, ferrules, finish and individual preferences."]
];
function workshop(){
 return homeLink+pageTitle("The Workshop","Explore the work you can discuss with the Studio.")+
 '<figure class="workshop-art"><img src="./assets/workshop-precision.svg" alt="Illustration of a club head, shaft, measuring caliper and specification sheet." width="1200" height="900"><figcaption>Workshop illustration</figcaption></figure>'+
 '<div class="tile-list">'+services.map(([name,copy])=>'<article class="card service-card"><h2>'+escape(name)+'</h2><p class="muted">'+escape(copy)+'</p><button class="button-secondary" data-action="choose-service" data-service="'+escape(name)+'">Enquire about '+escape(name.toLowerCase())+'</button></article>').join("")+'</div>'+
 '<section class="card" id="enquiry"><h2>Prepare an enquiry</h2><p class="muted">Describe the work you want to discuss. No appointment or price is confirmed here.</p>'+
 '<div class="field"><label for="enquiry-service">Type of work</label><select id="enquiry-service">'+services.map(([n])=>'<option>'+escape(n)+'</option>').join("")+'<option>General enquiry</option></select></div>'+
 '<div class="field"><label for="enquiry-notes">Details (optional)</label><textarea id="enquiry-notes" maxlength="600" placeholder="Tell us about the club or project."></textarea></div>'+
 '<a id="enquiry-link" class="button" href="mailto:theirishpar@gmail.com">Email the Studio</a><p class="muted">Opens your email app with a draft. Nothing is sent automatically.</p></section>';
}
let educationQuery="";
const understandLink='<a class="back-link" href="#/understand">← Understand</a>';
function educationRow(href,title,copy,meta="",heading="h2"){
 return '<a class="tile education-row" href="'+escape(href)+'"><div><'+heading+'>'+escape(title)+'</'+heading+'>'+ (meta?'<small class="education-meta">'+escape(meta)+'</small>':'')+'<p>'+escape(copy)+'</p></div><span class="arrow" aria-hidden="true">›</span></a>';
}
function lessonRow(l,withCategory=false){
 return educationRow("#/understand/lesson/"+l.id,l.title,l.description,withCategory?findCategory(l.category).title:"");
}
function categoryRows(){
 return '<nav class="tile-list education-categories" aria-label="Equipment education topics">'+categories.map(c=>educationRow("#/understand/"+c.id,c.title,c.description,lessonsIn(c.id).length+" lessons")).join("")+'</nav>';
}
function searchResults(){
 const query=educationQuery.trim();
 if(!query)return {status:"",markup:categoryRows()};
 const results=searchLessons(query);
 return {status:results.length+" lesson"+(results.length===1?"":"s")+" found.",markup:results.length?'<nav class="tile-list" aria-label="Search results">'+results.map(l=>lessonRow(l,true)).join("")+'</nav>':'<div class="card"><h2>No matching lessons</h2><p class="muted">Try a term such as loft, shaft, carry or grip.</p></div>'};
}
function understand(){
 const result=searchResults();
 return homeLink+pageTitle("Understand","Learn about the clubs you play.")+
 '<div class="field education-search"><label for="education-search">Search the library</label><div class="search-controls"><input type="search" id="education-search" maxlength="100" placeholder="e.g. loft, fitting, grip" value="'+escape(educationQuery)+'" autocomplete="off" aria-controls="education-results"><button class="button-secondary" type="button" data-action="clear-search"'+(educationQuery?'':' hidden')+'>Clear</button></div></div>'+
 '<p id="education-status" class="muted search-status" role="status" aria-live="polite" aria-atomic="true">'+escape(result.status)+'</p>'+
 '<div id="education-results">'+result.markup+'</div>'+
 '<p class="education-note">Use this library to understand equipment and ask better questions. It is not a personalised fitting recommendation.</p>';
}
function updateEducationSearch(){
 const input=document.getElementById("education-search");if(!input)return;
 educationQuery=input.value;
 const result=searchResults();
 document.getElementById("education-results").innerHTML=result.markup;
 document.getElementById("education-status").textContent=result.status;
 document.querySelector('[data-action="clear-search"]').hidden=!educationQuery;
}
function educationCategory(c){
 return understandLink+pageTitle(c.title,c.description)+
 '<nav class="tile-list" aria-label="'+escape(c.title)+' lessons">'+lessonsIn(c.id).map(l=>lessonRow(l)).join("")+'</nav>';
}
const lessonQuestions=["What is it?","Why does it matter?","How does it affect my golf?","What can I do?"];
function educationLesson(l){
 const c=findCategory(l.category),related=findLesson(l.related);
 return '<a class="back-link" href="#/understand/'+c.id+'">← '+escape(c.title)+'</a>'+pageTitle(l.title,l.description)+
 '<article class="card lesson-article" aria-label="Equipment lesson">'+l.sections.map((section,i)=>'<section class="lesson-section'+(i===3?' lesson-action':'')+'"><h2>'+lessonQuestions[i]+'</h2><p>'+escape(section)+'</p></section>').join("")+
 (l.action==="bag"?'<a class="button-secondary" href="#/bag">Open My Bag</a>':l.action==="workshop"?'<a class="button-secondary" href="#/workshop">Discuss your equipment</a>':'')+'</article>'+
 '<details class="lesson-references"><summary>References & further reading</summary><ul>'+l.refs.map(id=>'<li><a href="'+escape(sources[id].url)+'" target="_blank" rel="noopener noreferrer">'+escape(sources[id].title)+' <span class="visually-hidden">(opens in a new tab)</span></a></li>').join("")+'</ul></details>'+
 (related?'<div class="tile-list"><h2 class="related-heading">Related lesson</h2>'+educationRow("#/understand/lesson/"+related.id,related.title,related.description,"","h3")+'</div>':'')+
 '<a class="button-secondary" href="#/understand">Browse all topics</a>';
}
function updateEnquiry(){
 const sel=document.getElementById("enquiry-service"),notes=document.getElementById("enquiry-notes"),link=document.getElementById("enquiry-link");
 if(!sel||!notes||!link)return;
 const title="TIPStudio enquiry — "+sel.value;
 const body="Hello TIPStudio,\n\nI'd like to discuss "+sel.value.toLowerCase()+".\n\n"+notes.value.trim()+"\n\nThank you.";
 link.href="mailto:theirishpar@gmail.com?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(body);
}
function render(){
 let hash=location.hash;
 if(hash==="#studio-main")return;
 if(!hash.startsWith("#/"))hash="#/home";
 if(currentHash&&hash!==currentHash&&!mayLeave()){history.replaceState(null,"",currentHash);return}
 dirty=false;currentHash=hash;productHeader.close();
 if(hash==="#/home"){educationQuery="";main.innerHTML=home();}
 else if(hash==="#/bag")main.innerHTML=bagPage();
 else if(hash==="#/bag/new")main.innerHTML=clubForm(null);
 else if(hash.startsWith("#/bag/edit/")){
  const id=hash.slice("#/bag/edit/".length),club=bag.clubs.find(c=>c.id===id);
  main.innerHTML=club?clubForm(club):bagPage();
 }else if(hash==="#/workshop"){main.innerHTML=workshop();updateEnquiry()}
 else if(hash==="#/understand"||hash==="#/equipment")main.innerHTML=understand();
 else if(hash.startsWith("#/understand/lesson/")){const l=findLesson(hash.slice("#/understand/lesson/".length));main.innerHTML=l?educationLesson(l):understand();}
 else if(hash.startsWith("#/understand/")){const c=findCategory(hash.slice("#/understand/".length));main.innerHTML=c?educationCategory(c):understand();}
 else{history.replaceState(null,"","#/home");currentHash="#/home";main.innerHTML=home()}
 if(!initialRender){window.scrollTo(0,0);main.focus({preventScroll:true})}initialRender=false;
}
function write(clubs){
 try{const storage=getStorage(),latest=readBag(storage);if(latest.error||JSON.stringify(latest.clubs)!==JSON.stringify(bag.clubs))throw Error("Saved records changed in another session.");persistBag(storage,clubs);bag={clubs,error:null};return true}
 catch{const el=document.getElementById("form-error");if(el){el.textContent="Unable to save. Existing records are unchanged. Back up any draft details, then reload to check your saved bag.";el.hidden=false}else say("Unable to save on this device.");return false}
}
function saveFile(name,contents){
 const blob=new Blob([contents],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
main.addEventListener("input",event=>{
 if(event.target.closest("#club-form"))dirty=true;
 if(event.target.id==="education-search")updateEducationSearch();
 if(event.target.id==="enquiry-notes"||event.target.id==="enquiry-service"){updateEnquiry();dirty=!!document.getElementById("enquiry-notes").value.trim()}
});
main.addEventListener("change",event=>{if(event.target.closest("#club-form"))dirty=true;if(event.target.id==="enquiry-service")updateEnquiry()});
main.addEventListener("submit",event=>{
 if(event.target.id!=="club-form")return;event.preventDefault();
 const form=event.target,values=Object.fromEntries(new FormData(form)),id=form.dataset.id||newClubId();
 try{if(write(putClub(bag.clubs,values,id))){dirty=false;say("Club saved.");location.hash="#/bag"}}
 catch(e){const error=document.getElementById("form-error");error.textContent=e.message;error.hidden=false}
});
main.addEventListener("click",event=>{
 const button=event.target.closest("[data-action]");if(!button){if(event.target.closest("#enquiry-link"))dirty=false;return}
 switch(button.dataset.action){
 case "clear-search":{const input=document.getElementById("education-search");input.value="";input.focus();updateEducationSearch();break;}
 case "delete":{
  if(!window.confirm("Remove this club from your bag?"))return;
  if(write(removeClub(bag.clubs,button.dataset.id))){dirty=false;say("Club removed.");location.hash="#/bag"}break;
 }
 case "export":saveFile("TIPStudio-My-Bag.json",exportBag(bag.clubs));say("Bag export prepared.");break;
 case "export-raw":try{const raw=getStorage().getItem(BAG_KEY);if(raw!==null)saveFile("TIPStudio-Recovery.json",raw);else say("No saved data was found.")}catch{say("Device storage is unavailable.")}break;
 case "choose-service":document.getElementById("enquiry-service").value=button.dataset.service;updateEnquiry();document.getElementById("enquiry-service").focus();break;
 }
});
window.addEventListener("hashchange",render);
window.addEventListener("beforeunload",event=>{if(dirty){event.preventDefault();event.returnValue=""}});
render();
