import fs from "node:fs";
import path from "node:path";

const code = "G06R-M02";
const count = 72;
const sessions = ["M02-C1-O1","M02-C1-O2","M02-C1-O3","M02-C2-O1","M02-C2-O2","M02-C2-O3","M02-C3-O1","M02-C3-O2","M02-C3-O3"];
const expectedCounts = [10,8,8,8,8,6,8,8,8];

function expand(token) {
  const range = token.match(/^G06R-M02-Q(\d{3})[–-]Q?(\d{3})$/);
  const single = token.match(/^G06R-M02-Q(\d{3})$/);
  if (range) {
    const first=Number(range[1]), last=Number(range[2]);
    if(last<first) throw new Error("Reversed range "+token);
    return Array.from({length:last-first+1},(_,i)=>code+"-Q"+String(first+i).padStart(3,"0"));
  }
  if(single) return [code+"-Q"+single[1]];
  throw new Error("Invalid item token "+token);
}

const file=path.resolve("production/chapters/mathematics/sd/g06r-m02/raw-materials.md");
const source=fs.readFileSync(file,"utf8");
const rows=[...source.matchAll(/^\|\s*(G06R-M02-Q\d{3})\s*\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$/gm)];
const ids=rows.map(x=>x[1]);
const expectedIds=Array.from({length:count},(_,i)=>code+"-Q"+String(i+1).padStart(3,"0"));
if(JSON.stringify(ids)!==JSON.stringify(expectedIds)) throw new Error("G06R-M02 item bank must be contiguous Q001–Q072.");
if(rows.some(x=>!x[2].trim()||!x[3].trim()||!x[4].trim())) throw new Error("Empty prompt, answer or validator.");

const start=source.indexOf("Pemetaan kandidat item ke sesi online");
if(start<0) throw new Error("Session map missing.");
const lines=source.slice(start).split(/\r?\n/).slice(0,18);
const found=[], assigned=new Map(), counts={};
for(const line of lines) {
  const cells=line.split("|").slice(1,-1).map(x=>x.trim());
  if(cells.length!==3 || !sessions.includes(cells[0])) continue;
  const [session,itemCell,countCell]=cells;
  if(found.includes(session)) throw new Error("Duplicate session "+session);
  const mapped=itemCell.split(",").map(x=>x.trim()).filter(Boolean).flatMap(expand);
  const expected=expectedCounts[sessions.indexOf(session)];
  if(mapped.length!==expected || Number(countCell)!==expected) throw new Error(session+": expected "+expected+" mapped items.");
  found.push(session); counts[session]=mapped.length;
  for(const id of mapped) {
    if(!ids.includes(id)) throw new Error(session+": unknown item "+id);
    if(assigned.has(id)) throw new Error(id+": assigned to both "+assigned.get(id)+" and "+session);
    assigned.set(id,session);
  }
}
if(found.length!==sessions.length) throw new Error("Expected all nine canonical online sessions.");
if(assigned.size!==count) throw new Error("Mapped "+assigned.size+" of "+count+" unique items.");
process.stdout.write(JSON.stringify({status:"PASS_CANDIDATE_SESSION_MAP",chapter:code,items:count,sessionCounts:counts,uniqueAssignments:true,academicStatus:"DRAFT_REVIEW_REQUIRED"},null,2)+"\n");
