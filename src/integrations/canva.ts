export type CanvaPageSnapshot = { pageNumber:number; pageId:string; width:number; height:number; thumbnailUrl?:string };
export type CanvaDesignSnapshot = { designId:string; title:string; pageCount:number; updatedAt?:number; editUrl?:string; viewUrl?:string; extractedDeckText:string; pages:CanvaPageSnapshot[]; evidenceLevel:"metadata_and_thumbnails"; limitations:string[] };
type CanvaDesignPayload={design_metadata?:{id?:string;title?:string;updated_at?:number;page_count?:number;urls?:{edit_url?:string;view_url?:string}};design_content?:string};
type CanvaPagesPayload={items?:Array<{id?:string;index?:number;page_number?:number;dimensions?:{width?:number;height?:number};thumbnail?:{url?:string}}>};
export function normalizeCanvaSnapshot(designResponseText:string,pagesResponseText:string):CanvaDesignSnapshot{
 const design=parseJson<CanvaDesignPayload>(designResponseText,"Canva design"),pageData=parseJson<CanvaPagesPayload>(pagesResponseText,"Canva pages"),meta=design.design_metadata;
 if(!meta?.id||!meta.title)throw new Error("Canva design response is missing design ID or title.");
 const pages=(pageData.items??[]).map(page=>{const pageNumber=page.page_number??page.index,width=page.dimensions?.width,height=page.dimensions?.height;if(!page.id||!pageNumber||!width||!height)throw new Error("Canva page response is missing page ID, number, or dimensions.");return{pageNumber,pageId:page.id,width,height,thumbnailUrl:page.thumbnail?.url};}).sort((a,b)=>a.pageNumber-b.pageNumber);
 const pageCount=meta.page_count??pages.length,limitations=["Thumbnail metadata is not a production export and must not be used as the final render source.","Canva design-level text is not reliably attributable to individual pages; page OCR/export evidence is still required.","A signed thumbnail URL is temporary and is not an immutable asset reference."];if(pages.length!==pageCount)limitations.push("Returned page count differs from Canva design metadata.");
 return{designId:meta.id,title:meta.title,pageCount,updatedAt:meta.updated_at,editUrl:meta.urls?.edit_url,viewUrl:meta.urls?.view_url,extractedDeckText:design.design_content??"",pages,evidenceLevel:"metadata_and_thumbnails",limitations};
}
function parseJson<T>(value:string,label:string):T{try{return JSON.parse(value) as T;}catch{throw new Error(label+" response is not valid JSON.");}}
