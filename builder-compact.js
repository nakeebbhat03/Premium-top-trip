/* Scoped builder/settings refinements. Existing storage and PDF fields preserved. */
(()=>{
const byId=id=>document.getElementById(id);
const context=document.querySelector('.studio-context');if(context)context.hidden=true;
['it-phone','it-region-select'].forEach(id=>{const el=byId(id);if(el){el.closest('.form-grid > div').hidden=true;el.value='';}});
const old=byId('it-title'),select=document.createElement('select');select.id='it-title';select.setAttribute('aria-label','Package title from Settings');old.replaceWith(select);
function syncTitles(){if(typeof activeAgency==='undefined'||!activeAgency)return;const st=getAgencySettings(),current=select.value,items=st.overviews||[];select.replaceChildren(new Option('Select package introduction title',''));items.forEach(item=>select.add(new Option(item.title,item.title)));if(items.some(o=>o.title===current))select.value=current;else select.value='';}
function chooseTitle(){const items=getAgencySettings().overviews||[],index=items.findIndex(o=>o.title===select.value);if(index>=0){byId('it-overview-picker').value=String(index);byId('it-overview-text').value=items[index].text;}renderItineraryPDF();select.dispatchEvent(new Event('input',{bubbles:true}));}
select.addEventListener('change',chooseTitle);
const init=window.initItineraryBuilder;window.initItineraryBuilder=function(...args){const result=init.apply(this,args);syncTitles();return result;};
const save=window.saveAgencySettingsObj;window.saveAgencySettingsObj=function(...args){const result=save.apply(this,args);syncTitles();return result;};
const apply=window.applyOverviewTemplate;window.applyOverviewTemplate=function(index){const result=apply.apply(this,arguments);const ov=getAgencySettings().overviews?.[index];if(ov){syncTitles();select.value=ov.title;renderItineraryPDF();}return result;};
// Service region is no longer collected by Create; do not export a hidden default.
const render=window.renderItineraryPDF;window.renderItineraryPDF=function(...args){byId('it-region-select').value='';return render.apply(this,args);};
const hero=document.querySelector('.dashboard-hero');if(hero){const photos=['assets/journey-banner.jpg','assets/dashboard-gulmarg.jpg','assets/kashmir-hero.jpg','assets/dashboard-dal-lake.jpg'];const slides=document.createElement('div');slides.className='dashboard-photo-slides';slides.setAttribute('aria-hidden','true');photos.forEach((src,i)=>{const img=document.createElement('img');img.src=src;img.alt='';img.className=i===0?'active':'';slides.append(img)});hero.prepend(slides);let i=0;setInterval(()=>{if(document.hidden||!hero.closest('.tab-section.active')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;slides.children[i].classList.remove('active');i=(i+1)%photos.length;slides.children[i].classList.add('active')},5000);}
if(typeof activeAgency!=='undefined'&&activeAgency)syncTitles();
})();
