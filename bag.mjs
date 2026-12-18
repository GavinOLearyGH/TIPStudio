/** TIPStudio local-only bag records. No network, accounts, or shared storage. */
export const BAG_KEY = "tipstudio.bag.v1";
export const CLUB_TYPES = Object.freeze(["Driver","Fairway wood","Hybrid","Iron","Wedge","Putter","Other"]);
export const FIELDS = Object.freeze({name:70,brand:70,shaft:70,flex:24,loft:24,lie:24,length:24,swingweight:24,grip:70,notes:600});
const clean=(value,limit)=>typeof value==="string"?value.trim().slice(0,limit):"";
export function normalizeClub(input,id){
 if(typeof id!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(id))throw Error("Invalid club record.");
 const type=String(input.type??"");
 if(!CLUB_TYPES.includes(type))throw Error("Select a club type.");
 const club={id,type};
 for(const [key,limit] of Object.entries(FIELDS))club[key]=clean(input[key],limit);
 if(!club.name)throw Error("Enter a club name.");
 return club;
}
export function parseBag(raw){
 if(raw===null||raw===undefined)return [];
 const data=JSON.parse(raw);
 if(data?.version!==1||!Array.isArray(data.clubs))throw Error("Bag records could not be read.");
 const ids=new Set();
 return data.clubs.map(c=>{
  if(!c||ids.has(c.id))throw Error("Bag records could not be read.");
  const value=normalizeClub(c,c.id);
  // Do not silently truncate or reinterpret a saved record.
  for(const k of Object.keys(value))if(c[k]!==value[k])throw Error("Bag record needs recovery.");
  ids.add(c.id);return value;
 });
}
export function readBag(storage){
 try{return {clubs:parseBag(storage.getItem(BAG_KEY)),error:null}}catch{return {clubs:[],error:"Your saved bag could not be read. Existing data has not been changed."}}
}
export function persistBag(storage,clubs){
 const raw=JSON.stringify({version:1,clubs});
 parseBag(raw);storage.setItem(BAG_KEY,raw);return clubs;
}
export function putClub(clubs,input,id){
 const club=normalizeClub(input,id),exists=clubs.some(c=>c.id===id);
 return exists?clubs.map(c=>c.id===id?club:c):[...clubs,club];
}
export function removeClub(clubs,id){return clubs.filter(c=>c.id!==id)}
export function newClubId(){return globalThis.crypto?.randomUUID?.()??"club-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)}
export function exportBag(clubs){return JSON.stringify({version:1,clubs},null,2)+"\n"}
