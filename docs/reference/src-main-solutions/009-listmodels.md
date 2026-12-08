# listModels

[Module](README.md) · [Source at line 66](../../../src/main/solutions.cjs#L66)

Query local Ollama tags and return installed model names, or report service unavailability.

**Inputs** No explicit parameters.

**Enclosing function** <code>install</code>

**Calls** <code>fetch</code>, <code>AbortSignal.timeout</code>, <code>Error</code>, <code>response.json</code>, <code>data.models.map(model =&gt; model.name).filter</code>, <code>data.models.map</code>

**Return expressions** <code>data.models.map(model =&gt; model.name).filter(name =&gt; typeof name === "string" &amp;&amp; name)</code>

**Explicit errors** <code>Error()</code>, <code>Error("Cannot reach local Ollama. Start Ollama, then refresh.")</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async function listModels() {
    try {
      const response = await fetch("http://127.0.0.1:11434/api/tags", {signal: AbortSignal.timeout(5000)});
      if (!response.ok) throw Error();
      const data = await response.json();
      return data.models.map(model => model.name).filter(name => typeof name === "string" && name);
    } catch {
      throw Error("Cannot reach local Ollama. Start Ollama, then refresh.");
    }
  }
~~~
