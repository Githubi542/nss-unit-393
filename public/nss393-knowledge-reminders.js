/* NSS 393 Knowledge, Malayalam NSS Geetham reference and reminders.
 * Additive only. Does not replace existing records or storage keys.
 */
(() => {
'use strict';
if (window.__NSS393_KNOWLEDGE__) return;
window.__NSS393_KNOWLEDGE__ = true;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function boot(){
  const host=$('settings');
  if(!host || $('nss393KnowledgeCard')) return;
  const card=document.createElement('section');
  card.className='card'; card.id='nss393KnowledgeCard';
  card.innerHTML=`
    <h3>📚 NSS Knowledge, Kerala & Reminders</h3>
    <p class="muted">A small reference corner for orientation, unit identity and follow-up notes. Verify local event details with the school/unit before publishing.</p>
    <details open>
      <summary><b>About NSS / എൻ.എസ്.എസ്.യെക്കുറിച്ച്</b></summary>
      <p><b>English:</b> The National Service Scheme (NSS) is a student youth-service programme that encourages community service, civic responsibility, leadership and learning through service. Its motto is <b>“Not Me, But You.”</b></p>
      <p><b>മലയാളം:</b> ദേശീയ സേവന പദ്ധതി (എൻ.എസ്.എസ്.) വിദ്യാർഥികളിൽ സാമൂഹിക ഉത്തരവാദിത്തം, സേവനമനോഭാവം, നേതൃത്വശേഷി, സഹകരണം എന്നിവ വളർത്താൻ ലക്ഷ്യമിടുന്ന യുവജന സേവന പദ്ധതിയാണ്. <b>“ഞാനല്ല, നിങ്ങളാണ്”</b> എന്ന സേവനചിന്തയാണ് ഇതിന്റെ അടിസ്ഥാന സന്ദേശം.</p>
    </details>
    <details>
      <summary><b>കേരളം / Kerala unit context</b></summary>
      <p><b>മലയാളം:</b> കേരളത്തിലെ NSS പ്രവർത്തനങ്ങളിൽ ശുചിത്വം, പരിസ്ഥിതി സംരക്ഷണം, ജലസംരക്ഷണം, ആരോഗ്യബോധവൽക്കരണം, ദുരന്തസന്നദ്ധത, സാക്ഷരത, പ്രാദേശിക സമൂഹപങ്കാളിത്തം എന്നിവയ്ക്ക് അനുയോജ്യമായ പ്രവർത്തനങ്ങൾ ഉൾപ്പെടുത്താം.</p>
      <p><b>English:</b> Suitable Kerala-focused themes include local biodiversity, water conservation, waste segregation, public-health awareness, disaster preparedness, literacy support and community participation. Choose activities based on actual local needs rather than treating this list as a mandatory annual plan.</p>
    </details>
    <details>
      <summary><b>India & civic-service reference</b></summary>
      <p>Possible themes include constitutional values, unity in diversity, road safety, voter awareness for eligible citizens, digital literacy, public cleanliness, inclusion and environmental stewardship. Keep campaign claims factual and age-appropriate.</p>
    </details>
    <details>
      <summary><b>NSS ഗീതം — മലയാളം</b></summary>
      <p><b>മനസ്സ് നന്നാകട്ടെ, മതമേതെങ്കിലും ആകട്ടെ…</b></p>
      <p class="muted">നിങ്ങൾ നൽകിയ വരിഭാഗം മാത്രം ഇവിടെ ഉൾപ്പെടുത്തിയിരിക്കുന്നു. പൂർണ്ണ ഔദ്യോഗിക ഗീതത്തിന്റെ വരികൾ ലഭ്യമാണെന്ന് സ്ഥിരീകരിച്ചിട്ടില്ല; അതിനാൽ അനുമാനിച്ച് വരികൾ ചേർത്തിട്ടില്ല. യൂണിറ്റിന്റെ അംഗീകൃത പതിപ്പ് ലഭിച്ചാൽ അതേപടി ചേർക്കാം.</p>
      <p><b>English note:</b> This is a Malayalam-language song/reference section, not an automatic word-for-word translation. Keep the Malayalam wording as the primary text.</p>
    </details>
    <div class="divider"></div>
    <h4>Remember / ഓർമ്മപ്പെടുത്തൽ</h4>
    <p class="muted">Add unit reminders such as permission follow-ups, report deadlines, kit returns or upcoming service days. These notes stay in this browser profile.</p>
    <label for="nss393ReminderText">Reminder</label>
    <input class="input" id="nss393ReminderText" maxlength="240" placeholder="e.g. Submit activity report to programme officer">
    <label for="nss393ReminderDate">Date</label>
    <input class="input" id="nss393ReminderDate" type="date">
    <label for="nss393ReminderTime">Time</label>
    <input class="input" id="nss393ReminderTime" type="time" value="09:00">
    <button type="button" class="btn" id="nss393ReminderAdd">Add reminder</button>
    <div id="nss393ReminderList" aria-live="polite"></div>
    <p class="muted">Reminder data is stored separately from volunteer records. Export your regular NSS backup as usual.</p>`;
  host.appendChild(card);
  const KEY='nss393-local-reminders-v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){return []}};
  const write=a=>{try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(_){alert('Could not save reminder. Browser storage may be full.');return false}};
  const render=()=>{
    const list=$('nss393ReminderList'); if(!list)return;
    const items=read().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
    list.innerHTML=items.length?items.map(x=>`<div class="item" style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span><b>${esc(x.text)}</b><br><small>${esc(x.date?x.date+' '+(x.time||'09:00'):'No date')}</small></span><button type="button" data-remove="${esc(x.id)}" aria-label="Delete reminder">Done / Delete</button></div>`).join(''):'<p class="muted">No reminders yet.</p>';
  };
  $('nss393ReminderAdd')?.addEventListener('click',()=>{
    const text=$('nss393ReminderText').value.trim(),date=$('nss393ReminderDate').value,time=$('nss393ReminderTime').value||'09:00';
    if(!text){alert('Enter a reminder first.');return}
    const a=read();a.push({id:'r_'+Date.now().toString(36),text,date,time,createdAt:new Date().toISOString()});
    if(write(a)){$('nss393ReminderText').value='';render();if(date)window.NSSNative?.scheduleReminder?.(a[a.length-1])?.catch?.(e=>console.warn('Reminder notification unavailable',e))}
  });
  $('nss393ReminderList')?.addEventListener('click',e=>{
    const b=e.target.closest('[data-remove]');if(!b)return;
    const removed=read().find(x=>x.id===b.dataset.remove);write(read().filter(x=>x.id!==b.dataset.remove));if(removed)window.NSSNative?.cancelReminder?.(removed.id);render();
  });
  render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
