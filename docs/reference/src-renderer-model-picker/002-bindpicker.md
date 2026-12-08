# bindPicker

[Module](README.md) · [Source at line 4](../../../src/renderer/model-picker.js#L4)

Coordinates <code>host.querySelector</code>, <code>box.querySelector</code>, <code>setup.querySelector</code>, <code>load</code>.

**Inputs** <code>host</code>, <code>{api,state,save}</code>

**Calls** <code>host.querySelector</code>, <code>box.querySelector</code>, <code>setup.querySelector</code>, <code>load</code>

**Assignments** <code>select.onchange</code>, <code>setup.ontoggle</code>, <code>install.onclick</code>, <code>download.onclick</code>, <code>pull.onclick</code>, <code>refresh.onclick</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
function bindPicker(host,{api,state,save}) {
  const box=host.querySelector('.model-picker');
  if (!box) return;
  const select=box.querySelector('select'), status=box.querySelector('small'), refresh=box.querySelector('button');
  async function load() {
    select.disabled=refresh.disabled=true;
    status.textContent='Checking local Ollama…';
    const choice=state.preferences.ollamaModel || '';
    select.replaceChildren(new Option('Automatic selection',''));
    try {
      const names=await api.listModels();
      for (const name of names) select.add(new Option(name,name));
      if(choice && !names.includes(choice)) select.add(new Option(choice+' (unavailable)',choice));
      select.value=choice;
      select.disabled=false;
      status.textContent=!names.length?'No models installed. Bundled solutions remain available.':choice && !names.includes(choice)?'Choose an available model before generating.':choice?'New drafts will use '+choice+'.':'Automatic uses '+(names.includes('qwen3.5:4b')?'qwen3.5:4b':names[0])+'.';
    } catch(err) {status.textContent=err.message;}
    finally {refresh.disabled=false;}
  }
  select.onchange=()=>{state.preferences.ollamaModel=select.value;save();load();};
  const setup=box.querySelector(".ollama-setup"), install=setup.querySelector("[data-install]"), download=setup.querySelector("[data-download]"), pull=setup.querySelector("[data-pull]"), message=setup.querySelector("[data-install-status]");
  let recommended=null;
  async function inspect(){
    try {
      const [h,names]=await Promise.all([api.hardware(),api.listModels().catch(()=>null)]);
      setup.querySelector("[data-specs]").textContent=[h.cpu,h.ram.toFixed(1)+" GiB RAM",h.gpu?h.gpu.name+" ("+h.gpu.vram.toFixed(1)+" GiB VRAM)":"GPU memory unknown · CPU estimate",h.disk===null?"Model storage unknown":h.disk.toFixed(1)+" GiB free on model drive"].join(" · ");
      recommended=h.model;
      const exists=names?.includes(recommended?.name);
      setup.querySelector("[data-fit]").textContent=recommended?"Estimated fit: "+recommended.name+" · about "+recommended.gb+" GB to download. "+(exists?"Already installed.":"Actual speed depends on context length and available memory."):"Memory or disk space is below the suggested budget. Offline reference solutions are available.";
      install.hidden=download.hidden=names!==null;
      pull.hidden=!names||!recommended||exists;
      if(recommended)pull.textContent="Download "+recommended.name+" ("+recommended.gb+" GB)";
    } catch(err){message.textContent=err.message;}
  }
  async function perform(action,working){
    install.disabled=pull.disabled=true;
    message.textContent=working;
    try{message.textContent=await action();await load();await inspect();}
    catch(err){message.textContent=err.message;}
    finally{install.disabled=pull.disabled=false;}
  }
  setup.ontoggle=()=>{if(setup.open)inspect();};
  install.onclick=()=>perform(()=>api.installOllama(),"Running the Windows installer…");
  download.onclick=()=>api.ollamaDownloadPage().catch(err=>message.textContent=err.message);
  pull.onclick=()=>perform(()=>api.pullRecommended(recommended.name),"Downloading through local Ollama…");
  refresh.onclick=()=>{load();if(setup.open)inspect();};
  load();
}
~~~
