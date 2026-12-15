/* Export from a visible, unscaled staging document, never the hidden mobile preview. */
(()=>{
let busy=false;
const waitFrame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
async function exportSnapshot(html,filename){
 if(typeof window.html2pdf!=='function')throw Error('PDF library load nahi hui. Internet connection check karke page reload karein.');
 const stage=document.createElement('div');stage.className='pdf-export-stage';
 stage.style.cssText='position:absolute;left:0;top:0;width:794px;display:block;visibility:visible;opacity:1;background:#fff;z-index:2147483000;pointer-events:none;';
 stage.innerHTML=html;const doc=stage.querySelector('.pdf-a4-sheet');
 if(!doc)throw Error('Saved document ka content nahi mila. Please itinerary dobara generate karein.');
 doc.removeAttribute('id');doc.classList.add('pdf-export-document');
 doc.style.cssText+=';display:block!important;visibility:visible!important;opacity:1!important;transform:none!important;width:794px!important;min-width:794px!important;max-width:794px!important;height:auto!important;overflow:visible!important;margin:0!important;box-shadow:none!important;';
 document.body.append(stage);
 try{
  if(document.fonts?.ready)await document.fonts.ready;
  await Promise.all([...doc.querySelectorAll('img')].map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve()));
  await waitFrame();
  const worker=html2pdf().set({margin:0,filename,image:{type:'jpeg',quality:.97},html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['.pdf-day-card','.pdf-hotel-showcase-item','.pdf-price-row']}}).from(doc);
  await worker.toCanvas();
  const canvas=await worker.get('canvas');
  if(!canvas||!canvas.width||!canvas.height)throw Error('PDF render nahi hua. Please retry.');
  // Validate actual pixels, not just that a downloadable file was created.
  const ctx=canvas.getContext('2d',{willReadFrequently:true});const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let ink=0;const stride=Math.max(4,Math.floor(pixels.length/50000/4)*4);
  for(let i=0;i<pixels.length;i+=stride)if(pixels[i+3]>0&&(pixels[i]<238||pixels[i+1]<238||pixels[i+2]<238))ink++;
  if(ink<20)throw Error('PDF blank render hua. Download rok diya gaya; page refresh karke retry karein.');
  await worker.toPdf().save();
 }finally{stage.remove()}
}
async function runExport(task){if(busy)return;busy=true;const buttons=[...document.querySelectorAll('button[onclick*="exportItineraryPDF"],button[onclick*="reDownloadCollectionPDF"]')];buttons.forEach(b=>{b.dataset.exportDisabled=String(b.disabled);b.disabled=true;b.setAttribute('aria-busy','true')});try{await task()}catch(e){console.error('PDF export failed:',e);alert(e.message||'PDF export failed. Please try again.')}finally{busy=false;buttons.forEach(b=>{b.disabled=b.dataset.exportDisabled==='true';b.removeAttribute('aria-busy');delete b.dataset.exportDisabled})}}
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
