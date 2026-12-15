/* Presentation-only PDF designs; client data and calculations remain unchanged. */
(()=>{
const designs=[{id:'signature',name:'Signature · Teal & Gold',note:'Diamond cover · classic proposal',heads:['Package Overview','Night Stay Schedule','Day-wise Plan','Your Accommodation'],pricing:'Package Pricing & Private Transport',terms:'Terms & Conditions',cancel:'Cancellation Policy'}, {id:'organic',name:'Scrapbook · Pinned Journal',note:'Pinned photos · rounded travel journal',heads:['Your Escape at a Glance','Where You Will Unwind','Your Daily Discoveries','Handpicked Stays'],pricing:'Your Travel Investment',terms:'Before You Travel',cancel:'Changes & Cancellations'}, {id:'arches',name:'Heritage · Arches',note:'Four arches · editorial journey',heads:['The Journey','A Route to Remember','Chapters of Your Journey','Rest Along the Way'],pricing:'The Details of Your Stay',terms:'Booking Essentials',cancel:'If Your Plans Change'}];
let current='signature';
function key(){return 'travelcrm.pdf-template.'+(typeof activeAgency!=='undefined'&&activeAgency?activeAgency.id:'guest')}
function selected(){try{const id=localStorage.getItem(key());return designs.find(d=>d.id===id)||designs[0]}catch(_){return designs[0]}}
const box=document.createElement('section');box.className='pdf-template-gallery';box.setAttribute('aria-label','PDF template gallery');box.innerHTML='<h3>Choose your PDF design</h3><p>Same trip details. Three distinct presentations. Your choice is saved for this agency.</p><div class="template-choice-grid">'+designs.map(d=>`<button type="button" class="template-choice" data-pdf-template="${d.id}" aria-pressed="false"><span class="template-mini mini-${d.id}" aria-hidden="true"><span class="mini-photos"><i></i><i></i><i></i><i></i></span><b>YOUR KASHMIR JOURNEY</b><span class="mini-rule"></span><span class="mini-rule"></span><span class="mini-rule"></span></span><strong>${d.name}</strong><small>${d.note}${d.id==='signature'?' · Default':''}</small></button>`).join('')+'</div><p class="template-selected" aria-live="polite"></p>';
const pane=document.getElementById('itin-step-5');pane.insertBefore(box,pane.firstChild);
box.querySelectorAll('[data-pdf-template]').forEach(b=>b.onclick=()=>{current=b.dataset.pdfTemplate;try{localStorage.setItem(key(),current)}catch(_){}window.renderItineraryPDF()});
const original=window.renderItineraryPDF;
window.renderItineraryPDF=function(...args){
 const result=original.apply(this,args),d=selected();current=d.id;
 const sheet=document.getElementById('live-pdf-sheet');sheet.classList.remove('design-signature','design-organic','design-arches');sheet.classList.add('design-'+d.id);sheet.dataset.pdfTemplate=d.id;
 box.querySelectorAll('[data-pdf-template]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pdfTemplate===d.id)));box.querySelector('.template-selected').textContent='Selected: '+d.name;
 const headings=[...sheet.querySelectorAll('.pdf-sec-heading')];headings.forEach(h=>{const text=h.textContent;if(text.includes('Overview'))h.textContent=d.heads[0];else if(text.includes('Night'))h.textContent=d.heads[1];else if(text.includes('Day Wise'))h.textContent=d.heads[2];else if(text.includes('Accommodation'))h.textContent=d.heads[3]});
 const pricing=sheet.querySelector('.pdf-pricing-summary>strong');if(pricing)pricing.textContent=d.pricing;
 const policies=sheet.querySelectorAll('.pdf-policies-grid>div>strong');if(policies[0])policies[0].textContent=d.terms;if(policies[1])policies[1].textContent=d.cancel;
 sheet.querySelectorAll('.pdf-day-card').forEach((card,i)=>{card.dataset.dayNumber=String(i+1).padStart(2,'0')});
 sheet.querySelectorAll('.pdf-hotel-showcase-item').forEach((card,i)=>{card.dataset.stayLabel=(d.id==='arches'?'RESIDENCE ':d.id==='organic'?'YOUR STAY ':'ACCOMMODATION ')+String(i+1).padStart(2,'0');const text=card.firstElementChild;const label=[...text.querySelectorAll('div')].find(el=>el.textContent==='AMENITIES');if(label)label.textContent=d.id==='organic'?'COMFORTS INCLUDED':d.id==='arches'?'AT YOUR RESIDENCE':'AMENITIES';});
 const hero=sheet.querySelector('.pdf-hero-banner');if(hero){hero.style.background='';const photos=hero.querySelectorAll('.pdf-hero-collage img');photos.forEach((im,i)=>{const frame=document.createElement('div');frame.className='cover-photo-frame photo-'+i;im.before(frame);frame.append(im)});if(d.id!=='signature'){const copy=hero.firstElementChild,collage=hero.querySelector('.pdf-hero-collage');if(collage){hero.insertBefore(collage,copy)} }}
if(d.id==='signature'){
 const hero=sheet.querySelector('.pdf-hero-banner'),body=sheet.querySelector('.pdf-body-pad'),contact=sheet.querySelector('.pdf-contact-strip');
 hero.classList.add('reference-signature-hero');
 const copy=hero.firstElementChild;copy.classList.add('signature-cover-copy');
 const brand=copy.firstElementChild;brand.classList.add('signature-brand');
 const official=document.createElement('div');official.className='signature-official';official.textContent='OFFICIAL TRAVEL ITINERARY';brand.after(official);
 const region=document.createElement('div');region.className='signature-region';region.textContent=document.getElementById('it-region-select').value||'';copy.querySelector('.pdf-hero-title').after(region);
 const pill=copy.querySelector('.pdf-hero-pill');pill.textContent='';const duration=document.createElement('b');duration.textContent=getActiveDurationText();const tier=document.createElement('span');tier.textContent=(document.getElementById('it-tier-select').value||'')+' PACKAGE';pill.append(duration,tier);
 const client=copy.querySelector('.pdf-hero-client');client.classList.add('signature-prepared');hero.after(client);
 const overviewHeading=body.querySelector('.pdf-sec-heading');
 if(overviewHeading&&overviewHeading.textContent==='Package Overview'){
  const overview=overviewHeading.nextElementSibling,section=document.createElement('section');section.className='signature-overview-block';client.after(section);section.append(overviewHeading);if(overview?.tagName==='P')section.append(overview);if(contact)section.append(contact);
 }else if(contact)client.after(contact);
 sheet.querySelectorAll('.pdf-day-card').forEach((card,i)=>{
  const oldTitle=card.querySelector('strong'),oldMeta=card.querySelector('.pdf-day-meta'),paragraph=card.querySelector('p');
  const number=document.createElement('div');number.className='signature-day-number';const label=document.createElement('small');label.textContent='DAY';const num=document.createElement('b');num.textContent=String(i+1).padStart(2,'0');number.append(label,num);
  const content=document.createElement('div');content.className='signature-day-content';const heading=document.createElement('div');heading.className='signature-day-heading';const title=document.createElement('strong');title.textContent=itineraryDays[i]?.title||'Sightseeing & Leisure';const date=document.createElement('span');date.textContent=getDayCalendarDate(i)||'';heading.append(title,date);content.append(heading);if(oldMeta)content.append(oldMeta);if(paragraph)content.append(paragraph);card.replaceChildren(number,content);
 });
}
 // Keep the night route directly below pricing, with its original data intact.
 const nightHeading=[...sheet.querySelectorAll('.pdf-sec-heading')].find(h=>h.textContent===d.heads[1]);
 if(nightHeading){const nights=nightHeading.nextElementSibling,pricingBlock=sheet.querySelector('.pdf-pricing-summary');if(pricingBlock&&nights){pricingBlock.after(nightHeading);nightHeading.after(nights)}}
 const footer=document.createElement('div');footer.className='pdf-design-footer';footer.textContent=d.id==='signature'?'THOUGHTFULLY PLANNED · YOUR PRIVATE JOURNEY':d.id==='organic'?'YOUR JOURNEY. YOUR MEMORIES.':'A JOURNEY TO REMEMBER · CURATED WITH CARE';sheet.append(footer);
 return result;
};
if(typeof activeAgency!=='undefined'&&activeAgency)window.renderItineraryPDF();
})();
