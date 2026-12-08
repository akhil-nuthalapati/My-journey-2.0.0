const labs=[
  {name:"Join · candidate workload",task:"Return each candidate name and interview count, including people without interviews. Order by candidate id.",expected:[["Asha",2],["Noor",1],["Ravi",0],["Meera",1]]},
  {name:"Aggregate · average score",task:"Return the average non-null score per candidate who has a scored interview, ordered by candidate id.",expected:[["Asha",85],["Noor",70]]},
  {name:"Window · ranked scores",task:"Return scored interview ids and their dense rank from highest score to lowest, ordered by rank.",expected:[[2,1],[1,2],[3,3]]},
  {name:"Transaction · rollback",task:"Insert an interview in a transaction, roll back, then return the total interview count.",expected:[[4]]}
];
const starters={
 java:"import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        System.out.println(input.nextLine());\n    }\n}",
 cpp:"#include <iostream>\n#include <string>\nint main() {\n    std::string line;\n    std::getline(std::cin, line);\n    std::cout << line;\n}"
};
export function playground(host,{state,save,api,escape},url=""){
  const store=state.playgrounds??={};
  const guide=url.endsWith("/binary-search/")||!url;
  const record=store[url||"standalone"]??={lang:url?"java":"sql",scripts:{}};
  const form=document.createElement("section");form.className="panel playground";host.append(form);
  let worker,deadline;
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
  }draw();
}
