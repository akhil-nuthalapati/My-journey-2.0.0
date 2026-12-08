import initSql from "sql.js/dist/sql-asm.js";
const engine=initSql();
const seed=`
CREATE TABLE candidates(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
CREATE TABLE interviews(id INTEGER PRIMARY KEY,candidate_id INTEGER REFERENCES candidates(id),score INTEGER);
INSERT INTO candidates VALUES(1,'Asha'),(2,'Noor'),(3,'Ravi'),(4,'Meera');
INSERT INTO interviews VALUES(1,1,80),(2,1,90),(3,2,70),(4,4,NULL);
`;
self.onmessage=async({data})=>{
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
};
