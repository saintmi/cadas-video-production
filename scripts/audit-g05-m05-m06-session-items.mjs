import fs from "node:fs";
import path from "node:path";

const chapters = [
  { code: "G05-M05", count: 28, sessions: ["M05-C1-O1","M05-C1-O2","M05-C1-O3"], expected: [10,10,8] },
  { code: "G05-M06", count: 28, sessions: ["M06-C1-O1","M06-C1-O2","M06-C1-O3"], expected: [10,10,8] },
];

function expand(token, code) {
  const range = token.match(new RegExp("^" + code + "-Q(\\d{3})[–-]Q?(\\d{3})$"));
  const single = token.match(new RegExp("^" + code + "-Q(\\d{3})$"));
  if (range) {
    const first=Number(range[1]), last=Number(range[2]);
    if(last<first) throw new Error("Reversed range: "+token);
    return Array.from({length:last-first+1},(_,i)=>code+"-Q"+String(first+i).padStart(3,"0"));
  }
  if(single) return [code+"-Q"+single[1]];
  throw new Error("Invalid item token: "+token);
}

const report=[];
for(const chapter of chapters){
  const file=path.resolve("production/chapters/mathematics/sd/"+chapter.code.toLowerCase()+"/raw-materials.md");
  const source=fs.readFileSync(file,"utf8");
  const rows=[...source.matchAll(new RegExp("^\\|\\s*("+chapter.code+"-Q\\d{3})\\s*\\|([^|]*)\\|([^|]*)\\|([^|]*)\\|\\s*$","gm"))];
  const ids=rows.map(m=>m[1]);
  const expectedIds=Array.from({length:chapter.count},(_,i)=>chapter.code+"-Q"+String(i+1).padStart(3,"0"));
  if(JSON.stringify(ids)!==JSON.stringify(expectedIds)) throw new Error(chapter.code+": expected contiguous Q001–Q"+String(chapter.count).padStart(3,"0")+".");
  if(rows.some(m=>!m[2].trim()||!m[3].trim()||!m[4].trim())) throw new Error(chapter.code+": empty prompt, answer or validator.");
  const start=source.indexOf("Pemetaan kandidat item ke sesi online");
  if(start<0) throw new Error(chapter.code+": session map missing.");
  const lines=source.slice(start).split(/\r?\n/).slice(0,12);
  const assigned=new Map(), found=[];
  for(const line of lines){
    const cells=line.split("|").slice(1,-1).map(x=>x.trim());
    if(cells.length!==3 || !chapter.sessions.includes(cells[0])) continue;
    const session=cells[0], mapped=cells[1].split(",").map(x=>x.trim()).filter(Boolean).flatMap(x=>expand(x,chapter.code));
    const expectedCount=chapter.expected[chapter.sessions.indexOf(session)];
    if(expectedCount===undefined||Number(cells[2])!==mapped.length||mapped.length!==expectedCount) throw new Error(session+": session count mismatch.");
    if(found.includes(session)) throw new Error(chapter.code+": duplicate session row "+session);
    found.push(session);
    for(const id of mapped){
      if(!ids.includes(id)) throw new Error(session+": missing item "+id);
      if(assigned.has(id)) throw new Error(id+": duplicate assignment.");
      assigned.set(id,session);
    }
  }
  if(found.length!==chapter.sessions.length||assigned.size!==ids.length) throw new Error(chapter.code+": incomplete session coverage.");
  report.push({chapter:chapter.code,items:ids.length,sessions:found.length,counts:chapter.expected,allItemsMappedOnce:true});
}
process.stdout.write(JSON.stringify({status:"PASS_CANDIDATE_SESSION_MAPS",chapters:report},null,2)+"\n");
