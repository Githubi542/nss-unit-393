/* Compatibility facade retained from earlier development baseline.
 * The actual implementation now lives in nss393-editorial.js to avoid duplicate
 * report generators and duplicate location injection. Load editorial first.
 */
(()=>{
 const e=window.NSS393_EDITORIAL;
 if(!e)return;
 window.NSS393LocalContent={
  saveLocation:e.saveLocation, resetLocation:e.resetLocation, openIdentity:e.openIdentity,
  readFields:e.get, locationLine:(p)=>[p.locality,p.taluk,p.district,p.state,p.country].filter(Boolean).join(', '),
  insertTemplate:e.insertNewsTemplate, version:'1.0.0'
 };
})();
