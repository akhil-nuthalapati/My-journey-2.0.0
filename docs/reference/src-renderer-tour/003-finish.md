# finish

[Module](README.md) · [Source at line 29](../../../src/renderer/tour.js#L29)

Coordinates <code>dialog.close</code>, <code>save</code>, <code>restore</code>, <code>trigger.focus</code> inside setupGuide.

**Inputs** No explicit parameters.

**Enclosing function** <code>setupGuide</code>

**Calls** <code>dialog.close</code>, <code>save</code>, <code>restore</code>, <code>trigger.focus</code>

**Assignments** <code>state.preferences.guideSeen</code>, <code>trigger.textContent</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
function finish(){
    dialog.close();
    state.preferences.guideSeen=true;
    save();
    restore();
    trigger.textContent='Workspace guide';
    trigger.focus();
  }
~~~
