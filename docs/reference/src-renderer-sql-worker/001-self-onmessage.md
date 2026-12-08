# self.onmessage

[Module](README.md) · [Source at line 9](../../../src/renderer/sql-worker.js#L9)

Implements self.onmessage.

**Inputs** <code>{data}</code>

**Calls** <code>db.run</code>, <code>db.iterateStatements</code>, <code>stmt.getColumnNames</code>, <code>stmt.step</code>, <code>stmt.get().map</code>, <code>stmt.get</code>, <code>row.reduce</code>, <code>Error</code>, <code>rows.push</code>, <code>results.push</code>, <code>self.postMessage</code>, <code>db.getRowsModified</code> (additional operations appear in the source below).

**Assignments** <code>outputSize</code>

**Explicit errors** <code>Error("Result is too large. Select fewer columns or rows.")</code>, <code>Error("Show at most twelve result sets per run.")</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
async({data})=>{
  const SQL=await engine, db=new SQL.Database();
  try{
    db.run("PRAGMA foreign_keys=ON;"+seed);
    const results=[];let outputSize=0;
    for(const stmt of db.iterateStatements(data)){
      const columns=stmt.getColumnNames(), rows=[];
      let count=0;
      while(stmt.step()){if(++count<=200){
        const row=stmt.get().map(v=>v instanceof Uint8Array?"[binary]":v);
        outputSize+=row.reduce((n,v)=>n+String(v).length,0);
        if(outputSize>256000)throw Error("Result is too large. Select fewer columns or rows.");
        rows.push(row);
      }}
      if(columns.length)results.push({columns,rows,count}); 
      if(results.length>12)throw Error("Show at most twelve result sets per run.");
    }
    self.postMessage({results,changed:db.getRowsModified()});
  }catch(e){self.postMessage({error:e.message});}finally{db.close();}
}
~~~
