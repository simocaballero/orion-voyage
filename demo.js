// All operations here are simulations. No requests or credentials are saved.
const demoData = document.getElementById('orion-dashboard-data');
const demoSite = JSON.parse(demoData.textContent);
const demoRoot = new URL('./', location.href).href.slice(0,-1);
const demoText=(fr,ar,en)=>({fr,ar,en})[demoSite.lang];
const demoTitle=demoText('Simulation de réservation','محاكاة الحجز','Booking simulation');
const demoNotice=demoText('Démonstration uniquement. Rien n’a été envoyé ni réservé.','تجربة فقط، لم يتم إرسال أي طلب أو تأكيد أي حجز.','Demo only. Nothing was sent or booked.');
const demoHint=demoText('Démo · Utilisez des données fictives.','نسخة تجريبية · استعمل بيانات وهمية.','Demo · Use fictional details.');
const demoHome=demoRoot+'/index.html'+(demoSite.lang==='fr'?'':'?lang='+demoSite.lang);
Object.assign(demoSite.config,{base:demoRoot,api:demoRoot+'/demo',clientUrl:demoRoot+'/demo-client'});
demoSite.policy.confirmation=demoNotice;
demoData.textContent=JSON.stringify(demoSite);
const demoSession={csrf:'demo',account:null,mode:'login',favorites:[],contentFavorites:[],mailEnabled:false,mailUnavailable:demoNotice};
const demoOrders=[];
function demoHub(){
 const title=demoText('Mes réservations','حجوزاتي','My bookings');
 const trips=demoSite.trips.filter(t=>demoSession.favorites.includes(t.id));
 const items=demoOrders.map(b=>'<p>'+b.reference+' · '+esc(b.trip.name)+' · '+(b.amounts.total/100)+' MAD</p>').join('');
 return '<section class="orion-client-hub"><header class="orion-hub-header"><h1>'+title+'</h1><form data-client-hub-form><button name="action" value="logout" class="btn">'+demoText('Se déconnecter','تسجيل الخروج','Sign out')+'</button></form></header><p id="accountFeedback"></p><p>'+demoNotice+'</p><br>'+ (items||'<p>'+demoText('Aucune réservation','لا توجد حجوزات','No bookings')+'</p>')+'<br><h2>'+demoText('Mes favoris','المفضلة','Favorites')+'</h2>'+trips.map(t=>'<p><a href="#trip/'+encodeURIComponent(t.id)+'">'+esc(t.name)+'</a></p>').join('')+'<br><a class="btn" href="#trips">'+demoText('Nos voyages','رحلاتنا','Our trips')+'</a></section>';
}
async function demoRequest(input,init={}){
 const url=new URL(input,location.href), b=new URLSearchParams(init.body), act=b.get('action')||url.searchParams.get('action');
 const reply=(data,ok=true)=>({ok,status:ok?200:422,json:async()=>data});
 if(url.hash==='#assistant'||b.has('shortcut')||act==='request_contact'){
   const key=b.get('shortcut');
   const q=(b.get('message')||'').toLowerCase();
   const available=demoSite.trips.filter(t=>t.departures.length);
   const found=available.filter(t=>t.name.toLowerCase().split(/[ ,&-]+/).some(w=>w.length>3&&q.includes(w)));
   const path=key==='tailored'?demoSite.config.tailoredUrl:key==='contact'?'./contact.html?lang='+demoSite.lang:'';
   return reply({message:act==='request_contact'?demoNotice:demoText('Suggestions de la démo','اقتراحات النسخة التجريبية','Demo suggestions'),sent:true,lang:demoSite.lang,
    links:path?[{href:path,label:demoText('Ouvrir','فتح','Open')}]:[],
    cards:path?[]:(found.length?found:available).slice(0,3).map(t=>({title:t.name,tripId:t.id,facts:[t.departures[0].label,t.departures[0].cityLabel],fare:t.price+' MAD',programme:{href:demoHome+'#trip/'+t.id,label:demoText('Programme','البرنامج','Itinerary')},action:{href:demoHome+'#reserve/'+t.id,label:demoText('Réserver','احجز','Book')}}))});
 }
 if(act==='quote')return reply({error:demoText('Code promo indisponible en démo','رمز الخصم غير متاح في النسخة التجريبية','Promo codes unavailable in demo')},false);
 if(act==='book'&&window.demoAmounts){
   const trip=demoSite.trips.find(t=>t.id===b.get('slug'));
   const order={reference:'DEMO-'+String(demoOrders.length+1).padStart(3,'0'),amounts:{...window.demoAmounts},trip};
   if(demoSession.account&&trip)demoOrders.push(order);
   return reply(order);
 }
 if(url.pathname.endsWith('/demo-client')){
   if(['create_account','account_login'].includes(act)){
     demoSession.account={name:'Demo'};demoSession.accountLabel=demoText('Mon espace','حسابي','My account');
   }else if(act==='logout'){demoSession.account=null;demoOrders.length=0;demoSession.favorites=[];demoSession.contentFavorites=[];demoSession.accountLabel=demoText('Se connecter','تسجيل الدخول','Sign in');}
   else if(act==='set_favorite'){
     const list=b.has('slug')?'favorites':'contentFavorites',id=b.get('slug')||b.get('key')||b.get('content');
     demoSession[list]=demoSession[list].filter(x=>x!==id);if(b.get('favorite')==='1'&&id)demoSession[list].push(id);
   }else if(act==='import_favorites'){
     demoSession.favorites=JSON.parse(b.get('slugs')||'[]');demoSession.contentFavorites=JSON.parse(b.get('content')||'[]');
   }else if(act) return reply({error:demoNotice},false);
   return reply({...demoSession,hub:demoSession.account?demoHub():null});
 }
 return reply({message:demoNotice});
}
document.addEventListener('submit',e=>{
 if(!e.target.matches('[data-project-form]'))return;
 e.preventDefault();e.stopImmediatePropagation();toast(demoNotice);
},true);
function demoHints(){
 document.querySelectorAll('form[data-form="reserve"],form[data-project-form],form[data-form="question"],.account-panel form:not([data-client-hub-form])').forEach(f=>{
   if(f.querySelector('[data-demo-hint]'))return;
   const hint=document.createElement('small');hint.dataset.demoHint='';hint.className='wide';hint.textContent=demoHint;
   f.prepend(hint);
 });
}
new MutationObserver(demoHints).observe(document.getElementById('main'),{subtree:true,childList:true});
demoHints();
