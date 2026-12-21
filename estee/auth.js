/* Sign-in and data load for hospro.co.uk/estee. Uses the Estee Firebase project set in estee-config.js. */
(function(){
  const app=firebase.initializeApp(window.ESTEE_FIREBASE,'estee');
  const domain=window.ESTEE_LOGIN_DOMAIN||'estee.portal';
  const auth=app.auth(),db=app.firestore();
  const $=(id)=>document.getElementById(id);
  const toEmail=(u)=>{u=u.trim().toLowerCase();return u.includes('@')?u:u+'@'+domain;};
  $('es-form').addEventListener('submit',async(e)=>{e.preventDefault();$('es-msg').textContent='';
    try{await auth.signInWithEmailAndPassword(toEmail($('es-user').value),$('es-pass').value);}
    catch(err){$('es-msg').textContent=err.code==='auth/too-many-requests'?'Too many attempts. Try again in a few minutes.':'That user name or password is not right.';}});
  $('es-out').addEventListener('click',()=>auth.signOut());
  auth.onAuthStateChanged(async(user)=>{
    if(!user){$('es-app').hidden=true;$('es-login').hidden=false;document.body.classList.add('es-login-on');return;}
    $('es-login').hidden=true;document.body.classList.remove('es-login-on');$('es-who').textContent=user.email.replace('@'+domain,'');
    try{
      const snap=await db.collection('estee_dashboard').doc('snapshot').get();
      if(!snap.exists)throw new Error('No data has been published yet.');
      const data=JSON.parse(snap.data().json);
      // Supplier bills are kept one document per hotel as tab-separated text.
      const F=['supplier','bill_number','bill_date','net','total','due','status','paid_on'];
      const ST={P:'PAID',A:'AUTHORISED',D:'DRAFT',S:'SUBMITTED'};
      for(const h of ['darlington','dumfries','sheffield','sthelens']){
        if(data.datasets['bills_'+h])continue;
        const b=await db.collection('estee_dashboard').doc('bills_'+h).get();
        if(!b.exists)continue;
        data.datasets['bills_'+h]=String(b.data().tsv||'').split('\n').filter(Boolean).map((line,i)=>{
          const v=line.split('\t');const r={bill_id:h+'-'+i};F.forEach((f,j)=>r[f]=v[j]==null?'':v[j]);
          r.net=+r.net||0;r.total=+r.total||0;r.due=+r.due||0;r.status=ST[r.status]||r.status;return r;});
      }
      // Twelve months of Xero P&L: one line per hotel and account, with a value for each month.
      if(!data.datasets.pl12){
        const p=await db.collection('estee_dashboard').doc('pl12').get();
        if(p.exists){const L=String(p.data().tsv||'').split('\n');const months=(L[0]||'').split('\t')[1].split(',');
          data.datasets.pl12=L.slice(1).filter(Boolean).map((l)=>{const v=l.split('\t');
            return {hotel:v[0],section:v[1],account:v[2],values:String(v[3]||'').split(',').map((x)=>x===''?0:+x),months};});}
      }
      // Figures that must not sit in the public page: board findings, balance sheets, Brandon Hall.
      const ex=await db.collection('estee_dashboard').doc('extras').get();
      if(ex.exists&&window.esteeApplyExtras)window.esteeApplyExtras(ex.data(),data);
      window.esteeDB=db;window.esteeUser=user.email.replace('@'+domain,'');
      $('es-app').hidden=false;window.esteeLoad(data);
    }catch(err){
      $('es-app').hidden=true;$('es-login').hidden=false;document.body.classList.add('es-login-on');
      $('es-msg').textContent=err.code==='permission-denied'?'Your login does not have access to this dashboard.':String(err.message||err);
      auth.signOut();
    }
  });
})();
