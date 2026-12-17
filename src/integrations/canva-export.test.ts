import{afterEach,describe,expect,it,vi}from"vitest";
import{CanvaExportClient,createCanvaAccessTokenProvider}from"./canva-export";
afterEach(()=>vi.unstubAllGlobals());
const png=Uint8Array.from([137,80,78,71,13,10,26,10,1,2,3]);
function response(body:unknown,status=200,url=""){const result=new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});Object.defineProperty(result,"url",{value:url});return result;}
describe("Canva export adapter",()=>{
 it("creates an export, polls to completion, downloads and hashes each page",async()=>{
  const fetcher=vi.fn()
   .mockResolvedValueOnce(response({job:{id:"export-1",status:"in_progress"}}))
   .mockResolvedValueOnce(response({job:{id:"export-1",status:"success",urls:["https://export-download.canva.com/page-1.png","https://export-download.canva.com/page-2.png"]}}))
   .mockResolvedValueOnce(new Response(png,{status:200,headers:{"content-type":"image/png"}}))
   .mockResolvedValueOnce(new Response(png,{status:200,headers:{"content-type":"image/png"}}));
  const client=new CanvaExportClient(async()=>"test-token",{fetcher,pollIntervalMs:0,maxWaitMs:1000});
  const result=await client.exportPngPages("DAHdPUEymow",[2,1]);
  expect(result.exportJobId).toBe("export-1");expect(result.pages.map(p=>p.pageNumber)).toEqual([1,2]);expect(result.pages[0].sha256).toMatch(/^[a-f0-9]{64}$/);expect(result.pages[0].byteSize).toBe(png.length);
  expect(fetcher.mock.calls[0][0]).toBe("https://api.canva.com/rest/v1/exports");
  expect(JSON.parse(String(fetcher.mock.calls[0][1]?.body)).format.pages).toEqual([1,2]);
 });
 it("rejects export URL hosts outside Canva",async()=>{
  const fetcher=vi.fn().mockResolvedValue(response({job:{id:"x",status:"success",urls:["https://evil.example/page.png"]}}));
  const client=new CanvaExportClient(async()=>"token",{fetcher});
  await expect(client.exportPngPages("DAHdPUEymow",[1])).rejects.toThrow("approved HTTPS Canva domain");
 });
 it("rejects missing page exports and non-PNG downloads",async()=>{
  const fetcher=vi.fn().mockResolvedValueOnce(response({job:{id:"x",status:"success",urls:["https://export-download.canva.com/page.png"]}})).mockResolvedValueOnce(new Response("not png",{status:200,headers:{"content-type":"text/plain"}}));
  await expect(new CanvaExportClient(async()=>"token",{fetcher}).exportPngPages("DAHdPUEymow",[1])).rejects.toThrow("not a PNG");
 });
 it("caches Canva service-app tokens until shortly before expiry",async()=>{
  const fetcher=vi.fn().mockResolvedValue(response({access_token:"service-token",expires_in:3600}));
  const provider=createCanvaAccessTokenProvider({clientId:"client",clientSecret:"secret"},fetcher);
  await expect(provider()).resolves.toBe("service-token");await expect(provider()).resolves.toBe("service-token");expect(fetcher).toHaveBeenCalledTimes(1);
 });
 it("requires valid auth and page identifiers",async()=>{
  expect(()=>createCanvaAccessTokenProvider({})).toThrow("Configure CANVA_ACCESS_TOKEN");
  const client=new CanvaExportClient(async()=>"token");
  await expect(client.exportPngPages("bad",[1])).rejects.toThrow("design ID");
  await expect(client.exportPngPages("DAHdPUEymow",[0])).rejects.toThrow("unique positive integers");
 });
});
