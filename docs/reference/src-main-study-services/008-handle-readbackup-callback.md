# handle(readBackup) callback

[Module](README.md) · [Source at line 27](../../../src/main/study-services.cjs#L27)

Open the selected JSON backup, guard size, record shapes and URLs, and return validated data for the preview.

**Inputs** No explicit parameters.

**Enclosing function** <code>install</code>

**Calls** <code>dialog.showOpenDialog</code>, <code>getWindow</code>, <code>fs.stat</code>, <code>Error</code>, <code>JSON.parse</code>, <code>fs.readFile</code>, <code>[1,2].includes</code>, <code>Array.isArray</code>, <code>data.tasks.every</code>, <code>/"(?:__proto__&#124;constructor&#124;prototype)"\s*:/.test</code>, <code>JSON.stringify</code>, <code>object</code> (additional operations appear in the source below).

**Return expressions** <code>null</code>, <code>data</code>

**Explicit errors** <code>Error("Backup exceeds 40 MiB.")</code>, <code>Error("This file is not a supported My Journey workspace.")</code>, <code>Error("Invalid backup keys.")</code>, <code>Error("Invalid workspace records. The current workspace has been preserved.")</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
async()=>{
    const {filePaths}=await dialog.showOpenDialog(getWindow(),{properties:["openFile"],filters:[{name:"My Journey backup",extensions:["json"]}]});
    if(!filePaths.length)return null;
    if((await fs.stat(filePaths[0])).size>40*1024*1024)throw Error("Backup exceeds 40 MiB.");
    const data=JSON.parse(await fs.readFile(filePaths[0],"utf8"));
    if(![1,2].includes(data?.version)||!Array.isArray(data.tasks)||!data.tasks.every(t=>typeof t?.id==="string"&&typeof t.title==="string"&&typeof t.track==="string"&&typeof t.done==="boolean"&&Number.isFinite(t.min)&&/^\d{4}-\d{2}-\d{2}$/.test(t.date))||typeof data.notes!=="string"||!Array.isArray(data.bookmarks))throw Error("This file is not a supported My Journey workspace.");
    if(/"(?:__proto__|constructor|prototype)"\s*:/.test(JSON.stringify(data)))throw Error("Invalid backup keys.");
    const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
    const text=v=>typeof v==="string";
    const guarded=(v,fn)=>v===undefined||fn(v);
    const mapOf=(v,fn)=>object(v)&&Object.values(v).every(fn);
    const http=v=>{try{return ["http:","https:"].includes(new URL(v).protocol);}catch{return false;}};
    const list=(v,fn)=>Array.isArray(v)&&v.every(fn);
    const item=r=>object(r)&&text(r.id);
    const records=data.studio||{};
    const valid=object(records)&&guarded(data.preferences,object)&&
      data.bookmarks.every(r=>Array.isArray(r)&&text(r[0])&&http(r[1]))&&
      guarded(data.reviewed,v=>mapOf(v,x=>typeof x==="boolean"))&&
      guarded(data.customLinks,v=>mapOf(v,arr=>list(arr,p=>object(p)&&http(p.url)&&text(p.title))))&&
      guarded(data.problemWork,v=>mapOf(v,r=>object(r)&&text(r.title))&&Object.keys(v).every(http))&&
      guarded(data.playgrounds,v=>mapOf(v,r=>object(r)&&["sql","java","cpp"].includes(r.lang)&&mapOf(r.scripts,text)))&&
      guarded(data.practice,v=>object(v)&&Number.isInteger(v.item)&&object(v.records))&&
      guarded(records.recall,v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.due)&&text(r.rating))&&Object.keys(v).every(http))&&
      guarded(records.mastery,v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.level)))&&
      guarded(records.mistakes,v=>list(v,r=>item(r)&&text(r.title)&&text(r.tag)&&text(r.text)&&text(r.route)))&&
      guarded(records.chats,v=>list(v,r=>item(r)&&text(r.title)&&list(r.messages,m=>object(m)&&text(m.content)&&["user","assistant"].includes(m.role))))&&
      guarded(records.mocks,v=>list(v,r=>item(r)&&Number.isInteger(r.exercise)&&Array.isArray(r.answers)&&text(r.role)))&&
      guarded(records.projects,v=>list(v,r=>item(r)&&text(r.title)&&text(r.evidence)&&(!r.artifact||text(r.artifact.name)&&(!r.artifact.image||/^data:image\/(?:png|jpeg);base64,/.test(r.artifact.image)))));
    if(!valid)throw Error("Invalid workspace records. The current workspace has been preserved.");
    return data;
  }
~~~
