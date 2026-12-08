# runCode

[Module](README.md) · [Source at line 23](../../../src/main/code-runner.cjs#L23)

Compile once and run custom input or compare the program against independent Binary Search fixtures.

**Inputs** <code>{language,code,input="",check=false}</code>

**Calls** <code>Object.hasOwn</code>, <code>Error</code>, <code>[</code>, <code>Array.from</code>, <code>cases.map</code>, <code>randomUUID</code>, <code>[code,...inputs].map(s=&gt;Buffer.from(s).toString("base64")).join</code>, <code>[code,...inputs].map</code>, <code>runProcess</code>, <code>/bwrap&#124;not found&#124;ENOENT&#124;WSL_E_&#124;distribution&#124;subsystem/i.test</code>, <code>err.message.slice</code>, <code>output.split(marker).slice(0,-1).map</code> (additional operations appear in the source below).

**Assignments** <code>active</code>, <code>output</code>

**Return expressions** <code>{output:values[0]}</code>, <code>{total:rows.length,passed:rows.length-failures.length,failure:failures[0]&amp;#124;&amp;#124;null}</code>

**Explicit errors** <code>Error("Invalid source or input.")</code>, <code>Error("A program is already running.")</code>, <code>Error("Runner needs WSL with bubblewrap, GNU coreutils and "+(language==="java"?"a JDK":"g++")+". "+err.message.slice(0…</code>, <code>err</code>, <code>Error("Execution ended without returning every result.")</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
async function runCode({language,code,input="",check=false}){
  if(!Object.hasOwn(wrappers,language)||typeof code!=="string"||code.length>48000||typeof input!=="string"||input.length>12000)throw Error("Invalid source or input.");
  if(active)throw Error("A program is already running.");
  active=true;
  try{
    const cases=check?[
      [[1],1],[[1],0],[[-3,0],0],[[-3,0],-3],[[-5,0,4],2],
      ...Array.from({length:16},(_,i)=>[Array.from({length:i+2},(_,j)=>j*3-10),i-5])
    ].sort((a,b)=>a[0].length-b[0].length):null;
    const inputs=cases?cases.map(([a,t])=>a.length+" "+t+"\n"+a.join(" ")): [input];
    const marker=randomUUID();
    const file=language==="java"?"Main.java":"main.cpp";
    const script='set -eu; umask 077; ulimit -f 8192; ulimit -t 15; ulimit -u 192; ulimit -v 4194304; read -r src; printf %s "$src" | base64 -d > '+file+'; '+wrappers[language]+'; while IFS= read -r data; do printf %s "$data" | base64 -d > input; runner < input; printf "\\n'+marker+'\\n"; done';
    const payload=[code,...inputs].map(s=>Buffer.from(s).toString("base64")).join("\n")+"\n";
    let output;
    try{output=await runProcess("wsl.exe",["--exec","timeout","25","bwrap",...envArgs,"bash","-c",script],payload);}
    catch(err){if(/bwrap|not found|ENOENT|WSL_E_|distribution|subsystem/i.test(err.message))throw Error("Runner needs WSL with bubblewrap, GNU coreutils and "+(language==="java"?"a JDK":"g++")+". "+err.message.slice(0,300));throw err;}
    const values=output.split(marker).slice(0,-1).map(s=>s.trim());
    if(values.length!==inputs.length)throw Error("Execution ended without returning every result.");
    if(!cases)return {output:values[0]};
    const rows=cases.map(([nums,target],i)=>({nums,target,expected:nums.indexOf(target),actual:values[i]}));
    const failures=rows.filter(r=>String(r.expected)!==r.actual);
    return {total:rows.length,passed:rows.length-failures.length,failure:failures[0]||null};
  }finally{active=false;}
}
~~~
