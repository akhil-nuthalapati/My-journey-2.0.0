import {paintAtmosphere} from "./atmosphere.js";
import {illustration,bindScene} from "./companions.js";
// Each scene uses a small reusable vector motif. The CSS animates only the illustration.
const path=d=>'<path d="'+d+'"/>'
const art={
 cloud:path('M5 31Q0 21 12 20Q14 5 27 12Q40 4 45 20Q58 22 53 31Z'),
 fish:path('M4 23Q20 3 38 21L50 11V33L38 24Q19 42 4 23Z')+'<circle cx="14" cy="21" r="2" fill="var(--panel)"/>',
 leaf:path('M9 36Q3 9 46 5Q42 33 9 36ZM11 33L36 15'),
 steam:'<g fill="none" stroke="currentColor" stroke-width="2.5">'+path('M13 39C1 25 25 23 14 8M25 34C13 20 38 19 25 3M37 39C25 25 49 23 37 8')+'</g>',
 devil:path('M6 22L4 4L19 15Q27 12 34 15L47 4L45 24Q48 42 26 44Q5 42 6 22Z')+'<path d="m13 24 9 3m8 0 9-4" stroke="var(--panel)" stroke-width="3"/>',
 ninja:path('M4 43Q3 9 25 7Q47 9 48 43Z M41 18L54 10L50 22L56 25L43 25Z')+'<path d="M10 23Q25 17 42 23L39 29Q25 25 12 29Z" fill="var(--panel)"/><path d="m16 23 5 2m9 0 5-2" stroke="currentColor" stroke-width="2"/>',
 book:path('M4 9Q15 6 26 14Q39 7 51 9V35Q37 33 26 41Q15 33 4 35Z'),
 gear:'<g fill="none" stroke="currentColor" stroke-width="5"><circle cx="26" cy="24" r="11"/>'+path('M26 5V12M26 36V43M7 24H14M38 24H45M12 10L18 16M35 33L41 39M12 38L18 32M35 15L41 9')+'</g>',
 ship:path('M3 30H51L42 40H13ZM24 4V27H7ZM28 9L44 27H28Z'),
 star:path('M26 3L31 18L48 20L35 30L38 44L26 36L12 44L16 29L4 20L21 17Z'),
 block:path('M5 15L26 4L48 15L26 27ZM5 19L24 30V45L5 34ZM28 30L48 19V34L28 45Z'),
 ring:'<g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="26" cy="23" rx="24" ry="8" transform="rotate(-25 26 23)"/><circle cx="26" cy="23" r="12"/></g>',
 bolt:path('M32 2L9 26H23L18 44L44 18H30Z'),
 scale:'<g fill="none" stroke="currentColor" stroke-width="2">'+path('M26 5V39M12 40H40M6 12H46M12 13L5 27H19ZM40 13L33 27H47Z')+'</g>',
 gem:path('M3 17L13 6H41L51 17L27 43ZM7 18H46M15 8L26 39L38 8'),
 seed:path('M24 40V22Q4 23 4 7Q22 5 26 21Q29 6 48 6Q47 25 27 25V40Z'),
 pulse:'<path fill="none" stroke="currentColor" stroke-width="3" d="M0 26H13L18 16L24 36L30 6L36 26H53"/>',
 ticket:path('M5 10H49V18Q40 23 49 28V36H5V28Q14 23 5 18Z'),
 bird:path('M2 9Q16 10 25 23Q39 8 53 10Q36 17 26 33Q17 19 2 9Z')
};
// Display name, base surface, accent, motif and movement.
export const worlds={
 "Apache Kafka":["Event stream","⇉","#ead3e5","#683358","ticket","slide"],
 "Journey":["Woodland","𐄂","#edf2e5","#385538","seed","sway"],
 DSA:["Midnight dojo","◈","#11131a","#bde6d8","ninja","peek"],
 Java:["Coffee roastery","☕","#f1ddc7","#793923","steam","rise"],
 "Spring Boot":["Leaf canopy","❧","#dfefcc","#315c21","leaf","fall"],
 "Computer networks":["Open sky","☁","#cceafb","#12557b","cloud","drift"],
 DBMS:["Ocean archive","≈","#102b4b","#8fdfed","fish","swim"],
 "Operating systems":["Clockwork","⚙","#d3d9d9","#354948","gear","spin"],
 "Object-oriented programming":["Crystal workshop","◇","#f4dbf0","#782e6b","gem","tilt"],
 SQL:["Golden ledger","Σ","#f3e4ac","#674d05","scale","balance"],
 JDBC:["Copper express","⇄","#e6c9bd","#6b362c","ticket","slide"],
 Docker:["Harbor","⚓","#c2e9e7","#005957","ship","bob"],
 Kubernetes:["Orbital fleet","◎","#292449","#d4c5ff","ring","orbit"],
 "AWS cloud architecture":["Desert thermals","☀","#ffddb0","#843f0a","bird","glide"],
 "DevOps and CI/CD":["Voltage","ϟ","#243410","#d4f577","bolt","pulse"],
 "Observability and reliability":["Signal room","∿","#4a1520","#ffbac6","pulse","scan"],
 "Low-level design (LLD)":["Blueprint","▣","#d9def6","#39428b","block","build"],
 "High-level system design (HLD)":["Night observatory","✧","#192745","#ffdc8d","star","twinkle"],
 "Quantitative aptitude":["Red imp","∑","#f8d0c5","#8d261a","devil","balance"],
 "Verbal ability":["Lavender press","Aa","#e5d7f3","#5d337e","book","turn"],
 "Logical reasoning":["Amber prism","∴","#32243a","#f5bc74","gem","float"]
};
export function themeSettings(p){
 const options=Object.keys(worlds).map(key=>'<option '+(p.defaultTheme===key||(!p.defaultTheme&&key==='Journey')?'selected':'')+' value="'+key+'">'+key+' · '+worlds[key][0]+'</option>').join('');
 const [preview, mark, base, ink]=worlds[p.defaultTheme]||worlds.Journey;
 return '<div class="panel" style="background:'+base+';color:'+ink+'"><strong>'+mark+' '+preview+'</strong><p>Default theme preview</p></div><label><input type="checkbox" id="readingPreset" '+(p.readingPreset?'checked':'')+'>Pause motion while reading lessons and solutions</label><h3>Appearance</h3><label>Scene density<select id="sceneDensity">'+["sparse","balanced","full"].map(k=>'<option '+((p.sceneDensity||"full")===k?"selected":"")+'>'+k+'</option>').join("")+'</select></label><label>Scene scale<select id="sceneSize">'+['compact','large','panoramic'].map(k=>'<option value="'+k+'" '+((p.sceneSize||'large')===k?'selected':'')+'>'+k+'</option>').join('')+'</select></label><label>Theme behavior<select id="themeMode">'+[['follow','Follow subject · resume last theme'],['start','Follow subject · start with default'],['fixed','Always use default theme']].map(([k,t])=>'<option value="'+k+'" '+((p.themeMode||'follow')===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Default theme<select id="defaultTheme">'+options+'</select></label><label class="check"><input id="scenes" type="checkbox" '+(p.scenes!==false?'checked':'')+'>Show subject illustration</label>'+[['ambientLoop','Ambient scenery'],['reactive','React to pointer and keyboard focus']].map(([id,label])=>'<label class="check"><input type="checkbox" id="'+id+'" '+(p[id]!==false?'checked':'')+'>'+label+'</label>').join('')
}
export function paint(key,p){
 const b=document.body,[name,mark,base,ink,shape,motion]=worlds[key]||worlds.Journey;
 paintAtmosphere(key,shape,p);
 let scene=document.querySelector('.ambient');
 if(!scene){scene=document.createElement('div');scene.className='ambient';scene.setAttribute('aria-hidden','true');document.querySelector('aside small').before(scene)}
 if(b.dataset.world!==key){
 b.dataset.world=key;b.dataset.dark=parseInt(base.slice(1,3),16)<90?'yes':'no';
 b.style.setProperty('--base',base);b.style.setProperty('--ink',ink);
 scene.dataset.move=motion;scene.style.setProperty('--move',motion==='turn'?'turnPage':motion);
 scene.innerHTML='<div class="stage">'+illustration(key,shape,art)+(shape==='fish'?'<i class="bubbles">○ ◦ ○</i>':'')+'</div><span>'+mark+' &nbsp;'+name+'</span>'
 }
 scene.hidden=p.scenes===false;scene.dataset.loop=p.ambientLoop===false?"off":"on";scene.dataset.react=p.reactive===false?"off":"on";bindScene(scene,!scene.hidden && p.reactive!==false)
}
