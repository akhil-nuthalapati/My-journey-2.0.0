const {spawn}=require("node:child_process");
const {randomUUID}=require("node:crypto");
const wrappers={
  java: 'javac -J-Xmx128m Main.java; runner() { java -XX:-UsePerfData -Xmx96m Main; }',
  cpp: 'g++ -std=c++17 -O1 main.cpp -o program; runner() { ./program; }'
};
const envArgs=["--unshare-user","--unshare-all","--die-with-parent","--new-session","--disable-userns","--cap-drop","ALL","--clearenv","--setenv","PATH","/usr/bin","--setenv","HOME","/tmp","--ro-bind","/usr","/usr","--ro-bind","/etc/alternatives","/etc/alternatives","--symlink","usr/bin","/bin","--symlink","usr/lib","/lib","--symlink","usr/lib64","/lib64","--proc","/proc","--dev","/dev","--size","134217728","--tmpfs","/tmp","--chdir","/tmp"];
for(const version of [11,17,21,25])envArgs.push("--ro-bind-try","/etc/java-"+version+"-openjdk","/etc/java-"+version+"-openjdk");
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
let active=false;
module.exports=async function runCode({language,code,input="",check=false}){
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
};



