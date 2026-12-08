# inspect

[Module](README.md) · [Source at line 26](../../../src/renderer/model-picker.js#L26)

Coordinates <code>Promise.all</code>, <code>api.hardware</code>, <code>api.listModels().catch</code>, <code>api.listModels</code> inside bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>Promise.all</code>, <code>api.hardware</code>, <code>api.listModels().catch</code>, <code>api.listModels</code>, <code>setup.querySelector</code>, <code>[h.cpu,h.ram.toFixed(1)+" GiB RAM",h.gpu?h.gpu.name+" ("+h.gpu.vram.toFixe…</code>, <code>h.ram.toFixed</code>, <code>h.gpu.vram.toFixed</code>, <code>h.disk.toFixed</code>, <code>names?.includes</code>

**Assignments** <code>setup.querySelector("[data-specs]").textContent</code>, <code>recommended</code>, <code>setup.querySelector("[data-fit]").textContent</code>, <code>install.hidden</code>, <code>download.hidden</code>, <code>pull.hidden</code>, <code>pull.textContent</code>, <code>message.textContent</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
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
~~~
