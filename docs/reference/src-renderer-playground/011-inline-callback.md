# inline callback

[Module](README.md) · [Source at line 40](../../../src/renderer/playground.js#L40)

Coordinates <code>setTimeout</code>, <code>worker.postMessage</code> inside run.

**Inputs** <code>resolve</code>, <code>reject</code>

**Enclosing function** <code>run</code>

**Calls** <code>setTimeout</code>, <code>worker.postMessage</code>

**Assignments** <code>worker</code>, <code>deadline</code>, <code>worker.onmessage</code>, <code>worker.onerror</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
(resolve,reject)=>{
            worker=new Worker(new URL("./sql-worker.js",import.meta.url));
            deadline=setTimeout(()=>reject(Error("Query exceeded five seconds.")),5000);
            worker.onmessage=e=>resolve(e.data);worker.onerror=e=>reject(Error(e.message));worker.postMessage(source.value);
          }
~~~
