import fs from "node:fs";
import path from "node:path";

const chapters = [
  { code:"G05-M07", count:40, sessions:["M07-C1-O1","M07-C1-O2","M07-C1-O3","M07-C2-O1","M07-C2-O2","M07-C2-O3"], expected:[6,7,6,5,12,4] },
  { code:"G05-M08", count:28, sessions:["M08-C1-O1","M08-C1-O2","M08-C1-O3"], expected:[10,8,10] },
  { code:"G05-M09", count:28, sessions:["M09-C1-O1","M09-C1-O2","M09-C1-O3"], expected:[10,8,10] },
];

function expand(token, code) {
  const range=token.match(new RegExp("^"+code+"-Q([0-9]{3})[–-]Q?([0-9]{3})$"));
  const single=token.match(new RegExp("^"+code+"-Q([0-9]{3})$"));
  if(range){
    const first=Number(range[1]),last=Number(range[2]);
    if(last<first)throw new Error("Reversed range "+token);
    return Array.from({length:last-first+1},(_,i)=>code+"-Q"+String(first+i).padStart(3,"0"));
  }
  if(single)return [code+"-Q"+single[1]];
  throw new Error("Invalid item token "+token);
}

const report=[];
for(const chapter of chapters){
  const file=path.resolve("production/chapters/mathematics/sd/"+chapter.code.toLowerCase()+"/raw-materials.md");
  const source=fs.readFileSync(file,"utf8");
  const rows=[...source.matchAll(new RegExp("^\\|\\s*("+chapter.code+"-Q[0-9]{3})\\s*\\|([^|]*)\\|([^|]*)\\|([^|]*)\\|\\s*$","gm"))];
  const ids=rows.map(m=>m[1]);
  const expectedIds=Array.from({length:chapter.count},(_,i)=>chapter.code+"-Q"+String(i+1).padStart(3,"0"));
  if(JSON.stringify(ids)!==JSON.stringify(expectedIds))throw new Error(chapter.code+": non-contiguous or incorrect item bank.");
  if(rows.some(m=>!m[2].trim()||!m[3].trim()||!m[4].trim()))throw new Error(chapter.code+": empty prompt/answer/validator.");
  const start=source.indexOf("Pemetaan kandidat item ke sesi online");
  if(start<0)throw new Error(chapter.code+": map missing.");
  const lines=source.slice(start).split(/\r?\n/).slice(0,18);
  const found=[],assigned=new Map();
  for(const line of lines){
    const cells=line.split("|").slice(1,-1).map(x=>x.trim());
    if(cells.length!==3||!chapter.sessions.includes(cells[0]))continue;
    const session=cells[0],mapped=cells[1].split(",").map(x=>x.trim()).filter(Boolean).flatMap(x=>expand(x,chapter.code));
    const expectedCount=chapter.expected[chapter.sessions.indexOf(session)];
    if(Number(cells[2])!==mapped.length||mapped.length!==expectedCount)throw new Error(session+": count mismatch; expected "+expectedCount+".");
    if(found.includes(session))throw new Error(chapter.code+": duplicate session "+session);
    found.push(session);
    for(const id of mapped){
      if(!ids.includes(id))throw new Error(session+": unknown item "+id);
      if(assigned.has(id))throw new Error(id+": duplicate assignment.");
      assigned.set(id,session);
    }
  }
  if(found.length!==chapter.sessions.length||assigned.size!==ids.length)throw new Error(chapter.code+": incomplete session coverage ("+found.length+"/"+chapter.sessions.length+" sessions; "+assigned.size+"/"+ids.length+" items).");
  report.push({chapter:chapter.code,items:ids.length,sessions:found.length,counts:chapter.expected,allItemsMappedOnce:true});
}
process.stdout.write(JSON.stringify({status:"PASS_CANDIDATE_SESSION_MAPS",chapters:report},null,2)+"\n");
