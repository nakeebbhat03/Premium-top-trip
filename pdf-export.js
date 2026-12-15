/* Export from a visible, unscaled staging document, never the hidden mobile preview. */
(()=>{
let busy=false;
const waitFrame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
async function exportSnapshot(html,filename){
 if(typeof window.html2pdf!=='function')throw Error('PDF library load nahi hui. Internet connection check karke page reload karein.');
 const stage=document.createElement('div');stage.className='pdf-export-stage';
 stage.style.cssText='position:fixed;left:0;top:0;width:794px;height:100vh;overflow:auto;display:block;visibility:visible;opacity:1;background:#fff;z-index:2147483000;pointer-events:none;';
 stage.innerHTML=html;const doc=stage.querySelector('.pdf-a4-sheet');
 if(!doc)throw Error('Saved document ka content nahi mila. Please itinerary dobara generate karein.');
 doc.removeAttribute('id');doc.classList.add('pdf-export-document');
 doc.style.cssText+=';display:block!important;visibility:visible!important;opacity:1!important;transform:none!important;width:794px!important;min-width:794px!important;max-width:794px!important;height:auto!important;overflow:visible!important;margin:0!important;box-shadow:none!important;';
 document.body.append(stage);
 try{
  if(document.fonts?.ready)await document.fonts.ready;
  await Promise.all([...doc.querySelectorAll('img')].map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve()));
  await waitFrame();
  // html2canvas does not reliably honour object-fit. Bake each hotel crop at
  // its actual layout aspect ratio in the temporary export document only.
  for(const img of doc.querySelectorAll(doc.dataset.pdfTemplate==='organic'?'.pdf-hotel-photos-grid img, .cover-photo-frame img':'.pdf-hotel-photos-grid img')){
   if(!img.naturalWidth||!img.naturalHeight)continue;
   const w=img.clientWidth,h=img.clientHeight;if(!w||!h)continue;
   const ratio=w/h,sourceRatio=img.naturalWidth/img.naturalHeight;
   let sw=img.naturalWidth,sh=img.naturalHeight;
   if(sourceRatio>ratio)sw=sh*ratio;else sh=sw/ratio;
   const crop=document.createElement('canvas');crop.width=Math.max(1,Math.round(w*2));crop.height=Math.max(1,Math.round(h*2));
   const ctx=crop.getContext('2d');ctx.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,0,0,crop.width,crop.height);
   try{img.src=crop.toDataURL('image/jpeg',.95);await img.decode()}catch(error){throw Error('Hotel photo export nahi ho saki. Photo ko Hotels mein dobara upload karke retry karein.')} 
  }
  await waitFrame();
  const longPage=['signature','organic'].includes(doc.dataset.pdfTemplate);
  const heightMM=Math.ceil(doc.scrollHeight*210/794)+1;
  if(longPage&&heightMM>5000)throw Error('Itinerary single-page PDF limit se lambi hai. Days/photos kam karein ya doosra PDF template choose karein.');
  const options={margin:0,filename,image:{type:'jpeg',quality:.97},html2canvas:{scale:Math.min(2,30000/doc.scrollHeight),useCORS:true,backgroundColor:'#ffffff',scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:longPage?[210,heightMM]:'a4',orientation:'portrait'},pagebreak:longPage?{mode:[]}:{mode:['css','legacy'],avoid:['.pdf-day-card','.pdf-hotel-showcase-item','.pdf-price-row']}};
  const worker=html2pdf().set(options).from(doc);
  await worker.toCanvas();
  const canvas=await worker.get('canvas');
  if(!canvas||!canvas.width||!canvas.height)throw Error('PDF render nahi hua. Please retry.');
  // Validate actual pixels, not just that a downloadable file was created.
  const ctx=canvas.getContext('2d',{willReadFrequently:true});const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let ink=0;const stride=Math.max(4,Math.floor(pixels.length/50000/4)*4);
  for(let i=0;i<pixels.length;i+=stride)if(pixels[i+3]>0&&(pixels[i]<238||pixels[i+1]<238||pixels[i+2]<238))ink++;
  if(ink<20)throw Error('PDF blank render hua. Download rok diya gaya; page refresh karke retry karein.');
  await worker.toPdf();
  let pdf=await worker.get('pdf');
  if(longPage){
   // Create one explicit page from the complete canvas. Avoid html2pdf's
   // pagination/orientation heuristics and CSS legacy break rules entirely.
   const actualHeight=canvas.height*210/canvas.width;
   for(let n=pdf.getNumberOfPages();n>=1;n--)pdf.deletePage(n);
   pdf.addPage([210,actualHeight],actualHeight>=210?'portrait':'landscape');
   pdf.addImage(canvas.toDataURL('image/jpeg',.97),'JPEG',0,0,210,actualHeight,undefined,'FAST');
  }
  if(longPage&&pdf.link){const bounds=doc.getBoundingClientRect(),factor=210/doc.offsetWidth;doc.querySelectorAll('a[href]').forEach(a=>{let url;try{url=new URL(a.href);if(!['http:','https:','mailto:','tel:'].includes(url.protocol))return}catch(_){return}const rect=a.getBoundingClientRect();if(rect.width&&rect.height)pdf.link((rect.left-bounds.left)*factor,(rect.top-bounds.top)*factor,rect.width*factor,rect.height*factor,{url:url.href})})}
  if(pdf?.setDisplayMode)pdf.setDisplayMode('fullwidth','continuous','UseNone');
  const url=URL.createObjectURL(pdf.output('blob'));const link=document.createElement('a');link.href=url;link.download=filename;link.style.display='none';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }finally{stage.remove()}
}
function loadingScreen(){
 const layer=document.createElement('div');layer.id='pdf-generation-overlay';layer.setAttribute('role','status');layer.setAttribute('aria-live','polite');
 layer.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(12,28,35,.65);backdrop-filter:blur(5px);touch-action:none;';
 layer.innerHTML='<style>@keyframes crmPdfSpin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){#pdf-generation-overlay .pdf-spinner{animation:none!important}}</style><div style="background:#fff;color:#183d43;border-radius:22px;padding:30px 25px;width:min(320px,85vw);box-sizing:border-box;text-align:center;box-shadow:0 20px 70px #0004;font-family:Arial,sans-serif"><div class="pdf-spinner" style="width:42px;height:42px;border:4px solid #e3ece8;border-top-color:#386d60;border-radius:50%;margin:0 auto 20px;animation:crmPdfSpin .9s linear infinite"></div><strong style="font-size:21px">Generating PDF…</strong><p style="font-size:14px;line-height:1.6;color:#667875;margin:12px 0 0">Please wait while we prepare your itinerary.</p></div>';
 layer.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});document.body.append(layer);return layer;
}
async function runExport(task){
 if(busy)return;busy=true;
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
 const x=window.scrollX,y=window.scrollY,bodyOverflow=document.body.style.overflow,htmlOverflow=document.documentElement.style.overflow;
 document.body.style.overflow='hidden';document.documentElement.style.overflow='hidden';
 const layer=loadingScreen();
 const buttons=[...document.querySelectorAll('button[onclick*="exportItineraryPDF"],button[onclick*="reDownloadCollectionPDF"]')];buttons.forEach(b=>{b.dataset.exportDisabled=String(b.disabled);b.disabled=true;b.setAttribute('aria-busy','true')});
 try{await waitFrame();await task()}catch(e){console.error('PDF export failed:',e);alert(e.message||'PDF export failed. Please try again.')}
 finally{layer.remove();document.body.style.overflow=bodyOverflow;document.documentElement.style.overflow=htmlOverflow;window.scrollTo(x,y);busy=false;buttons.forEach(b=>{b.disabled=b.dataset.exportDisabled==='true';b.removeAttribute('aria-busy');delete b.dataset.exportDisabled})}
}
window.exportItineraryPDF=function(){return runExport(async()=>{
 renderItineraryPDF();
 const sheet=document.getElementById('live-pdf-sheet');
 if(!sheet?.textContent.trim())throw Error('Pehle itinerary details fill karein.');
 const client=document.getElementById('it-client').value.trim()||'Guest';
 const title=document.getElementById('it-title').value.trim()||'Kashmir Package';
 const filename=client.replace(/[^a-z0-9_-]/gi,'_')+'_Itinerary.pdf';
 const snapshot={id:Date.now().toString(),title:`${client} — ${title}`,meta:`${getActiveDurationText()} • ${document.getElementById('it-tier-select').value}`,createdAt:new Date().toLocaleString('en-IN'),filename,templateId:sheet.dataset.pdfTemplate||'legacy',html:sheet.outerHTML};
 await exportSnapshot(snapshot.html,filename);
 const list=getAgencyPDFs();list.unshift(snapshot);
 try{localStorage.setItem(`crm_pdfs_${activeAgency.id}`,JSON.stringify(list));renderPastPDFs()}catch(e){alert('PDF download ho gaya, lekin browser storage full hone ki wajah se history save nahi hui.')}
})};
window.reDownloadCollectionPDF=function(id){return runExport(async()=>{const item=getAgencyPDFs().find(p=>p.id===id);if(!item)throw Error('Saved PDF nahi mila.');await exportSnapshot(item.html,item.filename||'Itinerary.pdf')})};
})();
