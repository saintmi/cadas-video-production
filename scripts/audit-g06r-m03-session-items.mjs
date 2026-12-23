import fs from "node:fs";
import path from "node:path";

const code="G06R-M03", count=54;
const sessions=["M03-C1-O1","M03-C1-O2","M03-C1-O3","M03-C2-O1","M03-C2-O2","M03-C2-O3"];
const expectedCounts=[10,8,8,10,10,8];
function expand(token){
 const range=token.match(/^G06R-M03-Q([0-9]{3})[–-]Q?([0-9]{3})$/);
 const single=token.match(/^G06R-M03-Q([0-9]{3})$/);
 if(range){const a=+range[1],b=+range[2];if(b<a)throw new Error("Reversed range "+token);return Array.from({length:b-a+1},(_,i)=>code+"-Q"+String(a+i).padStart(3,"0"));}
 if(single)return [code+"-Q"+single[1]];
 throw new Error("Invalid item token "+token);
}
const file=path.resolve("production/chapters/mathematics/sd/g06r-m03/raw-materials.md");
const source=fs.readFileSync(file,"utf8");
const rows=[...source.matchAll(/^\|\s*(G06R-M03-Q[0-9]{3})\s*\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$/gm)];
const ids=rows.map(x=>x[1]);
const expectedIds=Array.from({length:count},(_,i)=>code+"-Q"+String(i+1).padStart(3,"0"));
if(JSON.stringify(ids)!==JSON.stringify(expectedIds))throw new Error("Bank must contain contiguous Q001–Q054.");
if(rows.some(x=>!x[2].trim()||!x[3].trim()||!x[4].trim()))throw new Error("Empty prompt, answer or validator.");
const start=source.indexOf("Pemetaan kandidat item ke sesi online");
if(start<0)throw new Error("Session map missing.");
const found=[],assigned=new Map();
for(const line of source.slice(start).split(/\r?\n/).slice(0,16)){
 const cells=line.split("|").slice(1,-1).map(x=>x.trim());
 if(cells.length!==3||!sessions.includes(cells[0]))continue;
 const session=cells[0],mapped=cells[1].split(",").map(x=>x.trim()).filter(Boolean).flatMap(expand);
 const expected=expectedCounts[sessions.indexOf(session)];
 if(mapped.length!==expected||Number(cells[2])!==expected)throw new Error(session+": expected "+expected+" mapped items.");
 if(found.includes(session))throw new Error("Duplicate session "+session);
 found.push(session);
 for(const id of mapped){if(!ids.includes(id))throw new Error("Unknown item "+id);if(assigned.has(id))throw new Error("Duplicate assignment "+id);assigned.set(id,session);}
}
if(found.length!==sessions.length||assigned.size!==count||expectedIds.some(id=>!assigned.has(id)))throw new Error("Incomplete session coverage: "+assigned.size+"/"+count);
process.stdout.write(JSON.stringify({status:"PASS_CANDIDATE_SESSION_MAP",chapter:code,items:count,sessionCounts:Object.fromEntries(sessions.map(s=>[s,expectedCounts[sessions.indexOf(s)]])),uniqueAssignments:true,academicStatus:"DRAFT_REVIEW_REQUIRED"},null,2)+"\n");
