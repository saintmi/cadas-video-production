import fs from "node:fs";
import path from "node:path";

const chapters = [
  { code: "G05-M03", count: 39, sessions: ["M03-C1-O1","M03-C1-O2","M03-C1-O3","M03-C2-O1","M03-C2-O2","M03-C2-O3"] },
  { code: "G05-M04", count: 32, sessions: ["M04-C1-O1","M04-C1-O2","M04-C1-O3","M04-C2-O1","M04-C2-O2","M04-C2-O3"] },
];

function expand(token, code) {
  const range = token.match(new RegExp("^" + code + "-Q(\\d{3})[–-]Q?(\\d{3})$"));
  const single = token.match(new RegExp("^" + code + "-Q(\\d{3})$"));
  if (range) {
    const first = Number(range[1]), last = Number(range[2]);
    if (last < first) throw new Error("Reversed range: " + token);
    return Array.from({length:last-first+1},(_,i)=>code+"-Q"+String(first+i).padStart(3,"0"));
  }
  if (single) return [code+"-Q"+single[1]];
  throw new Error("Invalid item token: " + token);
}

const report = [];
for (const chapter of chapters) {
  const file = path.resolve("production/chapters/mathematics/sd/" + chapter.code.toLowerCase() + "/raw-materials.md");
  const source = fs.readFileSync(file,"utf8");
  const rows = [...source.matchAll(new RegExp("^\\|\\s*("+chapter.code+"-Q\\d{3})\\s*\\|([^|]*)\\|([^|]*)\\|([^|]*)\\|\\s*$","gm"))];
  const ids = rows.map(m=>m[1]);
  const expected = Array.from({length:chapter.count},(_,i)=>chapter.code+"-Q"+String(i+1).padStart(3,"0"));
  if (JSON.stringify(ids)!==JSON.stringify(expected)) throw new Error(chapter.code+": expected "+chapter.count+" contiguous unique item rows.");
  if (rows.some(m=>!m[2].trim()||!m[3].trim()||!m[4].trim())) throw new Error(chapter.code+": empty prompt, answer, or validator.");
  const marker = "Pemetaan kandidat item ke sesi online";
  const start = source.indexOf(marker);
  if (start<0) throw new Error(chapter.code+": session mapping missing.");
  const section = source.slice(start).split(/\\r?\\n/).slice(0,12);
  const assigned = new Map();
  const foundSessions = [];
  for (const line of section.filter(x=>/^\\|\\s*M0[34]-C[12]-O[123]\\s*\\|/.test(x))) {
    const cells=line.split("|").slice(1,-1).map(x=>x.trim());
    const session=cells[0], tokens=cells[1].split(",").map(x=>x.trim());
    if (!chapter.sessions.includes(session)) throw new Error(chapter.code+": unexpected session "+session);
    if (foundSessions.includes(session)) throw new Error(chapter.code+": duplicate session row "+session);
    foundSessions.push(session);
    const mapped=tokens.flatMap(token=>expand(token,chapter.code));
    if (mapped.length!==Number(cells[2])) throw new Error(session+": stated count does not match mapped items.");
    for (const id of mapped) {
      if (!ids.includes(id)) throw new Error(session+": missing item "+id);
      if (assigned.has(id)) throw new Error(id+": assigned to both "+assigned.get(id)+" and "+session);
      assigned.set(id,session);
    }
  }
  if (foundSessions.length!==chapter.sessions.length) throw new Error(chapter.code+": expected all six online sessions.");
  if (assigned.size!==ids.length) throw new Error(chapter.code+": mapped "+assigned.size+" of "+ids.length+" items.");
  report.push({chapter:chapter.code,items:ids.length,sessions:foundSessions.length,allItemsMappedOnce:true,academicStatus:"DRAFT_REVIEW_REQUIRED"});
}
process.stdout.write(JSON.stringify({status:"PASS_CANDIDATE_SESSION_MAPS",chapters:report},null,2)+"\\n");
