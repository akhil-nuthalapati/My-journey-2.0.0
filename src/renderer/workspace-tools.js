export function previewRepair(tasks,today,budget,spread){
  let date=new Date(today+"T12:00:00");const loads=new Map();
  const key=()=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
  for(const t of tasks)if(!t.done&&t.date>=today)loads.set(t.date,(loads.get(t.date)||0)+t.min);
  const moves=[],unplaced=[];
  const pending=tasks.filter(t=>!t.done&&t.date<today).sort((a,b)=>a.date.localeCompare(b.date));
  for(const t of pending){
    if(t.min>budget){unplaced.push(t.title);continue;}
    date=new Date(today+"T12:00:00");let placed=false;
    for(let i=0;i<7;i++,date.setDate(date.getDate()+1)){
      const d=key();if((loads.get(d)||0)+t.min>budget)continue;
      if(spread && moves.some(m=>m.to===d))continue;
      moves.push({id:t.id,title:t.title,from:t.date,to:d});loads.set(d,(loads.get(d)||0)+t.min);placed=true;break;
    }if(!placed)unplaced.push(t.title);
  }return {moves,unplaced};
}
export function mergeWorkspace(existing,incoming){
  const byId=(a,b)=>[...new Map([...b,...a].map(t=>[t.id,t])).values()];
  const out={...incoming,...existing};
  out.tasks=byId(existing.tasks,incoming.tasks);
  out.notes=[...new Set([existing.notes,incoming.notes].filter(Boolean))].join("\n\n");
  out.bookmarks=[...new Map([...incoming.bookmarks,...existing.bookmarks].map(x=>[x[1],x])).values()];
  for(const k of ["reviewed","problemWork","playgrounds","preferences"])out[k]={...incoming[k],...existing[k]};
  out.customLinks={};for(const k of new Set([...Object.keys(existing.customLinks||{}),...Object.keys(incoming.customLinks||{})]))out.customLinks[k]=[...new Map([...(incoming.customLinks?.[k]||[]),...(existing.customLinks?.[k]||[])].map(p=>[p.url,p])).values()];
  out.practice={...incoming.practice,...existing.practice,records:{...incoming.practice?.records,...existing.practice?.records}};
  out.studio={...incoming.studio,...existing.studio};
  for(const k of ["mistakes","projects","chats","mocks"])out.studio[k]=byId(existing.studio?.[k]||[],incoming.studio?.[k]||[]);
  for(const k of ["recall","mastery"])out.studio[k]={...incoming.studio?.[k],...existing.studio?.[k]};
  return out;
}
