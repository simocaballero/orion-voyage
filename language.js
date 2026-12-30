(()=>{
 const url=new URL(location.href);
 const lang=url.searchParams.get('lang');
 const name=url.pathname.split('/').pop()||'index.html';
 const base=name.replace(/(?:-ar|-en)?\.html$/,'');
 const file=base+(['ar','en'].includes(lang)?'-'+lang:'')+'.html';
 if(file!==name) location.replace('./'+file+url.search+url.hash);
})();

// Revalidate on subsequent visits, without interrupting an open form.
if (window.isSecureContext && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./orion-sw.js', {scope:'./',updateViaCache:'none'})
    .catch(error => console.warn('Orion update unavailable', error));
}
