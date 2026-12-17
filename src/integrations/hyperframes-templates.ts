export type PlaceValueCell={label:string;digit:string;value:string};
export type HyperFramesSceneTemplate=
 | {kind:"title_card";eyebrow?:string;title:string;subtitle?:string}
 | {kind:"story";speaker:string;dialogue:string;context?:string}
 | {kind:"place_value";title:string;number:string;positions:PlaceValueCell[];note?:string}
 | {kind:"decomposition";title:string;number:string;terms:string[];explanation?:string}
 | {kind:"comparison";title:string;numbers:string[];explanation:string}
 | {kind:"checkpoint";title:string;prompt:string;instruction?:string;options?:string[]}
 | {kind:"recap";title:string;steps:Array<{label:string;description:string}>};

function esc(value:string):string{return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function text(value:string,label:string,max=240):string{if(typeof value!=="string"||!value.trim()||value.length>max)throw new Error("HyperFrames template "+label+" must be non-empty text within "+max+" characters.");return esc(value);}
function heading(title:string,eyebrow?:string):string{return (eyebrow?'<div class="cadas-template-eyebrow">'+text(eyebrow,"eyebrow",80)+'</div>':"")+'<h1 class="cadas-template-heading">'+text(title,"title",120)+'</h1>';}
export function renderHyperFramesTemplate(template:HyperFramesSceneTemplate):string{
 switch(template.kind){
  case"title_card":
   return '<section class="cadas-template-content cadas-template-title">'+(template.eyebrow?'<div class="cadas-template-eyebrow">'+text(template.eyebrow,"eyebrow",80)+'</div>':"")+'<h1 class="cadas-template-heading">'+text(template.title,"title",120)+'</h1>'+(template.subtitle?'<p class="cadas-template-subtitle">'+text(template.subtitle,"subtitle",180)+'</p>':"")+'</section>';
  case"story":
   return '<section class="cadas-template-content cadas-template-story"><div class="cadas-template-avatar">'+text(template.speaker.trim().slice(0,1).toUpperCase(),"speaker initial",1)+'</div><div class="cadas-template-story-copy"><div class="cadas-template-eyebrow">PANDUAN MISI · '+text(template.speaker,"speaker",60)+'</div><p class="cadas-template-heading">'+text(template.dialogue,"dialogue",320)+'</p>'+(template.context?'<p class="cadas-template-subtitle">'+text(template.context,"context",180)+'</p>':"")+'</div></section>';
  case"place_value":
   if(!Array.isArray(template.positions)||![4,5].includes(template.positions.length))throw new Error("Place-value template must have four or five place columns.");
   if(template.positions.some(cell=>!/^[0-9]$/.test(cell.digit)))throw new Error("Place-value template digits must be single decimal digits.");
   return '<section class="cadas-template-content"><div class="cadas-template-topline">'+heading(template.title,"NILAI TEMPAT")+'<div class="cadas-template-number">'+text(template.number,"number",24)+'</div></div><div class="cadas-template-grid">'+template.positions.map((cell,index)=>'<div class="cadas-template-card cadas-place-cell" data-place-index="'+index+'"><span class="cadas-place-label">'+text(cell.label,"place label",40)+'</span><strong class="cadas-place-digit">'+text(cell.digit,"digit",1)+'</strong><span class="cadas-place-value">'+text(cell.value,"place value",40)+'</span></div>').join("")+'</div>'+(template.note?'<p class="cadas-template-note">'+text(template.note,"note",180)+'</p>':"")+'</section>';
  case"decomposition":
   if(!Array.isArray(template.terms)||template.terms.length<2||template.terms.length>6)throw new Error("Decomposition template requires two to six value terms.");
   return '<section class="cadas-template-content"><div class="cadas-template-topline">'+heading(template.title,"BONGKAR KODE")+'<div class="cadas-template-number">'+text(template.number,"number",24)+'</div></div><div class="cadas-template-equation">'+template.terms.map((term,index)=>(index?'<span class="cadas-equation-plus">+</span>':"")+'<div class="cadas-template-card cadas-equation-term">'+text(term,"decomposition term",32)+'</div>').join("")+'</div>'+(template.explanation?'<p class="cadas-template-note">'+text(template.explanation,"explanation",180)+'</p>':"")+'</section>';
  case"comparison":
   if(!Array.isArray(template.numbers)||template.numbers.length<2||template.numbers.length>4)throw new Error("Comparison template requires two to four numbers.");
   return '<section class="cadas-template-content"><div class="cadas-template-topline">'+heading(template.title,"BANDINGKAN KODE")+'</div><div class="cadas-template-grid cadas-comparison-grid">'+template.numbers.map(number=>'<div class="cadas-template-card cadas-comparison-number">'+text(number,"comparison number",24)+'</div>').join("")+'</div><p class="cadas-template-note">'+text(template.explanation,"comparison explanation",220)+'</p></section>';
  case"checkpoint":
   if(template.options&&(!Array.isArray(template.options)||template.options.length>6))throw new Error("Checkpoint template supports at most six options.");
   return '<section class="cadas-template-content cadas-template-checkpoint"><div class="cadas-template-eyebrow">JEDA PREDIKSI</div><h1 class="cadas-template-heading">'+text(template.title,"checkpoint title",120)+'</h1><p class="cadas-template-prompt">'+text(template.prompt,"checkpoint prompt",220)+'</p>'+(template.instruction?'<p class="cadas-template-note">'+text(template.instruction,"checkpoint instruction",180)+'</p>':"")+(template.options?'<div class="cadas-template-options">'+template.options.map((option,index)=>'<div class="cadas-template-card cadas-template-option"><span>'+String.fromCharCode(65+index)+'.</span> '+text(option,"checkpoint option",80)+'</div>').join("")+'</div>':"")+'</section>';
  case"recap":
   if(!Array.isArray(template.steps)||template.steps.length<2||template.steps.length>5)throw new Error("Recap template requires two to five steps.");
   return '<section class="cadas-template-content"><div class="cadas-template-topline">'+heading(template.title,"RINGKASAN MISI")+'</div><div class="cadas-template-grid cadas-recap-grid">'+template.steps.map((step,index)=>'<div class="cadas-template-card cadas-recap-card"><span class="cadas-recap-number">'+(index+1)+'</span><strong>'+text(step.label,"recap label",70)+'</strong><p>'+text(step.description,"recap description",140)+'</p></div>').join("")+'</div></section>';
 }
 throw new Error("Unsupported HyperFrames scene template.");
}
