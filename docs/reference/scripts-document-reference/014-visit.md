# visit

[Module](README.md) · [Source at line 121](../../../scripts/document-reference.mjs#L121)

Coordinates <code>isFn</code>, <code>text</code>, <code>String</code>, <code>effects</code> inside jsDefs.

**Inputs** <code>n</code>, <code>parent</code>, <code>outer</code>

**Enclosing function** <code>jsDefs</code>

**Calls** <code>isFn</code>, <code>text</code>, <code>String</code>, <code>effects</code>, <code>returns.push</code>, <code>short</code>, <code>esc</code>, <code>src.slice(0,n.start).split</code>, <code>src.slice</code>, <code>inline</code>, <code>[...calls].slice(0,4).map(inline).join</code>, <code>[...calls].slice(0,4).map</code> (additional operations appear in the source below).

**Assignments** <code>summary</code>, <code>outer</code>

## Implementation

~~~javascript
function visit(n,parent,outer){
  if(isFn(n)){
   const event=parent?.type==="CallExpression"?text(parent.callee):"";
   const arg=event&&parent.arguments[0]?.type==="Literal"?String(parent.arguments[0].value):"";
   const inferred=parent?.type==="VariableDeclarator"?text(parent.id):parent?.type==="AssignmentExpression"?text(parent.left):parent?.type==="Property"?text(parent.key):event?event+(arg?"("+arg+")":"")+" callback":n.type==="ArrowFunctionExpression"?"inline callback":"function expression";
   const name=n.id?.name||inferred, calls=new Set(), writes=new Set(), returns=[],errors=[];
   function effects(x){
    if(x!==n&&isFn(x))return;
    if(x.type==="CallExpression")calls.add(short(text(x.callee).split("\n")[0],75));
    if(x.type==="AssignmentExpression")writes.add(short(text(x.left),80));
    if(x.type==="ReturnStatement"&&x.argument)returns.push(short(esc(text(x.argument))));
    if(x.type==="ThrowStatement")errors.push(short(esc(text(x.argument))));
    children(x).forEach(effects);
   }
   effects(n);if(n.type==="ArrowFunctionExpression"&&n.expression)returns.push(short(esc(text(n.body))));
   const line=src.slice(0,n.start).split("\n").length;
   let summary=purpose[name];
   if(!summary&&event==="handle")summary=ipcPurpose[arg]||"Main-process implementation of the "+arg+" IPC request.";
   if(!summary&&event)summary="Callback supplied to "+short(event,70)+(arg?" for "+arg:"")+(outer?" inside "+short(outer,70):"")+".";
   if(!summary&&parent?.type==="AssignmentExpression")summary="Implements "+short(inferred,90)+(outer?" in "+short(outer,80):"")+".";
   if(!summary&&returns.length)summary="Produces "+inline(returns[0])+(outer?" inside "+esc(short(outer,75)):"")+".";
   if(!summary)summary="Coordinates "+(calls.size?[...calls].slice(0,4).map(inline).join(", "):inline(name))+(outer?" inside "+esc(short(outer,75)):"")+".";
   items.push({name,outer,line,params:n.params.map(text),code:text(n),summary,calls:[...calls],writes:[...writes],returns,errors});
   outer=name;
  }
  children(n).forEach(c=>visit(c,n,outer));
 }
~~~
