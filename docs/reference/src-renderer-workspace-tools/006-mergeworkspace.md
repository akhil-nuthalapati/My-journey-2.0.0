# mergeWorkspace

[Module](README.md) · [Source at line 17](../../../src/renderer/workspace-tools.js#L17)

Merge incoming records by stable keys while retaining current values on conflicts.

**Inputs** <code>existing</code>, <code>incoming</code>

**Calls** <code>byId</code>, <code>[...new Set([existing.notes,incoming.notes].filter(Boolean))].join</code>, <code>[existing.notes,incoming.notes].filter</code>, <code>new Map([...incoming.bookmarks,...existing.bookmarks].map(x=&gt;[x[1],x])).va…</code>, <code>[...incoming.bookmarks,...existing.bookmarks].map</code>, <code>Object.keys</code>, <code>new Map([...(incoming.customLinks?.[k]&#124;&#124;[]),...(existing.customLinks?.[k]&#124;…</code>, <code>[...(incoming.customLinks?.[k]&#124;&#124;[]),...(existing.customLinks?.[k]&#124;&#124;[])].map</code>

**Assignments** <code>out.tasks</code>, <code>out.notes</code>, <code>out.bookmarks</code>, <code>out[k]</code>, <code>out.customLinks</code>, <code>out.customLinks[k]</code>, <code>out.practice</code>, <code>out.studio</code>, <code>out.studio[k]</code>

**Return expressions** <code>out</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
function mergeWorkspace(existing,incoming){
  const byId=(a,b)=>[...new Map([...b,...a].map(t=>[t.id,t])).values()];
  const out={...incoming,...existing};
  out.tasks=byId(existing.tasks,incoming.tasks);
  out.notes=[...new Set([existing.notes,incoming.notes].filter(Boolean))].join("\n\n");
  out.bookmarks=[...new Map([...incoming.bookmarks,...existing.bookmarks].map(x=>[x[1],x])).values()];
  for(const k of ["reviewed","problemWork","playgrounds","preferences"])out[k]={...incoming[k],...existing[k]};
  out.customLinks={};for(const k of new Set([...Object.keys(existing.customLinks||{}),...Object.keys(incoming.customLinks||{})]))out.customLinks[k]=[...new Map([...(incoming.customLinks?.[k]||[]),...(existing.customLinks?.[k]||[])].map(p=>[p.url,p])).values()];
  out.practice={...incoming.practice,...existing.practice,records:{...incoming.practice?.records,...existing.practice?.records}};
  out.studio={...incoming.studio,...existing.studio};
  for(const k of ["mistakes","projects","chats","mocks"])out.studio[k]=byId(existing.studio?.[k]||[],incoming.studio?.[k]||[]);
  for(const k of ["recall","mastery"])out.studio[k]={...incoming.studio?.[k],...existing.studio?.[k]};
  return out;
}
~~~
