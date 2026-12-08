# handle(ollamaDownloadPage) callback

[Module](README.md) · [Source at line 45](../../../src/main/ollama-setup.cjs#L45)

Open the official Windows Ollama download in the external browser.

**Inputs** No explicit parameters.

**Enclosing function** <code>module.exports</code>

**Calls** <code>shell.openExternal</code>

**Return expressions** <code>shell.openExternal("https://ollama.com/download/windows")</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>shell.openExternal("https://ollama.com/download/windows")
~~~
