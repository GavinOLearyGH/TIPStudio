import {registry} from "./vendor/tipcore-0.4.0/registry/products.generated.mjs";
import {registryForHost} from "./vendor/tipcore-0.4.0/registry/preview-routing.mjs";
import {mountClubhouseHeader as mountProductHeader} from "./vendor/tipcore-clubhouse-0.2.0/menu.mjs";
export const STUDIO_MENU_IDS=Object.freeze([...registry.menuProductIds]);
export const studioRegistry=hostname=>registryForHost(registry,hostname);
export function mountStudioHeader(root,beforeNavigate){return mountProductHeader(root,{currentId:"tipstudio",homeHref:"#/home",registryData:studioRegistry(root.ownerDocument.location.hostname),beforeNavigate})}
