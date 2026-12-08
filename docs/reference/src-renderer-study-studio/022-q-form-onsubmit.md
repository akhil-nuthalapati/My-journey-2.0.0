# q("form").onsubmit

[Module](README.md) · [Source at line 39](../../../src/renderer/study-studio.js#L39)

Implements q("form").onsubmit in draw.

**Inputs** <code>e</code>

**Enclosing function** <code>draw</code>

**Calls** <code>e.preventDefault</code>, <code>f.get</code>, <code>crypto.randomUUID</code>, <code>q</code>, <code>["image/png","image/jpeg"].includes</code>, <code>file.text</code>, <code>s.projects.push</code>, <code>save</code>, <code>draw</code>

**Assignments** <code>q("[data-file-error]").textContent</code>, <code>project.artifact</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
async e=>{
        e.preventDefault();const f=new FormData(e.target),file=f.get("artifact"),project={id:crypto.randomUUID(),title:f.get("title"),evidence:f.get("evidence")};
        if(file?.size){
          if(file.size>1048576){q("[data-file-error]").textContent="Choose a file under 1 MiB.";return;}
          if(["image/png","image/jpeg"].includes(file.type)){
            const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});
            project.artifact={name:file.name,image:data};
          }else project.artifact={name:file.name,text:await file.text()};
        }
        s.projects.push(project);await save();draw();
      }
~~~
