// Phase 5A local projection only. The canonical TIPCore registry remains immutable.
import {registry as canonical} from "./vendor/tipcore-0.1.2/registry/products.generated.mjs";
import {registryForHost} from "./vendor/tipcore-0.1.2/registry/preview-routing.mjs";
import {mountProductHeader} from "./vendor/tipcore-0.1.2/components/product-menu/product-menu.mjs";
export const STUDIO_MENU_IDS = Object.freeze(["tipdaily","tipwars","tipdots","tipstudio","tipcoach","tip7","tip9"]);
export function studioRegistry(hostname){
 const projected={...canonical,products:canonical.products.map(p=>{
   if(p.id==="tipstudio")return {...p,name:"TIPStudio",descriptor:"Build the Bag",status:"product-preview",productionUrl:null,previewUrl:"https://gavinolearygh.github.io/TIPStudio/"};
   return p.id===canonical.brand.homeId||STUDIO_MENU_IDS.includes(p.id)?p:{...p,visible:false};
 })};
 return registryForHost(projected,hostname);
}
export function mountStudioHeader(root,beforeNavigate){
 const data=studioRegistry(root.ownerDocument.location.hostname);
 const header=mountProductHeader(root,{currentId:"tipstudio",homeHref:"#/home",registryData:data,beforeNavigate});
 // Core 0.1.2 retains the required master-brand record; Phase 5A does not expose it as an eighth product.
 const home=data.products.find(p=>p.id===data.brand.homeId);
 const homeUrl=home.productionUrl??home.previewUrl;
 const homeEntry=[...header.header.querySelectorAll(".tip-product-nav__link")].find(e=>e.getAttribute("href")===homeUrl);
 homeEntry?.remove();
 return header;
}
