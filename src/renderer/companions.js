// All geometry lives inside a small decorative viewport, outside the reading area.
const line=d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
const dot=(x,y,r=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor"/>'
const rect=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="none" stroke="currentColor"/>'
const words=(x,y,text)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" font-size="8">'+text+'</text>'
const chain=line('M14 52H151'),nodes=[26,82,138].map(x=>rect(x-7,45,14,14)).join('')
const tower=x=>line('M'+x+' 58l7-24 7 24m-11-9h9')
const terrain=line('M0 64Q36 35 67 58T120 52T170 54'), shelves=line('M3 68h44m12-8h46m11-10h46')
const scenes={
 ninja:[shelves,'ninja',line('m14 25 6 1m7-1 6-1'),'look','footprints'],
 steam:[line('M54 44h43v9q0 17-20 17T54 53zm44 3q19-3 8 10l-10 2M40 71h74'),'steam',words(0,18,'{   }'),'lean','braces'],
 leaf:[line('M2 67Q63 56 109 14m-57 37 1-17m26 3 16 2'),'leaf',line('M0 12q3-15 17-12Q15 13 0 12Z'),'bend','sprout'],
 cloud:[tower(8)+tower(72)+tower(133),'cloud',line('M0 12l6-10 6 10'),'antenna','packet'],
 fish:[terrain+line('M0 17q13-4 26 0t26 0t26 0t26 0t26 0'),'fish',line('m0 7q7-10 15 0l5-4v8l-5-4q-8 9-15 0'),'depth','shortcut'],
 gear:[nodes+words(14,72,'Ready')+words(67,72,'Running')+words(124,72,'Waiting'),'gear',rect(0,0,10,9),'queue','job'],
 gem:[nodes+chain,'gem',rect(1,1,12,12),'twist','object'],
 scale:[line('M16 18h120m-120 12h120m-120 12h120m-120 12h120m-90-43v50m27-50v50'),'scale',line('M0 1h35'),'guide','rows'],
 ticket:[nodes+chain+words(12,72,'Java')+words(131,72,'DB'),'ticket',rect(0,0,10,8),'rail','return'],
 ship:[line('M8 64V12h65l-53 9m43-8v23l-4 4-4-4M0 70q15-4 30 0t30 0t30 0t30 0'),'ship',rect(0,0,16,10),'crane','cargo'],
 ring:[nodes+line('M20 36q60-45 120 0'),'ring',dot(7,7,6),'orbit','replica'],
 bird:[terrain+words(10,74,'AZ · A')+words(126,74,'AZ · B'),'bird',line('M0 1q7-3 13 1q6-4 12-3'),'shadow','failover'],
 bolt:[chain+nodes+words(10,72,'Build')+words(70,72,'Test')+words(123,72,'Deploy'),'bolt',rect(0,0,9,9),'rail','gate'],
 pulse:[line('M2 20h38v8h31v9h46v8h34')+line('M0 60h28l5-12 6 18 6-28 7 22h108'),'pulse',rect(0,0,22,5),'sample','span'],
 block:[rect(12,15,43,23)+rect(100,36,46,26)+line('M55 27h25v21h20'),'block',line('m0 19 8-18 8 18m-12-6h9'),'compass','draft'],
 star:[line('M8 55l32-35 37 28 34-32 41 20')+[[8,55],[40,20],[77,48],[111,16],[152,36]].map(([x,y])=>dot(x,y)).join(''),'star',dot(4,4),'route','request'],
 devil:[line('M20 43h109M72 40l-8 28h18zM32 43l-9 14h18zm83 0-9 14h18z'),'devil',dot(4,4,4),'balance','weight'],
 book:[line('M10 60q28-10 61 0 36-11 75-3M14 65q30-9 57 0 39-9 72-3'),'book',line('M0 0v17l5-4 5 3V0'),'ribbon','ink'],
 seed:[terrain,'seed',dot(3,3),'bend','sprout']
}
const prism=[line('M0 48h45l22-23 27 27 27-19 44 4'),'gem',line('m0 14 8-14 8 14z'),'twist','beam']
const moves={look:[4,2,2],lean:[4,1,12],bend:[3,2,18],antenna:[32,0,26],depth:[42,16,0],queue:[53,0,0],twist:[9,1,28],guide:[0,17,0],rail:[52,0,0],crane:[21,8,0],orbit:[38,10,13],shadow:[44,3,-9],sample:[41,8,0],compass:[18,2,24],route:[45,13,0],balance:[31,2,10],ribbon:[18,4,13]};
export function illustration(key,shape,art){
 const [back,motif,detail,behavior,cue]=key==='Logical reasoning'?prism:scenes[shape];
 const pos={steam:[55,4],ninja:[52,24],ship:[91,26],devil:[30,3]}[shape]||[54,10];
 const detailPos={ninja:[pos[0],pos[1]],steam:[61,8],scale:[37,30],gear:[74,49],ticket:[73,47],ship:[50,37],bolt:[75,45],pulse:[60,29],devil:[79,39]}[shape]||[67,26];
 return '<svg class="habitat" viewBox="0 0 164 80" data-behavior="'+behavior+'" data-cue="'+cue+'"><g class="setting">'+back+'</g><g transform="translate('+pos+')"><g class="resident"><svg width="49" height="44" viewBox="0 0 56 48" fill="currentColor">'+art[motif]+'</svg></g></g><g transform="translate('+detailPos+')"><g class="sensor">'+detail+'</g></g><g class="eventmark">'+eventArt(cue)+'</g></svg>'
}
function eventArt(cue){
 switch(cue){
 case 'footprints':return dot(102,61,2)+dot(110,59,2)+dot(118,55,2);
 case 'braces':return words(89,23,'{  }');
 case 'sprout':return line('M88 42q0-13 12-15-1 12-12 15');
 case 'rows':return [0,1,2].map(i=>rect(113,42-i*7,18,4)).join('');
 case 'return':return dot(84,51,5);
 case 'packet':case 'request':case 'failover':case 'shortcut':case 'beam':return line('M12 51Q45 12 81 40T148 32');
 case 'cargo':return rect(107,40,13,9);
 case 'replica':return dot(122,35,5)+dot(105,32,5);
 case 'gate':return line('m133 50 4 5 10-13');
 case 'ink':return line('M32 53q16-5 36 0');
 case 'weight':return rect(104,44,10,10);
 case 'draft':return line('M55 22h28v21h23');
 case 'span':return rect(70,32,43,9);
 case 'job':return rect(133,48,8,8);
 default:return rect(114,39,13,13)
 }
}
let active,frame=0,settle,timer,point,hoverTarget;
function clear(){cancelAnimationFrame(frame);frame=0;clearTimeout(settle);clearTimeout(timer);hoverTarget=null;if(active){active.classList.remove('attending','signal','settled');active.style.removeProperty('--dx');active.style.removeProperty('--dy');active.style.removeProperty('--angle')}}
export function bindScene(scene,enabled){if(active!==scene||enabled!==active?.enabled){clear();active=scene;scene.enabled=enabled}}
function notice(x,y,target){
 if(!active?.enabled||document.hidden)return;
 point=[x,y];active.classList.remove('settled');
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;const s=active.querySelector('.habitat');if(!s)return;const [dx,dy,angle]=moves[s.dataset.behavior];const nx=Math.max(-1,Math.min(1,point[0]/innerWidth*2-1)),ny=Math.max(-1,Math.min(1,point[1]/innerHeight*2-1));active.style.setProperty('--dx',dx*nx+'px');active.style.setProperty('--dy',dy*ny+'px');active.style.setProperty('--angle',angle*nx+'deg')});
 const row=target.closest('summary,.problem,.task,select,.track-head,button,article li');
 if(row!==hoverTarget){clearTimeout(timer);hoverTarget=row;active.classList.remove('attending');if(row)timer=setTimeout(()=>active?.classList.add('attending'),220)}
 clearTimeout(settle);settle=setTimeout(()=>active?.classList.add('settled'),2600)
}
document.addEventListener('pointermove',e=>notice(e.clientX,e.clientY,e.target),{passive:true});
document.addEventListener('focusin',e=>{const b=e.target.getBoundingClientRect();notice(b.x+b.width/2,b.y+b.height/2,e.target)});
document.addEventListener('visibilitychange',()=>{clear();if(document.hidden)active?.classList.add('settled')});
document.addEventListener('pointerout',e=>{if(!e.relatedTarget){clear();active?.classList.add('settled')}});
export function sceneSignal(){if(!active?.enabled)return;active.classList.remove('signal');void active.offsetWidth;active.classList.add('signal');clearTimeout(timer);timer=setTimeout(()=>active?.classList.remove('signal'),1500)}
