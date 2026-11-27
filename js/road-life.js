/** Authored roadside cues shared by the renderer, HUD and environmental mix. */
import {ROUTES,routeSection} from './routes.js';
export const ROAD_LIFE=Object.freeze({
 coast:[['PASEO',930,'laundry'],['FARO',2590,'birds'],['CALA',6720,'boat']],
 mountain:[['PUENTE',1090,'birds'],['MIRADOR',2690,'birds'],['LAGO',6420,'shelter']],
 vineyards:[['MASIA',930,'laundry'],['ALBA',3520,'market'],['MOLINO',7730,'birds']],
 carmelo:[['PLAZA',780,'market'],['MIRADOR',2210,'birds'],['CINE',5000,'lights']],
 mooncoast:[['PUERTO',720,'boat'],['FARO',2270,'lights'],['CALA',6030,'lights']],
 olivepass:[['MOLINOS',870,'birds'],['MIRADOR',4300,'birds'],['ALDEA',7160,'market']]
});
export function approachingLife(route,distance){return (ROAD_LIFE[route]||[]).find(([,at])=>at-distance>=0&&at-distance<=250)||null;}
export function soundscape(route,distance){
 const type=routeSection(route,distance)?.type||'';
 if(type==='tunnel')return 'tunnel';
 if(['village','plaza','cinema','harbor','station'].includes(type))return 'town';
 if(route==='coast'||route==='mooncoast')return 'sea';
 if(route==='mountain')return 'forest';
 if(route==='vineyards')return 'fields';
 return 'grove';
}
export function validateLife(){return Object.entries(ROAD_LIFE).every(([route,entries])=>ROUTES[route]&&entries.every(([,at])=>at>100&&at<ROUTES[route].length));}
