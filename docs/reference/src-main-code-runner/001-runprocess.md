# runProcess

[Module](README.md) · [Source at line 9](../../../src/main/code-runner.cjs#L9)

Spawn a bounded subprocess, supply standard input and return collected output or a failure.

**Inputs** <code>program</code>, <code>args</code>, <code>input</code>

**Return expressions** <code>new Promise((resolve,reject)=&gt;{ const child=spawn(program,args,{windowsHide:true,stdio:"pipe"}); let chunks=[],size=0,f…</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
function runProcess(program,args,input){
  return new Promise((resolve,reject)=>{
    const child=spawn(program,args,{windowsHide:true,stdio:"pipe"});
    let chunks=[],size=0,failure="";
    const kill=reason=>{failure=reason;child.kill();};
    const timer=setTimeout(()=>kill("Execution exceeded 30 seconds."),30000);
    function collect(data){size+=data.length;if(size>65536)kill("Output exceeded 64 KiB.");else chunks.push(data);}
    child.stdout.on("data",collect);child.stderr.on("data",collect);
    child.stdin.on("error",()=>{});child.on("error",e=>{clearTimeout(timer);reject(e);});
    child.on("close",code=>{clearTimeout(timer);const output=Buffer.concat(chunks).toString().trim();if(failure||code!==0)reject(Error(failure||output||"Execution failed."));else resolve(output);});
    child.stdin.end(input);
  });
}
~~~
