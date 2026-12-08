# Array.from callback

[Module](README.md) · [Source at line 490](../../../src/renderer/app.js#L490)

Callback supplied to Array.from inside render.

**Inputs** <code>_</code>, <code>i</code>

**Enclosing function** <code>render</code>

**Calls** <code>shift</code>, <code>new Date(day + "T12:00:00").getDay</code>, <code>button</code>, <code>fmt</code>, <code>state.tasks.filter(t=&gt;t.date===d).reduce</code>, <code>state.tasks.filter</code>

**Return expressions** <code>button(fmt(d)+" · "+state.tasks.filter(t=&gt;t.date===d).reduce((n,t)=&gt;n+t.min,0)+" min", "day", d, d === day ? "chosen" :…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(_, i) => {
        let d = shift(day, i - new Date(day + "T12:00:00").getDay());
        return button(fmt(d)+" · "+state.tasks.filter(t=>t.date===d).reduce((n,t)=>n+t.min,0)+" min", "day", d, d === day ? "chosen" : "");
      }
~~~
