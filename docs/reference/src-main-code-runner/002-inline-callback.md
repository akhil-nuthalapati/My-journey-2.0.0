# inline callback

[Module](README.md) · [Source at line 10](../../../src/main/code-runner.cjs#L10)

Coordinates <code>spawn</code>, <code>setTimeout</code>, <code>child.stdout.on</code>, <code>child.stderr.on</code> inside runProcess.

**Inputs** <code>resolve</code>, <code>reject</code>

**Enclosing function** <code>runProcess</code>

**Calls** <code>spawn</code>, <code>setTimeout</code>, <code>child.stdout.on</code>, <code>child.stderr.on</code>, <code>child.stdin.on</code>, <code>child.on</code>, <code>child.stdin.end</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
(resolve,reject)=>{
    const child=spawn(program,args,{windowsHide:true,stdio:"pipe"});
    let chunks=[],size=0,failure="";
    const kill=reason=>{failure=reason;child.kill();};
    const timer=setTimeout(()=>kill("Execution exceeded 30 seconds."),30000);
    function collect(data){size+=data.length;if(size>65536)kill("Output exceeded 64 KiB.");else chunks.push(data);}
    child.stdout.on("data",collect);child.stderr.on("data",collect);
    child.stdin.on("error",()=>{});child.on("error",e=>{clearTimeout(timer);reject(e);});
    child.on("close",code=>{clearTimeout(timer);const output=Buffer.concat(chunks).toString().trim();if(failure||code!==0)reject(Error(failure||output||"Execution failed."));else resolve(output);});
    child.stdin.end(input);
  }
~~~
