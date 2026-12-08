# effects

[Module](README.md) · [Source at line 127](../../../scripts/document-reference.mjs#L127)

Coordinates <code>isFn</code>, <code>calls.add</code>, <code>short</code>, <code>text(x.callee).split</code> inside visit.

**Inputs** <code>x</code>

**Enclosing function** <code>visit</code>

**Calls** <code>isFn</code>, <code>calls.add</code>, <code>short</code>, <code>text(x.callee).split</code>, <code>text</code>, <code>writes.add</code>, <code>returns.push</code>, <code>esc</code>, <code>errors.push</code>, <code>children(x).forEach</code>, <code>children</code>

## Implementation

~~~javascript
function effects(x){
    if(x!==n&&isFn(x))return;
    if(x.type==="CallExpression")calls.add(short(text(x.callee).split("\n")[0],75));
    if(x.type==="AssignmentExpression")writes.add(short(text(x.left),80));
    if(x.type==="ReturnStatement"&&x.argument)returns.push(short(esc(text(x.argument))));
    if(x.type==="ThrowStatement")errors.push(short(esc(text(x.argument))));
    children(x).forEach(effects);
   }
~~~
