# draw

[Module](README.md) · [Source at line 17](../../../src/renderer/playground.js#L17)

Coordinates <code>labs.map((l,i)=&gt;'&lt;option value="'+i+'"&gt;'+l.name+'&lt;/option&gt;').join</code>, <code>labs.map</code>, <code>document.createElement</code>, <code>form.querySelector("[data-source]").before</code> inside playground.

**Inputs** No explicit parameters.

**Enclosing function** <code>playground</code>

**Calls** <code>labs.map((l,i)=&gt;'&lt;option value="'+i+'"&gt;'+l.name+'&lt;/option&gt;').join</code>, <code>labs.map</code>, <code>document.createElement</code>, <code>form.querySelector("[data-source]").before</code>, <code>form.querySelector</code>

**Assignments** <code>form.innerHTML</code>, <code>copy.textContent</code>, <code>copy.onclick</code>, <code>source.value</code>, <code>source.oninput</code>, <code>select.value</code>, <code>select.onchange</code>, <code>exercise.value</code>, <code>exercise.onchange</code>, <code>stdin.value</code>, <code>stdin.oninput</code>, <code>form.querySelector("[data-run]").onclick</code> (additional operations appear in the source below).

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
function draw(){
    const sql=record.lang==="sql",lab=labs[record.lab||0];
    form.innerHTML='<h2>Playground</h2><div class="row"><label>Language<select data-lang><option value="sql">SQLite</option><option value="java">Java</option><option value="cpp">C++</option></select></label></div>'+
      (sql?'<label>Exercise<select data-lab>'+labs.map((l,i)=>'<option value="'+i+'">'+l.name+'</option>').join("")+'</select></label><p>'+lab.task+'</p><details><summary>Tables and seed data</summary><p>candidates(id, name): (1, Asha), (2, Noor), (3, Ravi), (4, Meera)</p><p>interviews(id, candidate_id, score): (1,1,80), (2,1,90), (3,2,70), (4,4,NULL)</p></details><small>Every run starts with a fresh interview database. Your script is saved.</small>':'<small>Use a complete Main class or C++ program. Execution uses WSL, bubblewrap and the selected compiler.</small>')+
      '<label>Source<textarea data-source spellcheck="false"></textarea></label>'+(sql?'':'<label>Standard input<textarea data-stdin></textarea></label>')+
      '<button data-run class="primary">Run '+(sql?'SQL':'program')+'</button> '+(sql||guide?'<button data-check>'+ (sql?'Check result':'Check binary search')+'</button>':'')+
      (!sql&&guide?'<p>Binary Search checks supply n and target on the first line, then n sorted integers. Print the matching zero-based index or -1.</p>':'')+'<div data-output role="status"></div>';
    const key=sql?"sql-"+(record.lab||0):record.lang;
    if(!sql&&url&&state.problemWork[url]?.attempt){
      const copy=document.createElement("button");copy.textContent="Copy saved attempt into editor";form.querySelector("[data-source]").before(copy);
      copy.onclick=()=>{if(source.value!==starters[record.lang]&&!confirm("Replace the current editor text with your saved attempt?"))return;source.value=state.problemWork[url].attempt;source.oninput();};
    }
    const source=form.querySelector("[data-source]");source.value=record.scripts[key]??(sql?"SELECT * FROM candidates;":starters[record.lang]);
    source.oninput=()=>{record.scripts[key]=source.value;save();};
    const select=form.querySelector("[data-lang]");select.value=record.lang;select.onchange=()=>{record.lang=select.value;save();draw();};
    const exercise=form.querySelector("[data-lab]");if(exercise){exercise.value=record.lab||0;exercise.onchange=()=>{record.lab=Number(exercise.value);save();draw();};}
    const stdin=form.querySelector("[data-stdin]");if(stdin){stdin.value=record.input??"hello";stdin.oninput=()=>{record.input=stdin.value;save();};}
    async function run(check){
      const output=form.querySelector("[data-output]");
      output.textContent="Running…";
      const controls=form.querySelectorAll("button,select");controls.forEach(b=>b.disabled=true);
      try{
        if(sql){
          const result=await new Promise((resolve,reject)=>{
            worker=new Worker(new URL("./sql-worker.js",import.meta.url));
            deadline=setTimeout(()=>reject(Error("Query exceeded five seconds.")),5000);
            worker.onmessage=e=>resolve(e.data);worker.onerror=e=>reject(Error(e.message));worker.postMessage(source.value);
          });
          if(result.error)throw Error(result.error);
          output.innerHTML=result.results.map(r=>'<p>'+r.count+' rows</p><div class="grid-scroll"><table><thead><tr>'+r.columns.map(c=>'<th>'+escape(c)+'</th>').join("")+'</tr></thead><tbody>'+r.rows.map(row=>'<tr>'+row.map(v=>'<td>'+escape(v===null?"NULL":v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>').join("")||"Script completed.";
          if(check){const r=result.results.at(-1);const ok=r?.count===lab.expected.length&&JSON.stringify(r.rows)===JSON.stringify(lab.expected);output.insertAdjacentHTML("afterbegin",ok?"<strong>Result matches the exercise fixture.</strong>":"<strong>Different result.</strong><p>Expected rows: "+escape(JSON.stringify(lab.expected))+"</p>");}
        }else{
          const r=await api.runCode({language:record.lang,code:source.value,input:stdin.value,check});
          const f=r.failure;
          output.textContent=check?r.passed+"/"+r.total+" cases passed."+(f?" Smallest failing fixture: ["+f.nums+"], target "+f.target+". Expected "+f.expected+", received "+f.actual+".":""):r.output||"(no output)";
        }
      }catch(e){output.textContent=e.message;}finally{clearTimeout(deadline);worker?.terminate();controls.forEach(b=>b.disabled=false);}
    }
    form.querySelector("[data-run]").onclick=()=>run(false);const check=form.querySelector("[data-check]");if(check)check.onclick=()=>run(true);
  }
~~~
