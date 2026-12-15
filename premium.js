/* Atelier — new editorial workspace composition, retaining existing application handlers. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.body.classList.add('atelier');
const icon='<span class="atelier-mark" aria-hidden="true">a<span>•</span></span>';
$$('.brand h2').forEach(b=>{b.innerHTML=icon+'<span class="atelier-word">travelcrm<small>THE AGENCY EDITION</small></span>'});
// Keep the agency identity in its own display, outside the product mark modified by core code.
const identity=document.createElement('div');identity.className='atelier-agency';identity.innerHTML='<span>YOUR PRIVATE WORKSPACE</span><strong>Agency workspace</strong>';$('#agency-app .sidebar nav').before(identity);
const heads={
'collection-tab':['THE TRAVEL DESK','Your journeys.','Proposals, perfectly kept.'],
'hotels-tab':['THE STAY COLLECTION','Exceptional addresses.','A private collection of places worth sharing.'],
'create-itin-tab':['THE ITINERARY STUDIO','Design a departure.','Five thoughtful steps. One remarkable journey.'],
'agency-settings-tab':['YOUR AGENCY, REFINED','The finer details.','Brand identity, travel essentials and reusable templates.']};
Object.entries(heads).forEach(([id,[k,t,d]])=>{const tab=$('#'+id);$('.section-kicker',tab).textContent=k;$('h1',tab).textContent=t;$('.repo-header .hint-text',tab).textContent=d});
const hero=document.createElement('section');hero.className='atelier-hero';hero.innerHTML='<div class="hero-topline"><span>THE ART OF GETTING AWAY</span><span class="hero-coordinate">34.08° N &nbsp; 74.80° E</span></div><div class="hero-editorial"><div class="hero-caption">YOUR NEXT GREAT ITINERARY</div><h2>Somewhere<br><em>extraordinary.</em></h2><p>Turn a destination into a journey<br>they’ll remember.</p></div><div class="hero-bottom"><span>01 — THE KASHMIR EDIT</span><span>DAL LAKE, SRINAGAR ↗</span></div>';
$('#collection-tab .repo-header').after(hero);const mainAction=$('#collection-tab .repo-header>button');mainAction.textContent='Create an itinerary ↗';mainAction.classList.add('hero-action');$('.hero-editorial',hero).append(mainAction);
const shortcuts=document.createElement('div');shortcuts.className='atelier-shortcuts';shortcuts.innerHTML='<button type="button" data-shortcut="hotels-tab"><span class="shortcut-icon">⌂</span><span><strong>Hotel collection</strong><small>Curate your stays</small></span><b>↗</b></button><button type="button" data-shortcut="agency-settings-tab"><span class="shortcut-icon">✧</span><span><strong>Your signature</strong><small>Brand & templates</small></span><b>↗</b></button>';$('#collection-tab .studio-stats').after(shortcuts);
$$('[data-shortcut]').forEach(b=>b.onclick=()=>{const i=b.dataset.shortcut==='hotels-tab'?1:3;switchAgencyTab(b.dataset.shortcut,$$('#agency-app .nav-btn')[i])});
$('.library-toolbar h3').textContent='The proposal archive';$('.library-toolbar small').textContent='Your saved journeys, ready to revisit.';$('.library-search').placeholder='Find a client or journey';
$('.studio-banner').innerHTML='<span class="atelier-seal">✦</span><div><h3>Made personal. Every time.</h3><p>Your logo, your stays, your signature on every itinerary.</p></div>';
$('.studio-footer').textContent='TRAVELCRM  /  THE AGENCY EDITION';
const filters=document.createElement('div');filters.className='atelier-archive-label';filters.innerHTML='<span>YOUR SAVED WORK</span><span>PRIVATE COLLECTION</span>';$('#collection-tab .table-wrapper').before(filters);
// Replace the old split-login composition with an editorial cover and a calm sign-in panel.
$('.login-story').innerHTML=`<div class="atelier-login-brand">${icon}<span>travelcrm<small>THE AGENCY EDITION</small></span></div><div class="atelier-login-cover"><span>AN INVITATION TO GO FURTHER</span><h1>Considered travel.<br><em>Beautifully managed.</em></h1><p>A private workspace for extraordinary journeys.</p></div><footer>THE ART OF TRAVEL, WITHOUT THE PAPERWORK.</footer>`;
$('.mobile-welcome').innerHTML=`<div class="atelier-login-brand">${icon}<span>travelcrm<small>THE AGENCY EDITION</small></span></div><div class="atelier-mobile-cover"><span>YOUR PRIVATE TRAVEL DESK</span><h1>A world of<br><em>possibilities.</em></h1><span class="cover-location">DAL LAKE · KASHMIR</span></div>`;
$('.login-card h2').textContent='Step inside.';$('.login-sub').textContent='Sign in to your agency workspace.';$('#login-form button').innerHTML='Enter workspace <span>↗</span>';
$('.login-security').textContent='EXCLUSIVELY YOUR WORKSPACE';
$$('.sidebar-note').forEach(n=>n.innerHTML='<span class="atelier-seal">✦</span><strong>Designed around you.</strong>Every detail. Every departure.');
$$('.studio-topbar').forEach(bar=>{const brand=document.createElement('div');brand.className='atelier-top-brand';brand.innerHTML=icon+'<span>travelcrm<small>AGENCY WORKSPACE</small></span>';bar.prepend(brand)});
const originalRefreshTab=window.switchAgencyTab;window.switchAgencyTab=function(...args){const result=originalRefreshTab.apply(this,args);const labels={'collection-tab':'Travel desk','hotels-tab':'Stay collection','create-itin-tab':'Itinerary studio','agency-settings-tab':'Agency settings'};$('#agency-app .topbar-breadcrumb b').textContent=labels[args[0]]||'Travel desk';return result};
function enhance(){
if(typeof activeAgency!=='undefined'&&activeAgency){$('.atelier-agency strong').textContent=activeAgency.name; const brand=$('#sidebar-agency-name'); if(brand&&!$('.atelier-word',brand))brand.innerHTML=icon+'<span class="atelier-word">travelcrm<small>THE AGENCY EDITION</small></span>';}
$$('.studio-empty').forEach(box=>{const h=$('h3',box),p=$('p',box);if(h&&box.closest('#collection-tab')){h.textContent='Your collection begins here.';p.textContent='Design your first itinerary. We’ll keep every saved proposal here, ready to share.'}else if(h&&box.closest('#hotels-tab')){h.textContent='A collection of exceptional stays.';p.textContent='Add your first property with four photographs, amenities and the details your guests will love.'}});
// Short, action-oriented mobile step buttons, with their original click handlers retained.
$$('.wizard-nav-footer button').forEach(b=>{if(b.textContent.includes('Next:'))b.textContent='Continue →';if(b.textContent.includes('Previous'))b.textContent='← Back';if(b.textContent.includes('Generate & Download'))b.textContent='Export itinerary ↓'});
}
for(const name of ['renderPastPDFs','renderAgencyHotels','initAgencyDashboard','goToItinStep']){const original=window[name];window[name]=function(...args){const result=original.apply(this,args);enhance();return result}}
// Mobile session metadata remains unobtrusive; subscription values stay in the dashboard/settings.
const tabTitle=$('#agency-app .topbar-breadcrumb b');if(tabTitle)tabTitle.textContent='Travel desk';
$('#hotels-tab .repo-header>button').textContent='＋ Add a new stay';$('#create-itin-tab .repo-header>button').textContent='Export proposal ↓';
// Strip the old number prefixes from static form section headings.
$$('.wizard-pane>h3').forEach(h=>h.textContent=h.textContent.replace(/^\d+\.\s*/,''));
enhance();
})();
