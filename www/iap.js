/* Google Play Billing for the Android app (Stripe stays on the website). */
(function(){
  const native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
  if(!native)return;
  if(window.Capacitor.getPlatform&&window.Capacitor.getPlatform()==='ios'){
    // Apple in-app purchases (StoreKit 2 through the app's AppleIAP plugin). Our server checks Apple's signed record before adding items.
    const AP=window.Capacitor.Plugins&&window.Capacitor.Plugins.AppleIAP;
    const say=t=>{try{shMsg(t)}catch(e){alert(t)}};
    if(!AP){window.IAP={has:()=>false,buy(){say('Purchases are not available on this iPhone right now.')}};return}
    const IDS={c0:'coins_500',c1:'coins_1200',c2:'coins_3000',c3:'coins_7000',g0:'gems_50',g1:'gems_150',g2:'gems_400',pass:'season_pass',char:'custom_character'};
    const BK={};Object.keys(IDS).forEach(k=>BK[IDS[k]]=k);
    let busy=null;const seen={};
    const done=t=>{if(busy&&busy.btn){busy.btn.disabled=false;busy.btn.textContent=busy.txt}busy=null;if(t)say(t)};
    async function verify(tr,quiet){
      const item=BK[tr.product];if(!item||!tr.jws||seen[tr.id])return;
      if(!window.CLOUD||!window.CLOUD.user)return; // added after sign-in, the next time the game opens
      seen[tr.id]=1;
      try{
        const r=await window.CLOUD.pay('apple-verify',{item,product:tr.product,jws:tr.jws});
        try{await AP.finish({id:tr.id})}catch(e){}
        let got=0;try{if(window.pullGifts)got=await window.pullGifts(true)}catch(e){}
        if(!quiet)done(got?'':(r&&r.dup?'This purchase was already added to your account.':'✅ Thank you! Your purchase was added.'));
      }catch(e){delete seen[tr.id];if(!quiet)done('Payment received but not added yet: '+(e.message||e)+'. Reopen the game. It will retry by itself.')}
    }
    const retry=async()=>{try{const r=await AP.pending();for(const t of (r&&r.list)||[])await verify(t,true)}catch(e){}};
    try{AP.addListener('transaction',t=>verify(t,!busy))}catch(e){}
    setTimeout(retry,6000);setTimeout(retry,20000);
    window.IAP={
      has:item=>!!IDS[item],
      async buy(item,btn){
        if(!IDS[item])return say('This item is not available on iPhone yet.');
        if(!window.CLOUD||!window.CLOUD.user){say('Sign in first so your purchase goes to your account.');try{accountSheet()}catch(e){}return}
        if(busy)return;
        busy={btn,txt:btn?btn.textContent:''};if(btn){btn.disabled=true;btn.textContent='Opening…'}
        try{
          const r=await AP.buy({id:IDS[item]});
          if(!r||r.status==='cancelled')return done('');
          if(r.status==='pending')return done('Your purchase is waiting for approval. It will be added once Apple approves it.');
          if(r.status!=='ok')return done('Purchase did not finish. Please try again.');
          await verify(r,false);
        }catch(e){done('Purchase did not finish: '+((e&&e.message)||'try again'))}
      }
    };
    return;
  }
  // our item id -> Google Play product id
  const PLAY={c0:'coins_500',c1:'coins_1200',c2:'coins_3000',c3:'coins_7000',g0:'gems_50',g1:'gems_150',g2:'gems_400',pass:'season_pass',char:'custom_character'};
  const BACK={};Object.keys(PLAY).forEach(k=>BACK[PLAY[k]]=k);
  let ready=false,store=null,busy=null;
  const msg=t=>{try{shMsg(t)}catch(e){alert(t)}};
  const done=(ok,t)=>{if(busy&&busy.btn){busy.btn.disabled=false;busy.btn.textContent=busy.txt}busy=null;if(t)msg(t)};
  async function verify(tr){
    const tok=(tr.nativePurchase&&tr.nativePurchase.purchaseToken)||tr.purchaseId;
    const pid=(tr.products&&tr.products[0]&&tr.products[0].id)||'';
    const item=BACK[pid];if(!tok||!item)return;
    try{
      const r=await window.CLOUD.pay('play-verify',{item,product:pid,token:tok});
      try{tr.finish()}catch(e){}
      let got=0;try{if(window.pullGifts)got=await window.pullGifts(true)}catch(e){}
      done(true,got?'':(r&&r.dup?'This purchase was already added to your account.':'✅ Thank you! Your purchase was added.'));
    }catch(e){done(false,'Payment received but not added yet: '+(e.message||e)+'. Reopen the game. It will retry by itself.')}
  }
  function init(){
    if(!window.CdvPurchase||ready)return;
    const C=window.CdvPurchase;store=C.store;
    store.register(Object.values(PLAY).map(id=>({id,type:C.ProductType.CONSUMABLE,platform:C.Platform.GOOGLE_PLAY})));
    store.when().approved(tr=>verify(tr));
    store.error(e=>{if(busy)done(false,e&&e.code===C.ErrorCode.PAYMENT_CANCELLED?'':'Purchase did not finish: '+((e&&e.message)||'try again'))});
    store.initialize([C.Platform.GOOGLE_PLAY]).then(()=>{ready=true});
  }
  document.addEventListener('deviceready',init,false);setTimeout(init,1500);setTimeout(init,5000);
  window.IAP={
    has:item=>!!PLAY[item],
    async buy(item,btn){
      if(!PLAY[item])return msg(item==='vip'?'The Supporter Club can be joined on pickleballsmashers.club for now.':'This item is not sold in the app yet.');
      if(!window.CLOUD||!window.CLOUD.user){msg('Sign in first so your purchase goes to your account.');try{accountSheet()}catch(e){}return}
      init();if(!ready||!store)return msg('The Play Store is still loading. Please try again in a few seconds.');
      const p=store.get(PLAY[item],window.CdvPurchase.Platform.GOOGLE_PLAY);
      if(!p||!p.getOffer())return msg('This item is not available yet. Please try again later.');
      busy={btn,txt:btn?btn.textContent:''};if(btn){btn.disabled=true;btn.textContent='Opening…'}
      const err=await p.getOffer().order();
      if(err&&busy)done(false,err.code===window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED?'':'Purchase did not finish: '+(err.message||'try again'));
    }
  };
})();
