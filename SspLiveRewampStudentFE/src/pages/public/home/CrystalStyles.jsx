// export function CrystalStyles() {
//   return (
//       <style>{`
//             @keyframes cpTicker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
//             @keyframes cpFadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
//             @keyframes cpFloatSoft{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-8px,0)}}
//             @keyframes cpShine{0%{transform:translateX(-130%)}100%{transform:translateX(130%)}}
    
//     @keyframes cpPulseLine{0%,100%{opacity:.35}50%{opacity:1}}
    
//             .crystal-pro-page{min-height:100vh;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#073F3A;background:radial-gradient(circle at 12% 0%,rgba(45,212,191,.24),transparent 28%),radial-gradient(circle at 92% 8%,rgba(14,165,233,.16),transparent 30%),linear-gradient(180deg,#F0FDFA 0%,#ECFEFF 42%,#FFFFFF 100%);overflow-x:hidden}
//             .cp-container{width:min(1120px,calc(100% - 36px));margin:0 auto}
//             .cp-nav{position:sticky;top:0;z-index:100;height:70px;padding:0 clamp(18px,4vw,48px);display:flex;align-items:center;justify-content:space-between;gap:16px;background:rgba(240,253,250,.88);border-bottom:1px solid rgba(13,148,136,.14);backdrop-filter:blur(18px)}
    
    
//     .cp-logo{border:0;background:transparent;cursor:pointer;font-size:23px;font-weight:950;letter-spacing:-1.2px;color:#073F3A;line-height:1;display:inline-flex;align-items:center;gap:2px;padding:6px 8px 6px 0}.cp-logo span{background:linear-gradient(135deg,#0D9488,#0EA5E9);-webkit-background-clip:text;background-clip:text;color:transparent}
    
    
    
//             .cp-nav-links,.cp-nav-actions{display:flex;align-items:center;gap:8px}.cp-nav button{cursor:pointer}.cp-nav-links button{border:0;background:transparent;color:#5EAAA2;font-size:14px;font-weight:800;padding:9px 13px;border-radius:999px;transition:.22s ease}.cp-nav-links button:hover{background:rgba(13,148,136,.08);color:#0D9488}
//             .cp-nav-secondary,.cp-nav-primary,.cp-btn{border:0;border-radius:999px;font-weight:900;transition:transform .2s ease,box-shadow .2s ease,background .2s ease}.cp-nav-secondary{background:rgba(255,255,255,.74);color:#0D9488;border:1px solid rgba(13,148,136,.20);padding:10px 18px;font-size:13px}.cp-nav-primary{background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff;padding:11px 22px;font-size:13px;box-shadow:0 14px 30px rgba(13,148,136,.22)}.cp-nav-primary:hover,.cp-btn:hover,.cp-nav-secondary:hover{transform:translateY(-2px)}
//             .cp-hero{position:relative;padding:clamp(38px,5vw,68px) 0 64px;overflow:hidden}.cp-hero:before{content:"";position:absolute;right:-18vw;top:-18vw;width:62vw;height:62vw;border-radius:999px;background:rgba(14,165,233,.16);opacity:.72;pointer-events:none;z-index:0}.cp-hero:after{content:"";position:absolute;right:-7vw;top:-120px;width:58vw;height:calc(100% + 240px);background:linear-gradient(115deg,transparent 0 32%,rgba(224,242,254,.74) 32% 100%);pointer-events:none;z-index:0}
            
            
            
//     .cp-hero-grid{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1.22fr) minmax(320px,.78fr);gap:clamp(24px,4vw,48px);align-items:center}
    
            
//             .cp-hero-copy{animation:cpFadeUp .7s cubic-bezier(.16,1,.3,1) both}
            
            
            
//             .cp-kicker,.cp-section-label{display:inline-flex;align-items:center;width:fit-content;background:rgba(13,148,136,.08);color:#0D9488;border:1px solid rgba(13,148,136,.14);border-radius:999px;padding:6px 15px;font-size:11px;font-weight:950;text-transform:uppercase;letter-spacing:1.3px}
            
//     .cp-hero h1{margin:24px 0 18px;max-width:760px;font-size:clamp(42px,5.55vw,70px);line-height:.98;letter-spacing:-3px;font-weight:950;color:#073F3A}
    
    
//     .cp-type-line{display:inline-flex;align-items:baseline;gap:.18em;min-height:1.08em;white-space:nowrap;overflow:visible;max-width:100%}.cp-real-word{display:inline-block;flex:0 0 auto;background:linear-gradient(135deg,#0D9488,#0EA5E9);-webkit-background-clip:text;background-clip:text;color:transparent}.cp-gradient-text{position:relative;display:inline-block;min-width:12.8ch;min-height:1.05em;background:linear-gradient(135deg,#0D9488,#0EA5E9);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap}.cp-cursor{position:absolute;left:100%;top:.02em;display:inline-block;color:#0D9488;opacity:.8;margin-left:.08em;animation:none!important;transform:none!important}
    
    
//             .cp-hero p{max-width:520px;margin:0 0 32px;color:#2D7A73;font-size:17px;line-height:1.8}.cp-actions{display:flex;flex-wrap:wrap;gap:12px}.cp-btn{cursor:pointer;padding:15px 28px;font-size:14px}.cp-btn-solid{color:#fff;background:linear-gradient(135deg,#0D9488,#0EA5E9);box-shadow:0 18px 36px rgba(13,148,136,.24)}.cp-btn-light{color:#0D9488;background:rgba(255,255,255,.90);border:1px solid rgba(13,148,136,.16)}
//             .cp-visual{position:relative;min-height:520px;animation:cpFadeUp .7s cubic-bezier(.16,1,.3,1) .12s both}.cp-aurora-panel{position:relative;width:min(100%,520px);height:520px;border-radius:0;overflow:visible;background:transparent;border:0;box-shadow:none;transform:translateZ(0)}.cp-aurora-panel:before{content:"";position:absolute;right:-120px;top:-95px;width:330px;height:330px;border-radius:999px;background:radial-gradient(circle,rgba(45,212,191,.22),transparent 70%);animation:cpFloatSoft 7s ease-in-out infinite;pointer-events:none}.cp-aurora-panel:after{content:"";position:absolute;right:-170px;bottom:-100px;width:280px;height:280px;border-radius:999px;background:radial-gradient(circle,rgba(14,165,233,.15),transparent 72%);animation:cpFloatSoft 8s ease-in-out infinite reverse;pointer-events:none}.cp-aurora-shape{display:none}.cp-orbit-wrap{position:absolute;left:50%;top:50%;width:360px;height:360px;transform:translate(-50%,-50%)}.cp-orbit-ring{position:absolute;inset:28px;border-radius:999px;border:1.5px dashed rgba(13,148,136,.28);animation:cpOrbitBreath 5.5s ease-in-out infinite}.cp-orbit-ring:before{content:"";position:absolute;inset:58px;border-radius:999px;border:1px solid rgba(14,165,233,.16)}.cp-orbit-core{position:absolute;left:50%;top:50%;z-index:8;width:118px;height:118px;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:translate(-50%,-50%);color:#fff;background:linear-gradient(135deg,#0D9488,#0EA5E9);box-shadow:0 24px 48px rgba(13,148,136,.22),inset 0 0 0 1px rgba(255,255,255,.18);animation:cpFloatSoft 4.8s ease-in-out infinite}.cp-orbit-core span{font-size:14px;font-weight:950;letter-spacing:2px;line-height:1}.cp-orbit-core strong{margin-top:8px;font-size:30px;font-weight:950;letter-spacing:.3px;line-height:1}
            
            
            
            
//     .cp-orbit-wrap{position:absolute;left:50%;top:50%;width:370px;height:370px;transform:translate(-50%,-50%);overflow:visible}.cp-orbit-belt{position:absolute;inset:0;z-index:5;transform-origin:50% 50%;animation:cpSolarOrbit 18s linear infinite;will-change:transform}.cp-orbit-belt:hover{animation-play-state:paused}.cp-orbit-node{position:absolute;left:50%;top:50%;width:0;height:0;transform:rotate(var(--angle)) translateX(176px);transform-origin:0 0}.cp-orbit-chip{position:absolute;left:0;top:0;z-index:6;border-radius:999px;padding:8px 15px;background:rgba(255,255,255,.94);box-shadow:0 14px 34px rgba(13,148,136,.11);font-size:14px;font-weight:950;white-space:nowrap;color:var(--orbit-color);border:1.5px solid var(--orbit-color);transform:translate(-50%,-50%) rotate(var(--counter));transition:transform .22s ease,box-shadow .22s ease,background .22s ease,color .22s ease,border-color .22s ease;animation:cpSolarCounter 18s linear infinite;will-change:transform}.cp-orbit-node:hover .cp-orbit-chip{animation-play-state:paused;transform:translate(-50%,-50%) rotate(var(--counter)) scale(1.06);box-shadow:0 22px 46px rgba(13,148,136,.18);background:linear-gradient(135deg,#0D9488,#0EA5E9)!important;color:#fff!important;border-color:transparent!important}@keyframes cpOrbitBreath{0%,100%{transform:scale(1);opacity:.74}50%{transform:scale(1.04);opacity:1}}@keyframes cpSolarOrbit{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes cpSolarCounter{from{transform:translate(-50%,-50%) rotate(var(--counter))}to{transform:translate(-50%,-50%) rotate(calc(var(--counter) - 360deg))}}
            
//             .cp-detail-stack{display:flex;flex-direction:column;gap:16px}.cp-detail-card{--accent:#0D9488;--mx:50%;--my:50%;:0deg;position:relative;isolation:isolate;overflow:hidden;border-radius:26px;background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(240,253,250,.76));border:1px solid rgba(13,148,136,.14);box-shadow:0 12px 28px rgba(13,148,136,.055);cursor:pointer;transform:translate3d(0,0,0);backface-visibility:hidden;transition:transform .34s cubic-bezier(.22,1,.36,1),border-color .28s ease,box-shadow .34s cubic-bezier(.22,1,.36,1),background .42s ease,color .28s ease;will-change:transform,box-shadow}.cp-detail-card:before{content:"";position:absolute;inset:0 auto 0 0;width:5px;background:linear-gradient(180deg,var(--accent),#7DD3FC);opacity:.78;transition:opacity .32s ease,background .32s ease;z-index:0}.cp-detail-card:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.40),transparent 38%);opacity:0;pointer-events:none;transition:opacity .28s ease;z-index:0}.cp-detail-card>*{position:relative;z-index:1}.cp-detail-card.open:before{background:rgba(255,255,255,.38);opacity:.88}.cp-detail-card:hover{transform:translate3d(0,-4px,0);border-color:rgba(13,148,136,.28);box-shadow:0 20px 46px rgba(13,148,136,.11)}.cp-detail-card:hover:after{opacity:.72}.cp-detail-card.open:hover{box-shadow:0 26px 62px rgba(13,148,136,.18)}.cp-detail-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(190px,300px);align-items:center;gap:22px;padding:24px 28px;transition:padding .34s cubic-bezier(.22,1,.36,1)}.cp-detail-copy h3{margin:10px 0 7px;font-size:23px;line-height:1.18;color:#083F3A;letter-spacing:-.6px;transition:color .28s ease}.cp-detail-copy p{margin:0;max-width:620px;color:#3B8079;font-size:14px;line-height:1.65;transition:color .28s ease}.cp-detail-card .cp-class-tag{background:rgba(13,148,136,.075);color:var(--accent);border:1px solid rgba(13,148,136,.10);transition:background .28s ease,color .28s ease,border-color .28s ease}.cp-detail-meta-box{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:12px}.cp-detail-meta{justify-content:flex-end;margin:0}.cp-detail-meta span{background:rgba(13,148,136,.065);color:#0D9488;transition:background .28s ease,color .28s ease,border-color .28s ease}
//     .cp-detail-toggle{
//       flex:0 0 auto;
//       position:relative;
//       display:inline-flex;
//       align-items:center;
//       justify-content:center;
//       box-shadow:0 10px 22px rgba(13,148,136,.10);
//       transition:
//         transform .28s cubic-bezier(.22,1,.36,1),
//         background .28s ease,
//         color .28s ease,
//         border-color .28s ease,
//         box-shadow .28s ease;
//       will-change:transform;
//     }
    
//     .cp-detail-toggle:hover{
//       transform:translate3d(0,-1px,0) scale(1.045);
//       box-shadow:0 14px 28px rgba(13,148,136,.16);
//     }
    
//     /* IMPORTANT: no rotate here, so button position/icon won't shift */
//     .cp-detail-toggle.open{
//       transform:none;
//     }
    
//     .cp-detail-toggle.open:hover{
//       transform:translate3d(0,-1px,0) scale(1.045);
//     }
    
//     .cp-detail-toggle-line{
//       position:absolute;
//       width:16px;
//       height:2.5px;
//       border-radius:999px;
//       background:currentColor;
//       transition:
//         transform .28s cubic-bezier(.22,1,.36,1),
//         opacity .22s ease;
//     }
    
//     /* horizontal line = always visible */
//     .cp-detail-toggle-line:nth-child(1){
//       transform:rotate(0deg);
//       opacity:1;
//     }
    
//     /* vertical line = plus when closed */
//     .cp-detail-toggle-line:nth-child(2){
//       transform:rotate(90deg) scaleX(1);
//       opacity:1;
//     }
    
//     /* open state = minus */
//     .cp-detail-toggle.open .cp-detail-toggle-line:nth-child(2){
//       transform:rotate(90deg) scaleX(0);
//       opacity:0;
//     }
    
    
    
            
//             .cp-detail-body{display:grid;grid-template-rows:0fr;opacity:0;transform:translate3d(0,-8px,0);transition:grid-template-rows .54s cubic-bezier(.22,1,.36,1),opacity .28s ease,transform .54s cubic-bezier(.22,1,.36,1);will-change:grid-template-rows,opacity,transform}.cp-detail-card.open .cp-detail-body{grid-template-rows:1fr;opacity:1;transform:translate3d(0,0,0)}.cp-detail-inner{min-height:0;overflow:hidden;padding:0 28px;border-top:1px solid transparent;transition:padding .54s cubic-bezier(.22,1,.36,1),border-color .32s ease}.cp-detail-card.open .cp-detail-inner{padding:0 28px 26px;border-color:rgba(255,255,255,.22)}.cp-topic-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.cp-topic-grid span{border-radius:999px;padding:8px 11px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:12px;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transform:translate3d(0,7px,0);transition:opacity .28s ease,transform .42s cubic-bezier(.22,1,.36,1)}.cp-detail-card.open .cp-topic-grid span{opacity:1;transform:translate3d(0,0,0)}.cp-detail-cta{white-space:nowrap}.cp-click-layer{position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden;contain:layout paint}.cp-cursor-glow{position:absolute;left:0;top:0;width:34px;height:34px;border-radius:999px;background:radial-gradient(circle,rgba(45,212,191,.42),rgba(14,165,233,.16) 45%,transparent 72%);opacity:0;filter:blur(.2px);transform:translate3d(-80px,-80px,0) translate(-50%,-50%);transition:opacity .18s ease;will-change:transform,opacity}.cp-click-burst{position:absolute;left:var(--x);top:var(--y);width:0;height:0}.cp-click-ring{position:absolute;left:0;top:0;width:14px;height:14px;border-radius:999px;border:2px solid rgba(13,148,136,.52);transform:translate(-50%,-50%) scale(.2);animation:cpClickRing .54s ease-out forwards}.cp-click-dot{position:absolute;left:0;top:0;width:var(--size);height:var(--size);border-radius:999px;background:var(--color);box-shadow:0 4px 12px rgba(13,148,136,.22);animation:cpClickDot .62s cubic-bezier(.16,1,.3,1) forwards}@keyframes cpClickRing{to{opacity:0;transform:translate(-50%,-50%) scale(3.6)}}@keyframes cpClickDot{0%{opacity:1;transform:translate(-50%,-50%) scale(.8)}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.10)}}.cp-feature-strip{overflow:hidden;background:#073F3A;padding:12px 0}.cp-feature-track{display:flex;gap:54px;white-space:nowrap;animation:cpTicker 22s linear infinite}.cp-feature-track span{flex:0 0 auto;color:#8DDBD2;font-size:13px;font-weight:800}.cp-stats{background:#073F3A;color:#fff;padding:42px 0}.cp-stats-grid{display:grid;grid-template-columns:repeat(4,1fr)}.cp-stat{text-align:center;padding:18px;border-right:1px solid rgba(255,255,255,.10)}.cp-stat:last-child{border-right:0}.cp-stat strong{display:block;font-size:clamp(34px,4vw,52px);line-height:1;color:#2DD4BF;letter-spacing:-2px}.cp-stat p{margin:8px 0 0;color:#8DDBD2;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:1.2px}.cp-section{padding:72px 0}.cp-section-title{margin:12px 0 30px;max-width:720px;font-size:clamp(34px,4.4vw,50px);line-height:1.08;letter-spacing:-1.7px;color:#073F3A;font-weight:950}
            
            
//             .cp-problem-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;align-items:stretch}.cp-problem-grid>div{display:flex;min-width:0}.cp-problem-card,.cp-class-card,.cp-testimonial{position:relative;overflow:hidden;border-radius:24px;background:rgba(255,255,255,.82);border:1px solid rgba(13,148,136,.13);box-shadow:0 18px 48px rgba(13,148,136,.08);transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}.cp-problem-card:hover,.cp-class-card:hover,.cp-testimonial:hover{transform:translateY(-4px);border-color:rgba(13,148,136,.24);box-shadow:0 20px 46px rgba(13,148,136,.11)}.cp-problem-card{width:100%;min-height:178px;padding:28px 30px;display:flex;flex-direction:column;justify-content:flex-start}.cp-problem-card span{display:block;color:#0D9488;font-size:26px;font-weight:950;margin-bottom:18px;line-height:1}.cp-problem-card h3{margin:0 0 14px;font-size:18px;line-height:1.28;color:#073F3A}.cp-problem-card p{margin:0;color:#2D7A73;line-height:1.75;font-size:14px;max-width:92%}
            
            
//             .cp-class-section{background:rgba(255,255,255,.55)}.cp-section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:28px}.cp-section-head .cp-section-title{margin-bottom:0}.cp-class-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.cp-class-card{padding:20px}.cp-class-icon{width:54px;height:54px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:rgba(13,148,136,.08);font-size:28px;margin-bottom:14px}.cp-class-tag{display:inline-flex;padding:4px 10px;border-radius:999px;color:#0D9488;background:rgba(13,148,136,.08);font-size:11px;font-weight:950;margin-bottom:10px}.cp-class-card h3{margin:0 0 8px;font-size:19px;line-height:1.22;color:#073F3A}.cp-class-card p{color:#2D7A73;margin:0 0 16px;font-size:13.5px;line-height:1.65}.cp-meta{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:16px}.cp-meta span{border-radius:999px;padding:5px 9px;background:rgba(13,148,136,.08);color:#0D9488;font-size:11px;font-weight:850}.cp-class-card ul{margin:0 0 18px;padding:16px 0 0;list-style:none;border-top:1px solid rgba(13,148,136,.12)}.cp-class-card li{color:#2D7A73;font-size:13px;padding:4px 0}.cp-class-card li:before{content:"→";color:#0D9488;font-weight:900;margin-right:8px}.cp-steps{background:#073F3A;color:#fff}.cp-steps .cp-section-title{color:#fff}.cp-steps .cp-section-label{background:rgba(45,212,191,.12);color:#2DD4BF;border-color:rgba(45,212,191,.18)}.cp-step-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.cp-step-grid:before{content:"";position:absolute;left:42px;right:42px;top:32px;height:2px;background:linear-gradient(90deg,#0D9488,#0EA5E9,#2DD4BF);opacity:.8;transform-origin:left;animation:cpPulseLine 4s ease-in-out infinite}.cp-step{position:relative;padding-top:72px}.cp-step-icon{position:absolute;top:0;left:0;z-index:1;width:64px;height:64px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D9488,#0EA5E9);font-size:26px;box-shadow:0 0 0 8px #073F3A;transition:transform .22s ease}.cp-step:hover .cp-step-icon{transform:translateY(-5px) rotate(-3deg)}.cp-step small{color:#2DD4BF;font-weight:950;text-transform:uppercase;letter-spacing:1.5px}.cp-step h3{margin:8px 0;color:#fff;font-size:18px}.cp-step p{margin:0;color:#8DDBD2;line-height:1.65;font-size:13px}.cp-testimonial-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.cp-testimonial{padding:26px}.cp-testimonial.featured{background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff}.cp-avatar{width:42px;height:42px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff;font-weight:950;margin-bottom:16px}.cp-testimonial.featured .cp-avatar{background:rgba(255,255,255,.20)}.cp-testimonial p{margin:0;color:#2D7A73;font-size:15px;line-height:1.75}.cp-testimonial.featured p{color:#fff}.cp-cta{text-align:center;padding:70px 18px;background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff}.cp-cta h2{margin:0 0 8px;font-size:clamp(32px,4vw,48px);letter-spacing:-1.5px}.cp-cta p{margin:0 0 28px;color:rgba(255,255,255,.78)}.cp-footer{background:#073F3A;color:#8DDBD2;padding:34px clamp(18px,4vw,48px);display:flex;justify-content:space-between;gap:18px;font-size:13px}.cp-footer strong{color:#fff}
            
            
    
//             .cp-page-wrap{padding:clamp(28px,4vw,46px) 0 clamp(50px,6vw,72px);min-height:calc(100vh - 138px);display:flex;align-items:flex-start;background:radial-gradient(circle at 14% 0%,rgba(45,212,191,.13),transparent 26%),radial-gradient(circle at 88% 4%,rgba(14,165,233,.10),transparent 28%),linear-gradient(180deg,rgba(240,253,250,.72),rgba(255,255,255,.96) 58%,#fff 100%)}
//             .cp-auth-shell{display:flex;justify-content:center}.cp-form-card{position:relative;overflow:hidden;border-radius:22px;background:rgba(255,255,255,.86);border:1px solid rgba(13,148,136,.13);box-shadow:0 18px 46px rgba(15,118,110,.10);padding:clamp(22px,3vw,34px);backdrop-filter:blur(18px)}.cp-form-card:before{content:none}.cp-auth-card{width:min(430px,100%)}.cp-register-card{width:min(780px,100%)}.cp-career-card{width:min(920px,100%);margin:0 auto}.cp-form-head{position:relative;margin:0 0 22px}.cp-form-head .cp-section-label{padding:5px 12px;font-size:10px;font-weight:800;letter-spacing:.9px;background:rgba(13,148,136,.075);border-color:rgba(13,148,136,.14)}.cp-form-card h1{position:relative;margin:12px 0 0;color:#073F3A;font-size:clamp(26px,2.8vw,34px);line-height:1.15;letter-spacing:-.8px;font-weight:800}.cp-form-card h2{position:relative;margin:0;color:#073F3A;font-size:17px;line-height:1.25;letter-spacing:-.25px;font-weight:800}.cp-form-card p{position:relative;color:#3B8079;line-height:1.65;margin:0 0 18px;font-size:14px}.cp-form{position:relative;display:grid;gap:16px}.cp-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.cp-field{display:grid;gap:7px}.cp-field.full,.cp-form-actions.full{grid-column:1/-1}.cp-field span{color:#104E48;font-size:12px;font-weight:700;letter-spacing:-.05px}.cp-field small{color:#5EAAA2;font-size:11px;font-weight:600}.cp-input{width:100%;min-height:46px;border:1px solid rgba(13,148,136,.18);border-radius:13px;background:rgba(255,255,255,.96);color:#073F3A;padding:12px 14px;outline:none;box-shadow:0 1px 0 rgba(13,148,136,.04);transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease}.cp-input::placeholder{color:#7CAEA9}.cp-input:focus{border-color:rgba(13,148,136,.56);box-shadow:0 0 0 4px rgba(45,212,191,.13);transform:translateY(-1px)}.cp-input:-webkit-autofill,.cp-input:-webkit-autofill:hover,.cp-input:-webkit-autofill:focus{-webkit-text-fill-color:#073F3A;box-shadow:0 0 0 1000px rgba(255,255,255,.96) inset,0 0 0 4px rgba(45,212,191,.10)!important;transition:background-color 9999s ease-out}.cp-textarea{min-height:104px;resize:vertical;line-height:1.55}.cp-submit-btn{width:fit-content;min-width:156px}.cp-form-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.cp-link-btn,.cp-form-links button{border:0;background:transparent;color:#0D9488;font-size:13px;font-weight:700;cursor:pointer;padding:7px 0}.cp-link-btn:hover,.cp-form-links button:hover{text-decoration:underline}.cp-form-links{display:flex;justify-content:space-between;gap:16px;margin-top:18px;position:relative}.cp-form-links.single{justify-content:center}.cp-career-step{border:1px solid rgba(13,148,136,.12);background:rgba(255,255,255,.64);border-radius:18px;padding:18px;display:grid;gap:16px}.cp-step-heading{display:flex;align-items:center;gap:10px;margin:0}.cp-step-heading small{display:inline-flex;width:28px;height:28px;flex:0 0 28px;align-items:center;justify-content:center;border-radius:10px;background:rgba(13,148,136,.09);border:1px solid rgba(13,148,136,.14);color:#0D9488;font-size:12px;font-weight:800;margin:0}.cp-step-heading h2{margin:0;color:#073F3A}.cp-step-heading p{display:none}.cp-step-heading.split{display:flex;grid-template-columns:none;gap:10px;align-items:center}.cp-upload-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.cp-file-drop{position:relative;display:grid;gap:6px;place-items:center;text-align:center;border:1.4px dashed rgba(13,148,136,.26);border-radius:16px;padding:20px 16px;background:rgba(255,255,255,.72);cursor:pointer;transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}.cp-file-drop:hover{transform:translateY(-2px);border-color:rgba(13,148,136,.60);box-shadow:0 12px 28px rgba(13,148,136,.08)}.cp-file-drop strong{color:#073F3A;font-size:15px;font-weight:800}.cp-file-drop span{color:#0D9488;font-size:13px;font-weight:700}.cp-file-drop small{color:#5EAAA2;font-size:11px}.cp-file-drop input{position:absolute;inset:0;opacity:0;cursor:pointer}.cp-form-note{padding:12px 14px;border-radius:14px;background:rgba(13,148,136,.06);border:1px solid rgba(13,148,136,.10);margin:0!important;font-weight:600;font-size:13px;color:#3B8079}
    
    
//             .cp-account{position:relative}.cp-account-trigger{display:flex;align-items:center;gap:8px;max-width:min(310px,46vw);border:1px solid rgba(13,148,136,.18);background:rgba(255,255,255,.78);border-radius:999px;padding:7px 10px;color:#073F3A;font-weight:800;box-shadow:0 10px 24px rgba(13,148,136,.08);transition:.2s ease}.cp-account-trigger:hover{transform:translateY(-1px);border-color:rgba(13,148,136,.32)}.cp-account-avatar{width:28px;height:28px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff;font-size:12px;font-weight:950}.cp-account-email{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}.cp-account-caret{color:#0D9488}.cp-account-menu{position:absolute;right:0;top:calc(100% + 10px);z-index:200;width:260px;border-radius:18px;background:rgba(255,255,255,.96);border:1px solid rgba(13,148,136,.14);box-shadow:0 24px 60px rgba(15,118,110,.16);padding:10px;backdrop-filter:blur(18px);animation:cpFadeUp .18s ease both}.cp-account-head{padding:10px 11px 12px;border-bottom:1px solid rgba(13,148,136,.10);margin-bottom:6px}.cp-account-head strong{display:block;color:#073F3A;font-size:13px}.cp-account-head small{display:block;color:#5EAAA2;font-size:12px;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cp-account-menu button{width:100%;border:0;background:transparent;color:#104E48;text-align:left;border-radius:12px;padding:10px 11px;font-size:13px;font-weight:800;transition:.18s ease}.cp-account-menu button:hover{background:rgba(13,148,136,.08);color:#0D9488}.cp-account-menu button.danger{color:#B42318}.cp-inline-message{grid-column:1/-1;margin:0!important;border-radius:13px;padding:11px 13px;font-size:13px;font-weight:750}.cp-inline-message.info{background:rgba(14,165,233,.08);color:#075985;border:1px solid rgba(14,165,233,.14)}.cp-inline-message.success{background:rgba(13,148,136,.08);color:#0F766E;border:1px solid rgba(13,148,136,.15)}.cp-inline-message.error{background:rgba(239,68,68,.07);color:#B42318;border:1px solid rgba(239,68,68,.12)}.cp-loader-block,.cp-empty-block{border-radius:24px;background:rgba(255,255,255,.84);border:1px solid rgba(13,148,136,.12);box-shadow:0 18px 46px rgba(13,148,136,.08);padding:34px;text-align:center;color:#2D7A73}.cp-loader-dot{display:inline-block;width:28px;height:28px;border-radius:999px;border:3px solid rgba(13,148,136,.12);border-top-color:#0D9488;animation:cpSpin .75s linear infinite}@keyframes cpSpin{to{transform:rotate(360deg)}}.cp-empty-block h3{margin:0 0 8px;color:#073F3A;font-size:22px}.cp-empty-block p{margin:0;color:#2D7A73}.cp-detail-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px;align-items:start}.cp-detail-main-card,.cp-detail-side-card,.cp-module-card{border-radius:24px;background:rgba(255,255,255,.84);border:1px solid rgba(13,148,136,.13);box-shadow:0 18px 46px rgba(13,148,136,.08);padding:24px}.cp-detail-main-card{position:relative}.cp-share-icon-btn{position:absolute;right:18px;top:18px;z-index:3;width:42px;height:42px;border-radius:999px;border:1px solid rgba(13,148,136,.14);background:rgba(255,255,255,.94);box-shadow:0 12px 30px rgba(7,63,58,.13);display:inline-flex;align-items:center;justify-content:center;color:#0D9488;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,background .18s ease}.cp-share-icon-btn:hover{transform:translateY(-2px) scale(1.03);background:#fff;border-color:rgba(13,148,136,.28);box-shadow:0 18px 42px rgba(7,63,58,.18)}.cp-share-icon-btn svg{width:19px;height:19px;fill:currentColor}.cp-card-share-icon-btn{right:14px;top:14px;width:36px;height:36px}.cp-card-share-icon-btn svg{width:16px;height:16px}.cp-detail-main-card>p{color:#2D7A73;line-height:1.75;margin:10px 0 18px}.cp-detail-main-card h3,.cp-detail-side-card h3{margin:24px 0 12px;color:#073F3A;font-size:18px}.cp-detail-side-card{position:sticky;top:90px}.cp-detail-side-card p{font-size:14px;line-height:1.6;color:#2D7A73;margin:0 0 12px}.cp-detail-topic-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cp-detail-topic-list span{border-radius:14px;background:rgba(13,148,136,.07);border:1px solid rgba(13,148,136,.11);color:#0F766E;font-size:13px;font-weight:800;padding:10px 12px}.cp-module-list{display:grid;gap:12px}.cp-module-card{padding:18px;box-shadow:none;background:rgba(255,255,255,.66)}.cp-module-card strong{display:block;color:#073F3A;margin-bottom:6px}.cp-module-card p{margin:0 0 8px;color:#2D7A73;font-size:13px}.cp-module-card ul{margin:8px 0 0;padding-left:20px;color:#2D7A73;font-size:13px;line-height:1.7}.cp-small-link{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;padding:10px 14px;font-size:12px}.cp-my-class-grid .cp-class-card{display:flex;flex-direction:column}.cp-my-class-grid .cp-form-actions{margin-top:auto}.cp-card-alert{grid-column:1/-1}.cp-session-filter{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:22px}.cp-session-filter .cp-input{max-width:360px}.cp-live-error{margin-bottom:16px}
    
//             .cp-masterclasses-page,.cp-detail-page-wrap,.cp-my-classes-page{padding-top:46px}.cp-masterclasses-page .cp-section-title,.cp-detail-page-wrap .cp-section-title,.cp-my-classes-page .cp-section-title{margin-bottom:24px}.cp-scroll-sentinel{min-height:54px;display:flex;align-items:center;justify-content:center;margin:16px 0 2px;color:#2D7A73;font-size:13px;font-weight:850}.cp-scroll-sentinel .cp-loader-block{width:100%;box-shadow:none;background:transparent;border:0;padding:16px}.cp-session-filter{align-items:center}.cp-session-filter small{color:#5EAAA2;font-size:12px;font-weight:800}.cp-class-card[role="button"],.cp-my-class-card{cursor:pointer}.cp-detail-action-stack{display:grid;gap:10px;margin-top:12px}.cp-detail-action-stack .cp-btn{width:100%;text-align:center;text-decoration:none}.cp-enrolled-box{display:grid;grid-template-columns:minmax(150px,.42fr) 1fr;gap:14px;align-items:center;margin:18px 0 4px;border-radius:18px;border:1px solid rgba(13,148,136,.13);background:linear-gradient(135deg,rgba(13,148,136,.08),rgba(14,165,233,.06));padding:14px}.cp-enrolled-box small,.cp-my-class-registered small,.cp-response-grid span{display:block;color:#5EAAA2;font-size:10px;font-weight:950;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px}.cp-enrolled-box strong,.cp-my-class-registered strong,.cp-response-grid strong{display:block;color:#073F3A;font-size:14px;line-height:1.35}.cp-enrolled-box span{display:block;color:#0D9488;font-size:11px;font-weight:850;margin-top:3px}.cp-enrolled-box p{margin:0;color:#2D7A73;font-size:13px;line-height:1.55}.cp-response-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cp-response-grid div,.cp-my-class-registered{border-radius:14px;background:rgba(13,148,136,.06);border:1px solid rgba(13,148,136,.10);padding:11px 12px}.cp-my-class-card{display:flex;flex-direction:column;min-height:100%;padding-top:22px}.cp-my-class-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto}.cp-my-class-actions .cp-small-link{flex:1 1 110px}.cp-my-class-card:focus-visible,.cp-class-card[role="button"]:focus-visible{outline:3px solid rgba(13,148,136,.28);outline-offset:4px}
    
//             .cp-dynamic-enroll-form{max-width:760px;margin:0 auto;border-radius:24px;background:rgba(255,255,255,.9);border:1px solid rgba(13,148,136,.13);box-shadow:0 22px 60px rgba(13,148,136,.11);padding:clamp(20px,3vw,30px)}.cp-dynamic-form-head{grid-column:1/-1;margin-bottom:4px}.cp-dynamic-form-head h3{margin:10px 0 4px;color:#073F3A;font-size:22px}.cp-dynamic-form-head p{margin:0;color:#2D7A73;font-size:13px}.cp-login-hint{grid-column:1/-1;border-radius:14px;background:rgba(14,165,233,.07);border:1px solid rgba(14,165,233,.12);color:#075985;padding:11px 13px;font-size:13px;font-weight:750}.cp-login-hint button{border:0;background:transparent;color:#0D9488;font-weight:900;cursor:pointer;padding:0}.cp-field-error{color:#B42318!important;font-weight:750}.cp-password-strength{display:inline-flex;width:max-content;border-radius:999px;padding:5px 9px;background:rgba(217,119,6,.08);color:#B45309!important;border:1px solid rgba(217,119,6,.16);font-size:11px!important;font-weight:850!important}.cp-password-strength.strong{background:rgba(13,148,136,.08);color:#0F766E!important;border-color:rgba(13,148,136,.16)}.cp-radio-list{display:grid;gap:8px}.cp-radio-list label,.cp-checkbox-line{display:flex;align-items:center;gap:9px;border:1px solid rgba(13,148,136,.12);border-radius:13px;background:rgba(255,255,255,.76);padding:10px 12px;color:#104E48;font-size:13px;font-weight:750}.cp-radio-list input,.cp-checkbox-line input{accent-color:#0D9488}.cp-detail-stat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0 4px}.cp-detail-stat-grid div{border-radius:16px;background:rgba(13,148,136,.06);border:1px solid rgba(13,148,136,.10);padding:13px}.cp-detail-stat-grid span{display:block;color:#5EAAA2;font-size:11px;font-weight:850;text-transform:uppercase;letter-spacing:.7px;margin-bottom:5px}.cp-detail-stat-grid strong{display:block;color:#073F3A;font-size:15px;font-weight:950}.cp-hot-point-list span{background:rgba(13,148,136,.075)}.cp-muted-text{color:#2D7A73!important}.cp-form-field-preview{display:flex;gap:8px;flex-wrap:wrap}.cp-form-field-preview span{border-radius:999px;background:rgba(13,148,136,.07);border:1px solid rgba(13,148,136,.12);color:#0F766E;font-size:12px;font-weight:850;padding:8px 11px}.cp-trainer-list{display:grid;gap:10px;margin:14px 0 16px}.cp-trainer-card{display:grid;grid-template-columns:44px 1fr;gap:11px;align-items:center;border-radius:16px;background:rgba(13,148,136,.055);border:1px solid rgba(13,148,136,.10);padding:10px}.cp-trainer-card img,.cp-trainer-card>span{width:44px;height:44px;border-radius:14px;object-fit:cover}.cp-trainer-card>span{display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D9488,#0EA5E9);color:#fff;font-weight:950}.cp-trainer-card small{display:block;color:#5EAAA2;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:.7px}.cp-trainer-card strong{display:block;color:#073F3A;font-size:13px;line-height:1.25}.cp-trainer-card em{display:block;color:#2D7A73;font-size:11px;font-style:normal;text-transform:capitalize;margin-top:2px}.cp-enroll-form-shell{padding-top:24px;scroll-margin-top:92px}.cp-inquiry-overlay{position:fixed;inset:0;z-index:180;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(7,63,58,.30);backdrop-filter:blur(9px) saturate(120%)}.cp-inquiry-card{position:relative;width:min(560px,calc(100vw - 28px));display:grid;grid-template-columns:1fr;gap:16px;border-radius:30px;background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(239,253,250,.96));border:1px solid rgba(13,148,136,.18);box-shadow:0 30px 90px rgba(7,63,58,.28);padding:28px;overflow:hidden;animation:cpInquiryPop .22s ease-out}.cp-inquiry-card:before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at 10% 0%,rgba(45,212,191,.22),transparent 34%),radial-gradient(circle at 100% 100%,rgba(14,165,233,.13),transparent 32%)}.cp-inquiry-card:after{content:"";position:absolute;left:28px;right:28px;top:0;height:4px;border-radius:0 0 999px 999px;background:linear-gradient(90deg,#0D9488,#0EA5E9)}@keyframes cpInquiryPop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}.cp-inquiry-close{position:absolute;right:16px;top:16px;z-index:2;width:38px;height:38px;border-radius:999px;border:1px solid rgba(13,148,136,.16);background:rgba(255,255,255,.90);color:#0D9488;font-size:24px;font-weight:950;line-height:1;cursor:pointer;box-shadow:0 10px 28px rgba(7,63,58,.09);transition:.18s ease}.cp-inquiry-close:hover{transform:rotate(90deg) scale(1.04);background:#0D9488;color:#fff}.cp-inquiry-copy,.cp-inquiry-form{position:relative;z-index:1}.cp-inquiry-copy{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4px 46px 0}.cp-inquiry-copy .cp-section-label{font-size:10px;padding:8px 14px}.cp-inquiry-copy h2{margin:12px 0 7px;color:#073F3A;font-size:28px;line-height:1.08;letter-spacing:-.9px}.cp-inquiry-copy p{margin:0;color:#2D7A73;font-size:14px;line-height:1.55}.cp-inquiry-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.cp-inquiry-form label{display:grid;gap:7px;color:#104E48;font-size:12px;font-weight:900}.cp-inquiry-form label.full,.cp-inquiry-error,.cp-inquiry-actions{grid-column:1/-1}.cp-inquiry-form .cp-input{min-height:46px;border-radius:15px;background:rgba(255,255,255,.88);border-color:rgba(13,148,136,.17);box-shadow:0 10px 26px rgba(13,148,136,.055)}.cp-inquiry-form .cp-input:focus{border-color:rgba(13,148,136,.45);box-shadow:0 0 0 4px rgba(13,148,136,.08),0 14px 30px rgba(13,148,136,.08)}.cp-inquiry-form .cp-textarea{min-height:92px;resize:vertical}.cp-inquiry-error{margin:0;border-radius:14px;background:rgba(239,68,68,.07);color:#B42318;border:1px solid rgba(239,68,68,.12);padding:10px 12px;font-size:12px;font-weight:800}.cp-inquiry-actions{display:flex;gap:10px;align-items:center;justify-content:center;padding-top:2px}.cp-inquiry-actions .cp-btn{padding:12px 22px;font-size:12px;min-width:116px}
//             @media(max-width:640px){.cp-share-icon-btn{right:14px;top:14px;width:38px;height:38px}.cp-detail-main-card{padding-top:60px}}
//             @media(max-width:900px){.cp-hero-grid,.cp-class-grid,.cp-testimonial-grid,.cp-detail-layout{grid-template-columns:1fr}.cp-detail-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cp-stats-grid,.cp-problem-grid,.cp-step-grid{grid-template-columns:repeat(2,1fr)}.cp-step-grid:before{display:none}.cp-nav{flex-wrap:wrap;height:auto;padding-top:12px;padding-bottom:12px}.cp-nav-links{order:3;width:100%;justify-content:center}.cp-form-grid,.cp-upload-grid,.cp-inquiry-card,.cp-inquiry-form{grid-template-columns:1fr}}
//             @media(max-width:560px){.cp-nav{align-items:flex-start}.cp-detail-stat-grid{grid-template-columns:1fr}.cp-nav-links{justify-content:flex-start;overflow:auto}.cp-nav-actions{flex-direction:column;align-items:stretch;width:100%}.cp-nav-secondary,.cp-nav-primary{padding:9px 13px}.cp-hero{padding-top:42px}.cp-hero h1{letter-spacing:-2px}.cp-stats-grid,.cp-problem-grid,.cp-step-grid,.cp-skill-board{grid-template-columns:1fr}.cp-section-head{align-items:flex-start;flex-direction:column}.cp-footer{flex-direction:column}.cp-float-pill{display:none}.cp-topic-grid,.cp-detail-topic-list,.cp-response-grid,.cp-enrolled-box{grid-template-columns:1fr}.cp-topic-grid,.cp-detail-topic-list{padding:0 22px 22px}.cp-detail-head{grid-template-columns:1fr;padding:22px 22px 14px}.cp-detail-meta-box{align-items:flex-start}.cp-detail-meta{justify-content:flex-start}.cp-inquiry-overlay{padding:12px}.cp-inquiry-card{padding:18px;border-radius:22px}.cp-inquiry-copy h2{font-size:23px}}
//             @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.001ms!important}.cp-click-layer{display:none!important}}
//           `}</style>
//       );
// }


export function CrystalStyles() {
  return (
    <style>{`
      :root {
        --forest-950: #142d27;
        --forest-900: #1b3f35;
        --forest-800: #235347;
        --forest-700: #2f6758;
        --sage-600: #6f967a;
        --sage-500: #8eb69b;
        --sage-300: #bfd4c5;
        --mint-100: #e7f1e8;
        --paper: #f7faf5;
        --ivory: #fffdf7;
        --ink: #16221d;
        --muted: #66786f;
        --line: rgba(35, 83, 71, 0.14);
        --line-strong: rgba(35, 83, 71, 0.24);
        --shadow-sm: 0 12px 30px rgba(20, 45, 39, 0.08);
        --shadow-md: 0 22px 60px rgba(20, 45, 39, 0.12);
        --shadow-lg: 0 34px 100px rgba(20, 45, 39, 0.18);
        --radius-xl: 28px;
        --radius-lg: 22px;
        --radius-md: 16px;
        --ease: cubic-bezier(.16, 1, .3, 1);
      }

      @keyframes cpTicker {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      @keyframes cpSpin {
        to { transform: rotate(360deg); }
      }

      @keyframes cpFloat {
        0%, 100% { transform: translate3d(0, 0, 0); }
        50% { transform: translate3d(0, -12px, 0); }
      }

      @keyframes cpGlow {
        0%, 100% { opacity: .58; transform: scale(1); }
        50% { opacity: .88; transform: scale(1.08); }
      }

      .crystal-pro-page {
        position: relative;
        isolation: isolate;
        min-height: 100vh;
        color: var(--ink);
        font-family: "Plus Jakarta Sans", Inter, ui-sans-serif, system-ui,
          -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background:
          radial-gradient(circle at 12% -10%, rgba(142, 182, 155, .28), transparent 34%),
          radial-gradient(circle at 92% 4%, rgba(35, 83, 71, .10), transparent 32%),
          linear-gradient(180deg, var(--paper) 0%, #fbfdf9 48%, #ffffff 100%);
        overflow-x: hidden;
      }

      .crystal-pro-page:before {
        content: "";
        position: fixed;
        inset: 0;
        z-index: -2;
        pointer-events: none;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.34) 36%, rgba(255,253,247,.20) 41%, transparent 52%),
          radial-gradient(ellipse at 13% 82%, rgba(20,45,39,.46), transparent 34%),
          radial-gradient(ellipse at 82% 18%, rgba(255,253,247,.26), transparent 30%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.11) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, #142d27 0%, #235347 48%, #8eb69b 100%);
        opacity: .13;
        filter: saturate(.9) contrast(1.08);
      }

      .crystal-pro-page:after {
        content: "";
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background:
          radial-gradient(circle at 50% 0%, rgba(255,253,247,.64), transparent 38%),
          linear-gradient(180deg, rgba(247,250,245,.88), rgba(247,250,245,.74) 40%, rgba(255,255,255,.92));
      }

      .cp-hero-copy h1,
      .cp-section-title,
      .cp-cta h2,
      .cp-dashboard-main h3,
      .cp-form-card h1,
      .cp-inquiry-copy h2,
      .cp-empty-block h3,
      .cp-detail-copy h3,
      .cp-class-card h3,
      .cp-learning-card h3,
      .cp-problem-card h3,
      .cp-testimonial h3 {
        font-family: "Fraunces", Georgia, serif;
      }

      .cp-container {
        width: min(1160px, calc(100% - 40px));
        margin: 0 auto;
      }

      .cp-nav {
        position: sticky;
        top: 0;
        z-index: 120;
        min-height: 78px;
        padding: 12px clamp(18px, 4vw, 52px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        background: rgba(247, 250, 245, .78);
        border-bottom: 1px solid rgba(35, 83, 71, .12);
        backdrop-filter: blur(24px) saturate(130%);
      }

      .cp-logo {
        border: 0;
        background: transparent;
        color: var(--forest-950);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 4px 0;
      }

      .cp-logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background:
          linear-gradient(145deg, rgba(255,255,255,.10), transparent),
          var(--forest-800);
        box-shadow: 0 14px 30px rgba(35,83,71,.22);
        font-weight: 950;
      }

      .cp-logo-text {
        font-size: 22px;
        line-height: 1;
        font-weight: 950;
        letter-spacing: -1px;
      }

      .cp-logo-text span {
        color: var(--sage-600);
      }

      .cp-nav-links,
      .cp-nav-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .cp-nav-link,
      .cp-nav-links button {
        border: 0;
        background: transparent;
        color: var(--muted);
        cursor: pointer;
        border-radius: 999px;
        padding: 10px 15px;
        font-size: 13px;
        font-weight: 850;
        transition: .22s var(--ease);
      }

      .cp-nav-link:hover,
      .cp-nav-link.is-active,
      .cp-nav-links button:hover {
        color: var(--forest-800);
        background: rgba(35, 83, 71, .07);
      }

      .cp-nav-primary,
      .cp-nav-secondary,
      .cp-btn {
        border: 0;
        cursor: pointer;
        border-radius: 999px;
        font-weight: 900;
        transition:
          transform .22s var(--ease),
          box-shadow .22s var(--ease),
          background .22s var(--ease),
          border-color .22s var(--ease),
          color .22s var(--ease);
      }

      .cp-nav-primary {
        color: var(--ivory);
        background: var(--forest-800);
        padding: 11px 22px;
        font-size: 13px;
        box-shadow: 0 16px 36px rgba(35, 83, 71, .22);
      }

      .cp-nav-secondary {
        color: var(--forest-800);
        background: rgba(255, 253, 247, .88);
        border: 1px solid var(--line);
        padding: 10px 18px;
        font-size: 13px;
      }

      .cp-nav-primary:hover,
      .cp-nav-secondary:hover,
      .cp-btn:hover {
        transform: translateY(-2px);
      }

      .cp-account {
        position: relative;
      }

      .cp-account-trigger {
        display: flex;
        align-items: center;
        gap: 9px;
        max-width: min(320px, 48vw);
        border: 1px solid var(--line);
        background: rgba(255, 253, 247, .9);
        border-radius: 999px;
        padding: 7px 11px 7px 7px;
        color: var(--forest-950);
        cursor: pointer;
        font-weight: 850;
        box-shadow: var(--shadow-sm);
        transition: .2s var(--ease);
      }

      .cp-account-trigger:hover {
        border-color: var(--line-strong);
        transform: translateY(-1px);
      }

      .cp-account-avatar {
        width: 31px;
        height: 31px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-account-email {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
      }

      .cp-account-caret {
        color: var(--sage-600);
      }

      .cp-account-menu {
        position: absolute;
        right: 0;
        top: calc(100% + 12px);
        z-index: 300;
        width: 270px;
        border-radius: 22px;
        background: rgba(255, 253, 247, .96);
        border: 1px solid var(--line);
        box-shadow: var(--shadow-lg);
        padding: 10px;
        backdrop-filter: blur(20px);
      }

      .cp-account-head {
        padding: 12px 12px 13px;
        border-bottom: 1px solid var(--line);
        margin-bottom: 6px;
      }

      .cp-account-head strong {
        display: block;
        color: var(--forest-950);
        font-size: 13px;
      }

      .cp-account-head small {
        display: block;
        color: var(--muted);
        font-size: 12px;
        margin-top: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-account-menu button {
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--forest-900);
        text-align: left;
        border-radius: 14px;
        padding: 11px 12px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 850;
        transition: .18s ease;
      }

      .cp-account-menu button:hover {
        background: rgba(35, 83, 71, .07);
        color: var(--forest-800);
      }

      .cp-account-menu button.danger {
        color: #a33d2d;
      }

      .cp-section {
        padding: clamp(64px, 8vw, 96px) 0;
      }

      .cp-section-label,
      .cp-kicker {
        display: inline-flex;
        align-items: center;
        width: fit-content;
        border-radius: 999px;
        padding: 7px 14px;
        border: 1px solid rgba(142, 182, 155, .34);
        background: rgba(231, 241, 232, .75);
        color: var(--forest-800);
        font-size: 11px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
      }

      .cp-section-title {
        margin: 14px 0 30px;
        max-width: 790px;
        color: var(--forest-950);
        font-size: clamp(36px, 4.5vw, 60px);
        line-height: 1.02;
        letter-spacing: -2px;
        font-weight: 800;
      }

      .cp-luxe-hero {
        position: relative;
        padding: clamp(62px, 8vw, 110px) 0 clamp(64px, 8vw, 104px);
        overflow: hidden;
      }

      .cp-luxe-hero:before {
        content: "";
        position: absolute;
        width: 720px;
        height: 720px;
        right: -260px;
        top: -260px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(142, 182, 155, .40), transparent 64%);
        pointer-events: none;
        animation: cpGlow 8s ease-in-out infinite;
      }

      .cp-luxe-hero:after {
        content: "";
        position: absolute;
        inset: auto 0 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(35,83,71,.18), transparent);
      }

      .cp-hero-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(340px, .95fr);
        gap: clamp(34px, 5vw, 70px);
        align-items: center;
      }

      .cp-hero-copy h1 {
        margin: 24px 0 22px;
        max-width: 820px;
        color: var(--forest-950);
        font-size: clamp(50px, 6.4vw, 86px);
        line-height: .94;
        letter-spacing: -3.8px;
        font-weight: 800;
      }

      .cp-gradient-text {
        display: inline-block;
        min-height: 1.02em;
        color: var(--forest-800);
      }

      .cp-hero-copy p {
        max-width: 620px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
        align-items: center;
      }

      .cp-btn {
        padding: 15px 25px;
        font-size: 14px;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .cp-btn-solid {
        color: var(--ivory);
        background: var(--forest-800);
        box-shadow: 0 18px 42px rgba(35, 83, 71, .24);
      }

      .cp-btn-solid:hover {
        background: var(--forest-900);
        box-shadow: 0 24px 54px rgba(35, 83, 71, .28);
      }

      .cp-btn-light {
        color: var(--forest-800);
        background: rgba(255, 253, 247, .86);
        border: 1px solid var(--line);
        box-shadow: 0 12px 28px rgba(20, 45, 39, .06);
      }

      .cp-btn-light:hover {
        background: var(--ivory);
        border-color: var(--line-strong);
      }

      .cp-hero-proof {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
        margin-top: 28px;
      }

      .cp-hero-proof span {
        border: 1px solid var(--line);
        background: rgba(255, 253, 247, .72);
        color: var(--forest-800);
        border-radius: 999px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-dashboard-visual {
        position: relative;
        min-height: 550px;
        display: grid;
        place-items: center;
      }

      .cp-ribbed-frame {
        position: relative;
        width: min(100%, 520px);
        min-height: 520px;
        display: grid;
        place-items: center;
        border-radius: 42px;
        overflow: hidden;
      }

      .cp-ribbed-frame:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.54) 36%, rgba(255,253,247,.24) 41%, transparent 52%),
          radial-gradient(ellipse at 14% 84%, rgba(20,45,39,.58), transparent 34%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.16) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, #142d27 0%, #235347 50%, #8eb69b 100%);
        opacity: .95;
      }

      .cp-ribbed-frame:after {
        content: "";
        position: absolute;
        inset: 1px;
        border: 1px solid rgba(255,253,247,.22);
        border-radius: inherit;
        pointer-events: none;
      }

      .cp-dashboard-card {
        position: relative;
        width: min(calc(100% - 58px), 430px);
        border-radius: 34px;
        background:
          linear-gradient(145deg, rgba(255,253,247,.96), rgba(231,241,232,.88));
        border: 1px solid rgba(255, 253, 247, .48);
        box-shadow: var(--shadow-lg);
        overflow: hidden;
        z-index: 3;
      }

      .cp-dashboard-main {
        padding: 28px;
      }

      .cp-dashboard-main:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 15% 0%, rgba(142,182,155,.32), transparent 34%),
          linear-gradient(180deg, transparent, rgba(35,83,71,.04));
      }

      .cp-dashboard-main > * {
        position: relative;
        z-index: 1;
      }

      .cp-dashboard-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        margin-bottom: 34px;
      }

      .cp-dashboard-top span,
      .cp-dashboard-grid small,
      .cp-floating-card small {
        color: var(--muted);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .9px;
      }

      .cp-dashboard-top strong {
        color: var(--ivory);
        background: var(--forest-800);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 11px;
      }

      .cp-dashboard-main h3 {
        margin: 0 0 24px;
        color: var(--forest-950);
        font-size: 34px;
        line-height: 1.05;
        letter-spacing: -1px;
      }

      .cp-dashboard-meter {
        height: 11px;
        border-radius: 999px;
        background: rgba(35,83,71,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-dashboard-meter span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-dashboard-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-dashboard-grid div {
        border: 1px solid var(--line);
        background: rgba(255,253,247,.72);
        border-radius: 18px;
        padding: 14px;
      }

      .cp-dashboard-grid strong {
        display: block;
        margin-top: 5px;
        color: var(--forest-950);
        font-size: 15px;
      }

      .cp-floating-card {
        position: absolute;
        z-index: 4;
        max-width: 245px;
        border-radius: 22px;
        border: 1px solid rgba(255, 253, 247, .28);
        background: rgba(20, 45, 39, .88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
        animation: cpFloat 6s ease-in-out infinite;
      }

      .cp-floating-card strong {
        display: block;
        margin-top: 5px;
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-floating-card small {
        color: rgba(255,253,247,.68);
      }

      .cp-floating-card-one {
        left: 8px;
        top: 92px;
      }

      .cp-floating-card-two {
        right: 8px;
        bottom: 88px;
        animation-delay: -2s;
      }

      .cp-feature-strip {
        overflow: hidden;
        background: var(--forest-950);
        border-block: 1px solid rgba(255,253,247,.08);
        padding: 13px 0;
      }

      .cp-feature-track {
        display: flex;
        gap: 56px;
        width: max-content;
        white-space: nowrap;
        animation: cpTicker 28s linear infinite;
      }

      .cp-feature-track span {
        flex: 0 0 auto;
        color: var(--sage-300);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-stats {
        background: var(--forest-950);
        color: var(--ivory);
        padding: 46px 0;
      }

      .cp-stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        border: 1px solid rgba(255,253,247,.08);
        border-radius: 28px;
        overflow: hidden;
      }

      .cp-stat {
        padding: 26px 18px;
        text-align: center;
        border-right: 1px solid rgba(255,253,247,.08);
        background: rgba(255,253,247,.02);
      }

      .cp-stat:last-child {
        border-right: 0;
      }

      .cp-stat strong {
        display: block;
        color: var(--sage-500);
        font-size: clamp(34px, 4vw, 54px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-stat p {
        margin: 10px 0 0;
        color: rgba(255,253,247,.64);
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-intro-section {
        background:
          radial-gradient(circle at 8% 0%, rgba(142,182,155,.18), transparent 32%);
      }

      .cp-learning-grid,
      .cp-problem-grid,
      .cp-class-grid,
      .cp-testimonial-grid {
        display: grid;
        gap: 18px;
      }

      .cp-learning-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .cp-problem-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .cp-class-grid,
      .cp-testimonial-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .cp-learning-card,
      .cp-problem-card,
      .cp-class-card,
      .cp-testimonial,
      .cp-detail-main-card,
      .cp-detail-side-card,
      .cp-module-card,
      .cp-form-card,
      .cp-dynamic-enroll-form,
      .cp-loader-block,
      .cp-empty-block {
        position: relative;
        border: 1px solid var(--line);
        background: rgba(255, 253, 247, .78);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-sm);
        backdrop-filter: blur(18px);
      }

      .cp-learning-card,
      .cp-problem-card,
      .cp-class-card,
      .cp-testimonial {
        overflow: hidden;
        transition:
          transform .28s var(--ease),
          box-shadow .28s var(--ease),
          border-color .28s var(--ease);
      }

      .cp-learning-card:hover,
      .cp-problem-card:hover,
      .cp-class-card:hover,
      .cp-testimonial:hover {
        transform: translateY(-5px);
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-learning-card {
        padding: 28px;
      }

      .cp-learning-card span,
      .cp-problem-card span {
        display: inline-flex;
        color: var(--forest-800);
        background: rgba(142, 182, 155, .18);
        border: 1px solid rgba(142, 182, 155, .28);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 12px;
        font-weight: 950;
        margin-bottom: 18px;
      }

      .cp-learning-card h3,
      .cp-problem-card h3,
      .cp-class-card h3,
      .cp-testimonial h3 {
        margin: 0 0 10px;
        color: var(--forest-950);
        font-size: 21px;
        line-height: 1.18;
        letter-spacing: -.4px;
      }

      .cp-learning-card p,
      .cp-problem-card p,
      .cp-class-card p,
      .cp-testimonial p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-problem-card {
        padding: 28px;
        min-height: 190px;
      }

      .cp-section-head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 20px;
      }

      .cp-section-head .cp-section-title {
        margin-bottom: 0;
      }

      .cp-class-section {
        background:
          linear-gradient(180deg, rgba(231,241,232,.42), rgba(255,255,255,.66));
      }

      .cp-detail-stack {
        display: grid;
        gap: 16px;
      }

      .cp-detail-card {
        position: relative;
        overflow: hidden;
        border-radius: 32px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.82);
        color: var(--ink);
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          transform .3s var(--ease),
          box-shadow .3s var(--ease),
          border-color .3s var(--ease),
          background .3s var(--ease);
      }

      .cp-detail-card-bg {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 0% 0%, rgba(142,182,155,.20), transparent 30%),
          linear-gradient(135deg, rgba(255,253,247,.84), rgba(231,241,232,.44));
      }

      .cp-detail-card:before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 6px;
        background: linear-gradient(180deg, var(--forest-800), var(--sage-500));
        opacity: .95;
        z-index: 1;
      }

      .cp-detail-card:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-detail-card.open {
        background: var(--forest-800);
        color: var(--ivory);
        border-color: transparent;
        box-shadow: var(--shadow-lg);
      }

      .cp-detail-card.open .cp-detail-card-bg {
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.34) 36%, rgba(255,253,247,.16) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-detail-head {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(160px, 290px);
        align-items: center;
        gap: 22px;
        padding: 27px 31px;
      }

      .cp-class-tag {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        padding: 6px 11px;
        color: var(--forest-800);
        background: rgba(142,182,155,.16);
        border: 1px solid rgba(142,182,155,.28);
        font-size: 11px;
        font-weight: 950;
        margin-bottom: 11px;
      }

      .cp-detail-card.open .cp-class-tag {
        color: var(--ivory);
        background: rgba(255,253,247,.14);
        border-color: rgba(255,253,247,.22);
      }

      .cp-detail-copy h3 {
        margin: 0 0 8px;
        color: var(--forest-950);
        font-size: 27px;
        line-height: 1.12;
        letter-spacing: -.7px;
      }

      .cp-detail-card.open .cp-detail-copy h3 {
        color: var(--ivory);
      }

      .cp-detail-copy p {
        max-width: 680px;
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.72;
      }

      .cp-detail-card.open .cp-detail-copy p {
        color: rgba(255,253,247,.72);
      }

      .cp-detail-meta-box {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 14px;
      }

      .cp-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin: 0 0 16px;
      }

      .cp-detail-meta {
        justify-content: flex-end;
        margin: 0;
      }

      .cp-meta span {
        border-radius: 999px;
        padding: 6px 10px;
        background: rgba(142,182,155,.14);
        color: var(--forest-800);
        font-size: 11px;
        font-weight: 850;
      }

      .cp-detail-card.open .cp-meta span,
      .open-meta span {
        color: var(--ivory);
        background: rgba(255,253,247,.16);
        border: 1px solid rgba(255,253,247,.16);
      }

      .cp-detail-toggle {
        position: relative;
        width: 44px;
        height: 44px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: rgba(255,253,247,.82);
        color: var(--forest-800);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-sm);
        cursor: pointer;
      }

      .cp-detail-card.open .cp-detail-toggle {
        background: rgba(255,253,247,.16);
        color: var(--ivory);
        border-color: rgba(255,253,247,.20);
      }

      .cp-detail-toggle-line {
        position: absolute;
        width: 16px;
        height: 2.5px;
        border-radius: 999px;
        background: currentColor;
        transition: .24s var(--ease);
      }

      .cp-detail-toggle-line:nth-child(1) {
        transform: rotate(0deg);
      }

      .cp-detail-toggle-line:nth-child(2) {
        transform: rotate(90deg) scaleX(1);
      }

      .cp-detail-toggle.open .cp-detail-toggle-line:nth-child(2) {
        transform: rotate(90deg) scaleX(0);
        opacity: 0;
      }

      .cp-detail-body {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition:
          grid-template-rows .54s var(--ease),
          opacity .3s ease;
      }

      .cp-detail-card.open .cp-detail-body {
        grid-template-rows: 1fr;
        opacity: 1;
      }

      .cp-detail-inner {
        min-height: 0;
        overflow: hidden;
        padding: 0 31px;
        transition: padding .54s var(--ease);
      }

      .cp-detail-card.open .cp-detail-inner {
        padding: 0 31px 29px;
      }

      .cp-topic-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
      }

      .cp-topic-grid span {
        border-radius: 999px;
        padding: 9px 12px;
        color: var(--ivory);
        background: rgba(255,253,247,.14);
        border: 1px solid rgba(255,253,247,.18);
        font-size: 12px;
        font-weight: 850;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cp-detail-expanded-row {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 20px;
      }

      .cp-class-card {
        padding: 23px;
        cursor: pointer;
      }

      .cp-premium-class-card {
        min-height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .cp-premium-class-card:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.22), transparent 34%),
          linear-gradient(180deg, rgba(255,253,247,.84), rgba(231,241,232,.34));
        pointer-events: none;
      }

      .cp-premium-class-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-card-topline {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 14px;
      }

      .cp-card-price {
        color: var(--forest-950);
        background: rgba(255,253,247,.78);
        border: 1px solid var(--line);
        border-radius: 999px;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 950;
      }

      .cp-class-card h3 {
        margin: 0 0 10px;
        color: var(--forest-950);
        font-size: 24px;
        line-height: 1.12;
        letter-spacing: -.5px;
      }

      .cp-class-card p {
        color: var(--muted);
        margin: 0 0 16px;
        font-size: 13.5px;
        line-height: 1.7;
      }

      .cp-class-card ul {
        margin: 18px 0;
        padding: 16px 0 0;
        list-style: none;
        border-top: 1px solid var(--line);
      }

      .cp-class-card li {
        color: var(--muted);
        font-size: 13px;
        padding: 5px 0;
        line-height: 1.45;
      }

      .cp-class-card li:before {
        content: "—";
        color: var(--forest-800);
        margin-right: 8px;
        font-weight: 950;
      }

      .cp-premium-class-card .cp-btn {
        width: 100%;
        margin-top: auto;
      }

      .cp-listing-hero {
        max-width: 760px;
        margin-bottom: 24px;
      }

      .cp-listing-hero p {
        margin: -14px 0 0;
        color: var(--muted);
        max-width: 680px;
        line-height: 1.8;
        font-size: 16px;
      }

      .cp-search-shell {
        flex: 1 1 420px;
        max-width: 560px;
        display: grid;
        gap: 7px;
      }

      .cp-search-shell span {
        color: var(--forest-900);
        font-size: 12px;
        font-weight: 900;
      }

      .cp-steps {
        background: var(--forest-950);
        color: var(--ivory);
      }

      .cp-steps .cp-section-title {
        color: var(--ivory);
      }

      .cp-steps .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.06);
        border-color: rgba(255,253,247,.12);
      }

      .cp-step-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-step {
        position: relative;
        padding: 24px;
        border-radius: 26px;
        background: rgba(255,253,247,.055);
        border: 1px solid rgba(255,253,247,.10);
      }

      .cp-step-icon {
        width: 48px;
        height: 48px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--forest-950);
        font-size: 14px;
        font-weight: 950;
        margin-bottom: 22px;
      }

      .cp-step small {
        color: var(--sage-300);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-step h3 {
        margin: 8px 0;
        color: var(--ivory);
        font-size: 18px;
      }

      .cp-step p {
        margin: 0;
        color: rgba(255,253,247,.62);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-testimonial {
        padding: 27px;
      }

      .cp-testimonial.featured {
        background: var(--forest-800);
        color: var(--ivory);
        border-color: transparent;
      }

      .cp-avatar {
        width: 44px;
        height: 44px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-weight: 950;
        margin-bottom: 18px;
      }

      .cp-testimonial.featured .cp-avatar {
        color: var(--forest-950);
        background: var(--sage-500);
      }

      .cp-testimonial.featured p {
        color: rgba(255,253,247,.88);
      }

      .cp-cta {
        text-align: center;
        padding: clamp(68px, 8vw, 100px) 18px;
        color: var(--ivory);
        background:
          radial-gradient(circle at 20% 0%, rgba(142,182,155,.22), transparent 34%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-cta .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.07);
        border-color: rgba(255,253,247,.14);
        margin-bottom: 15px;
      }

      .cp-cta h2 {
        margin: 0 0 10px;
        font-size: clamp(36px, 5vw, 66px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-cta p {
        max-width: 620px;
        margin: 0 auto 28px;
        color: rgba(255,253,247,.68);
        font-size: 16px;
        line-height: 1.7;
      }

      .cp-footer {
        display: flex;
        justify-content: space-between;
        gap: 18px;
        color: rgba(255,253,247,.62);
        background: var(--forest-950);
        padding: 34px clamp(18px,4vw,52px);
        border-top: 1px solid rgba(255,253,247,.08);
        font-size: 13px;
      }

      .cp-footer strong {
        color: var(--ivory);
      }

      .cp-page-wrap,
      .cp-masterclasses-page,
      .cp-detail-page-wrap,
      .cp-my-classes-page {
        padding-top: clamp(36px, 5vw, 58px);
      }

      .cp-page-wrap {
        min-height: calc(100vh - 140px);
        padding-bottom: clamp(54px, 7vw, 90px);
      }

      .cp-auth-shell {
        display: flex;
        justify-content: center;
      }

      .cp-form-card {
        overflow: hidden;
        padding: clamp(24px, 3vw, 36px);
      }

      .cp-auth-card {
        width: min(440px, 100%);
      }

      .cp-register-card {
        width: min(820px, 100%);
      }

      .cp-career-card {
        width: min(940px, 100%);
        margin: 0 auto;
      }

      .cp-form-head {
        margin: 0 0 22px;
      }

      .cp-form-card h1 {
        margin: 13px 0 0;
        color: var(--forest-950);
        font-size: clamp(30px, 3vw, 40px);
        line-height: 1.08;
        letter-spacing: -1px;
      }

      .cp-form-card h2 {
        margin: 0;
        color: var(--forest-950);
        font-size: 18px;
      }

      .cp-form-card p {
        color: var(--muted);
        line-height: 1.7;
        font-size: 14px;
      }

      .cp-form {
        display: grid;
        gap: 16px;
      }

      .cp-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }

      .cp-field {
        display: grid;
        gap: 7px;
      }

      .cp-field.full,
      .cp-form-actions.full {
        grid-column: 1 / -1;
      }

      .cp-field span {
        color: var(--forest-900);
        font-size: 12px;
        font-weight: 850;
      }

      .cp-field small {
        color: var(--muted);
        font-size: 11px;
        font-weight: 700;
      }

      .cp-input {
        width: 100%;
        min-height: 48px;
        border: 1px solid var(--line);
        border-radius: 15px;
        background: rgba(255,253,247,.92);
        color: var(--forest-950);
        padding: 12px 14px;
        outline: none;
        box-shadow: 0 1px 0 rgba(35,83,71,.04);
        transition:
          border-color .18s ease,
          box-shadow .18s ease,
          transform .18s ease,
          background .18s ease;
      }

      .cp-input::placeholder {
        color: rgba(102,120,111,.76);
      }

      .cp-input:focus {
        background: var(--ivory);
        border-color: rgba(35,83,71,.48);
        box-shadow: 0 0 0 4px rgba(142,182,155,.18);
        transform: translateY(-1px);
      }

      .cp-textarea {
        min-height: 112px;
        resize: vertical;
        line-height: 1.58;
      }

      .cp-submit-btn {
        width: fit-content;
        min-width: 160px;
      }

      .cp-form-actions {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }

      .cp-link-btn,
      .cp-form-links button {
        border: 0;
        background: transparent;
        color: var(--forest-800);
        cursor: pointer;
        padding: 7px 0;
        font-size: 13px;
        font-weight: 850;
      }

      .cp-form-links {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        margin-top: 18px;
      }

      .cp-form-links.single {
        justify-content: center;
      }

      .cp-career-step {
        display: grid;
        gap: 16px;
        border: 1px solid var(--line);
        background: rgba(231,241,232,.34);
        border-radius: 22px;
        padding: 18px;
      }

      .cp-step-heading {
        display: flex;
        align-items: center;
        gap: 11px;
      }

      .cp-step-heading small {
        display: inline-flex;
        width: 30px;
        height: 30px;
        flex: 0 0 30px;
        align-items: center;
        justify-content: center;
        border-radius: 11px;
        background: var(--forest-800);
        color: var(--ivory);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-step-heading h2 {
        margin: 0;
      }

      .cp-upload-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      .cp-file-drop {
        position: relative;
        display: grid;
        place-items: center;
        gap: 6px;
        text-align: center;
        border: 1.5px dashed rgba(35,83,71,.25);
        border-radius: 20px;
        padding: 23px 16px;
        background: rgba(255,253,247,.64);
        cursor: pointer;
        transition: .22s var(--ease);
      }

      .cp-file-drop:hover {
        transform: translateY(-2px);
        border-color: rgba(35,83,71,.48);
        box-shadow: var(--shadow-sm);
      }

      .cp-file-drop strong {
        color: var(--forest-950);
        font-size: 15px;
      }

      .cp-file-drop span {
        color: var(--forest-800);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-file-drop small {
        color: var(--muted);
        font-size: 11px;
      }

      .cp-file-drop input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }

      .cp-inline-message {
        grid-column: 1 / -1;
        margin: 0 !important;
        border-radius: 15px;
        padding: 12px 14px;
        font-size: 13px;
        font-weight: 800;
      }

      .cp-inline-message.info {
        color: #244a70;
        background: rgba(59,130,246,.08);
        border: 1px solid rgba(59,130,246,.14);
      }

      .cp-inline-message.success {
        color: var(--forest-800);
        background: rgba(142,182,155,.16);
        border: 1px solid rgba(142,182,155,.24);
      }

      .cp-inline-message.error {
        color: #a33d2d;
        background: rgba(194,65,12,.07);
        border: 1px solid rgba(194,65,12,.12);
      }

      .cp-loader-block,
      .cp-empty-block {
        padding: 34px;
        text-align: center;
      }

      .cp-loader-dot {
        display: inline-block;
        width: 30px;
        height: 30px;
        border-radius: 999px;
        border: 3px solid rgba(35,83,71,.12);
        border-top-color: var(--forest-800);
        animation: cpSpin .78s linear infinite;
      }

      .cp-empty-block h3 {
        margin: 0 0 8px;
        color: var(--forest-950);
        font-size: 24px;
      }

      .cp-empty-block p {
        margin: 0;
        color: var(--muted);
      }

      .cp-session-filter {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        align-items: flex-end;
        margin-bottom: 26px;
      }

      .cp-scroll-sentinel {
        min-height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 18px 0 2px;
        color: var(--muted);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-detail-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 22px;
        align-items: start;
      }

      .cp-detail-main-card,
      .cp-detail-side-card,
      .cp-module-card {
        padding: 25px;
      }

      .cp-detail-main-card {
        position: relative;
      }

      .cp-share-icon-btn {
        position: absolute;
        right: 18px;
        top: 18px;
        z-index: 3;
        width: 42px;
        height: 42px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.94);
        color: var(--forest-800);
        box-shadow: var(--shadow-sm);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: .2s var(--ease);
      }

      .cp-share-icon-btn:hover {
        transform: translateY(-2px) scale(1.03);
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-share-icon-btn svg {
        width: 18px;
        height: 18px;
        fill: currentColor;
      }

      .cp-card-share-icon-btn {
        right: 14px;
        top: 14px;
        width: 36px;
        height: 36px;
      }

      .cp-detail-main-card > p,
      .cp-detail-side-card p {
        color: var(--muted);
        line-height: 1.75;
      }

      .cp-detail-main-card h3,
      .cp-detail-side-card h3 {
        margin: 25px 0 12px;
        color: var(--forest-950);
        font-size: 19px;
      }

      .cp-detail-side-card {
        position: sticky;
        top: 96px;
      }

      .cp-detail-stat-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin: 18px 0 6px;
      }

      .cp-detail-stat-grid div,
      .cp-response-grid div,
      .cp-my-class-registered,
      .cp-enrolled-box,
      .cp-trainer-card {
        border-radius: 17px;
        background: rgba(231,241,232,.44);
        border: 1px solid var(--line);
        padding: 13px;
      }

      .cp-detail-stat-grid span,
      .cp-response-grid span,
      .cp-enrolled-box small,
      .cp-my-class-registered small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .8px;
        margin-bottom: 5px;
      }

      .cp-detail-stat-grid strong,
      .cp-response-grid strong,
      .cp-enrolled-box strong,
      .cp-my-class-registered strong {
        display: block;
        color: var(--forest-950);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-detail-topic-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .cp-detail-topic-list span,
      .cp-form-field-preview span {
        border-radius: 999px;
        background: rgba(142,182,155,.15);
        border: 1px solid rgba(142,182,155,.24);
        color: var(--forest-800);
        font-size: 12px;
        font-weight: 850;
        padding: 9px 12px;
      }

      .cp-module-list {
        display: grid;
        gap: 12px;
      }

      .cp-module-card {
        box-shadow: none;
        background: rgba(255,253,247,.58);
      }

      .cp-module-card strong {
        display: block;
        color: var(--forest-950);
        margin-bottom: 7px;
      }

      .cp-module-card p,
      .cp-module-card ul {
        color: var(--muted);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-module-card ul {
        margin: 8px 0 0;
        padding-left: 20px;
      }

      .cp-detail-action-stack {
        display: grid;
        gap: 10px;
        margin-top: 14px;
      }

      .cp-detail-action-stack .cp-btn {
        width: 100%;
        text-align: center;
        text-decoration: none;
      }

      .cp-enrolled-box {
        display: grid;
        grid-template-columns: minmax(150px, .42fr) 1fr;
        gap: 14px;
        align-items: center;
        margin: 18px 0 4px;
      }

      .cp-enrolled-box p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
        line-height: 1.6;
      }

      .cp-response-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .cp-form-field-preview {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .cp-trainer-list {
        display: grid;
        gap: 10px;
        margin: 15px 0 16px;
      }

      .cp-trainer-card {
        display: grid;
        grid-template-columns: 46px 1fr;
        gap: 12px;
        align-items: center;
      }

      .cp-trainer-card img,
      .cp-trainer-card > span {
        width: 46px;
        height: 46px;
        border-radius: 15px;
        object-fit: cover;
      }

      .cp-trainer-card > span {
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-weight: 950;
      }

      .cp-trainer-card small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .8px;
      }

      .cp-trainer-card strong {
        display: block;
        color: var(--forest-950);
        font-size: 13px;
      }

      .cp-trainer-card em {
        display: block;
        color: var(--muted);
        font-size: 11px;
        font-style: normal;
        text-transform: capitalize;
        margin-top: 2px;
      }

      .cp-enroll-form-shell {
        padding-top: 26px;
        scroll-margin-top: 96px;
      }

      .cp-dynamic-enroll-form {
        max-width: 780px;
        margin: 0 auto;
        padding: clamp(22px, 3vw, 32px);
      }

      .cp-dynamic-form-head {
        grid-column: 1 / -1;
        margin-bottom: 4px;
      }

      .cp-dynamic-form-head h3 {
        margin: 11px 0 5px;
        color: var(--forest-950);
        font-size: 24px;
      }

      .cp-dynamic-form-head p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
      }

      .cp-login-hint {
        grid-column: 1 / -1;
        border-radius: 16px;
        background: rgba(142,182,155,.14);
        border: 1px solid rgba(142,182,155,.24);
        color: var(--forest-800);
        padding: 12px 14px;
        font-size: 13px;
        font-weight: 800;
      }

      .cp-login-hint button {
        border: 0;
        background: transparent;
        color: var(--forest-900);
        font-weight: 950;
        cursor: pointer;
        padding: 0;
      }

      .cp-field-error {
        color: #a33d2d !important;
        font-weight: 850;
      }

      .cp-password-strength {
        display: inline-flex;
        width: max-content;
        border-radius: 999px;
        padding: 5px 9px;
        background: rgba(176, 105, 35, .09);
        color: #9a5b20 !important;
        border: 1px solid rgba(176, 105, 35, .16);
        font-size: 11px !important;
        font-weight: 850 !important;
      }

      .cp-password-strength.strong {
        background: rgba(142,182,155,.16);
        color: var(--forest-800) !important;
        border-color: rgba(142,182,155,.24);
      }

      .cp-radio-list {
        display: grid;
        gap: 8px;
      }

      .cp-radio-list label,
      .cp-checkbox-line {
        display: flex;
        align-items: center;
        gap: 9px;
        border: 1px solid var(--line);
        border-radius: 15px;
        background: rgba(255,253,247,.72);
        padding: 11px 12px;
        color: var(--forest-900);
        font-size: 13px;
        font-weight: 800;
      }

      .cp-radio-list input,
      .cp-checkbox-line input {
        accent-color: var(--forest-800);
      }

      .cp-my-class-grid .cp-class-card {
        display: flex;
        flex-direction: column;
      }

      .cp-my-class-card {
        min-height: 100%;
        padding-top: 22px;
      }

      .cp-my-class-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: auto;
      }

      .cp-small-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        padding: 10px 14px;
        font-size: 12px;
      }

      .cp-my-class-actions .cp-small-link {
        flex: 1 1 110px;
      }

      .cp-my-class-card:focus-visible,
      .cp-class-card[role="button"]:focus-visible {
        outline: 3px solid rgba(142,182,155,.42);
        outline-offset: 4px;
      }

      .cp-inquiry-overlay {
        position: fixed;
        inset: 0;
        z-index: 240;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
        background: rgba(20, 45, 39, .42);
        backdrop-filter: blur(10px) saturate(120%);
      }

      .cp-inquiry-card {
        position: relative;
        width: min(590px, calc(100vw - 28px));
        border-radius: 32px;
        background: linear-gradient(145deg, rgba(255,253,247,.98), rgba(231,241,232,.96));
        border: 1px solid rgba(255,253,247,.44);
        box-shadow: var(--shadow-lg);
        padding: 28px;
        overflow: hidden;
      }

      .cp-inquiry-card:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 8% 0%, rgba(142,182,155,.26), transparent 34%),
          radial-gradient(circle at 100% 100%, rgba(35,83,71,.10), transparent 32%);
      }

      .cp-inquiry-close {
        position: absolute;
        right: 16px;
        top: 16px;
        z-index: 3;
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.9);
        color: var(--forest-800);
        font-size: 24px;
        font-weight: 950;
        line-height: 1;
        cursor: pointer;
        transition: .18s var(--ease);
      }

      .cp-inquiry-close:hover {
        transform: rotate(90deg) scale(1.04);
        color: var(--ivory);
        background: var(--forest-800);
      }

      .cp-inquiry-copy,
      .cp-inquiry-form {
        position: relative;
        z-index: 2;
      }

      .cp-inquiry-copy {
        text-align: center;
        padding: 4px 44px 18px;
      }

      .cp-inquiry-copy h2 {
        margin: 13px 0 8px;
        color: var(--forest-950);
        font-size: 31px;
        line-height: 1.05;
        letter-spacing: -1px;
      }

      .cp-inquiry-copy p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.6;
      }

      .cp-inquiry-form {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-inquiry-form label {
        display: grid;
        gap: 7px;
        color: var(--forest-900);
        font-size: 12px;
        font-weight: 900;
      }

      .cp-inquiry-form label.full,
      .cp-inquiry-error,
      .cp-inquiry-actions {
        grid-column: 1 / -1;
      }

      .cp-inquiry-error {
        margin: 0;
        border-radius: 15px;
        background: rgba(194,65,12,.07);
        color: #a33d2d;
        border: 1px solid rgba(194,65,12,.12);
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-inquiry-actions {
        display: flex;
        gap: 10px;
        align-items: center;
        justify-content: center;
        padding-top: 2px;
      }

      .cp-inquiry-actions .cp-btn {
        padding: 12px 22px;
        font-size: 12px;
        min-width: 116px;
      }

      .cp-click-layer {
        position: fixed;
        inset: 0;
        z-index: 99999;
        pointer-events: none;
        overflow: hidden;
        contain: layout paint;
      }

      .cp-cursor-glow {
        position: absolute;
        left: 0;
        top: 0;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(142,182,155,.45), rgba(35,83,71,.14) 46%, transparent 72%);
        opacity: 0;
        transform: translate3d(-80px,-80px,0) translate(-50%, -50%);
        transition: opacity .18s ease;
        will-change: transform, opacity;
      }

      .cp-click-burst {
        position: absolute;
        left: var(--x);
        top: var(--y);
        width: 0;
        height: 0;
      }

      .cp-click-ring {
        position: absolute;
        left: 0;
        top: 0;
        width: 14px;
        height: 14px;
        border-radius: 999px;
        border: 2px solid rgba(35,83,71,.45);
        transform: translate(-50%, -50%) scale(.2);
        animation: cpClickRing .54s ease-out forwards;
      }

      .cp-click-dot {
        position: absolute;
        left: 0;
        top: 0;
        width: var(--size);
        height: var(--size);
        border-radius: 999px;
        background: var(--color);
        animation: cpClickDot .62s var(--ease) forwards;
      }

      @keyframes cpClickRing {
        to {
          opacity: 0;
          transform: translate(-50%, -50%) scale(3.6);
        }
      }

      @keyframes cpClickDot {
        0% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(.8);
        }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.1);
        }
      }
              .cp-detail-hero {
        position: relative;
        overflow: hidden;
        border-radius: 38px;
        padding: clamp(28px, 5vw, 54px);
        margin-bottom: 24px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.34) 36%, rgba(255,253,247,.16) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-detail-hero:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.34), transparent 32%),
          radial-gradient(circle at 86% 88%, rgba(255,253,247,.16), transparent 30%);
        pointer-events: none;
      }

      .cp-detail-hero > * {
        position: relative;
        z-index: 1;
      }

      .cp-detail-hero .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.08);
        border-color: rgba(255,253,247,.16);
      }

      .cp-detail-hero .cp-section-title {
        color: var(--ivory);
        max-width: 880px;
        margin-bottom: 18px;
      }

      .cp-detail-hero p {
        max-width: 720px;
        margin: 0;
        color: rgba(255,253,247,.72);
        font-size: 16px;
        line-height: 1.8;
      }

      .cp-detail-hero-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 24px;
      }

      .cp-detail-hero-meta span {
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.16);
        background: rgba(255,253,247,.08);
        color: rgba(255,253,247,.86);
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-detail-main-card.is-premium {
        overflow: hidden;
      }

      .cp-detail-main-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.18), transparent 32%),
          linear-gradient(180deg, rgba(255,253,247,.76), rgba(231,241,232,.28));
        pointer-events: none;
      }

      .cp-detail-main-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-detail-side-card.is-premium {
        overflow: hidden;
      }

      .cp-detail-side-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(142,182,155,.18) 38%, transparent 48%),
          radial-gradient(circle at 100% 0%, rgba(142,182,155,.20), transparent 32%);
        pointer-events: none;
      }

      .cp-detail-side-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-career-hero {
        position: relative;
        overflow: hidden;
        border-radius: 38px;
        padding: clamp(28px, 5vw, 54px);
        margin-bottom: 24px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.34) 36%, rgba(255,253,247,.16) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-career-hero:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 16% 0%, rgba(142,182,155,.34), transparent 32%),
          radial-gradient(circle at 90% 90%, rgba(255,253,247,.16), transparent 30%);
        pointer-events: none;
      }

      .cp-career-hero > * {
        position: relative;
        z-index: 1;
      }

      .cp-career-hero .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.08);
        border-color: rgba(255,253,247,.16);
      }

      .cp-career-hero h1 {
        margin: 16px 0 12px;
        max-width: 780px;
        color: var(--ivory);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(42px, 5vw, 68px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-career-hero p {
        max-width: 680px;
        margin: 0;
        color: rgba(255,253,247,.72);
        font-size: 16px;
        line-height: 1.8;
      }

      .cp-career-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 24px;
      }

      .cp-career-badges span {
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.16);
        background: rgba(255,253,247,.08);
        color: rgba(255,253,247,.86);
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-career-card.is-premium {
        overflow: hidden;
      }

      .cp-career-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.20), transparent 32%),
          linear-gradient(180deg, rgba(255,253,247,.80), rgba(231,241,232,.34));
        pointer-events: none;
      }

      .cp-career-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-inquiry-card.is-premium {
        width: min(620px, calc(100vw - 28px));
      }

      .cp-inquiry-card.is-premium:after {
        content: "";
        position: absolute;
        left: 28px;
        right: 28px;
        top: 0;
        height: 4px;
        border-radius: 0 0 999px 999px;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }
              .cp-page-transition {
        min-height: calc(100vh - 154px);
      }

      .cp-auth-split {
        display: grid;
        grid-template-columns: minmax(280px, 0.85fr) minmax(320px, 1fr);
        gap: 22px;
        align-items: stretch;
      }

      .cp-auth-visual {
        position: relative;
        overflow: hidden;
        min-height: 520px;
        border-radius: 34px;
        padding: 30px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.32) 36%, rgba(255,253,247,.14) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .cp-auth-visual:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 20% 0%, rgba(142,182,155,.35), transparent 32%),
          radial-gradient(circle at 90% 90%, rgba(255,253,247,.16), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        max-width: 360px;
        margin: 14px 0 12px;
        color: var(--ivory);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(34px, 4vw, 50px);
        line-height: 1.02;
        letter-spacing: -1.6px;
      }

      .cp-auth-visual p {
        max-width: 390px;
        margin: 0;
        color: rgba(255,253,247,.72);
        line-height: 1.75;
        font-size: 14px;
      }

      .cp-auth-visual-list {
        display: grid;
        gap: 10px;
        margin-top: 28px;
      }

      .cp-auth-visual-list span {
        display: flex;
        align-items: center;
        gap: 10px;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.14);
        background: rgba(255,253,247,.08);
        padding: 9px 12px;
        color: rgba(255,253,247,.86);
        font-size: 12px;
        font-weight: 850;
      }

      .cp-auth-visual-card {
        border-radius: 24px;
        border: 1px solid rgba(255,253,247,.16);
        background: rgba(255,253,247,.10);
        padding: 18px;
        backdrop-filter: blur(18px);
      }

      .cp-auth-visual-card small {
        display: block;
        color: rgba(255,253,247,.58);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 8px;
      }

      .cp-auth-visual-card strong {
        display: block;
        color: var(--ivory);
        font-size: 18px;
        line-height: 1.35;
      }

      .cp-lift-card {
        align-self: center;
      }

      .cp-portal-summary {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
        margin: 0 0 24px;
      }

      .cp-portal-card {
        border-radius: 24px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.78);
        box-shadow: var(--shadow-sm);
        padding: 20px;
      }

      .cp-portal-card small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .9px;
        margin-bottom: 9px;
      }

      .cp-portal-card strong {
        display: block;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: 28px;
        line-height: 1;
      }

      .cp-portal-card span {
        display: block;
        margin-top: 7px;
        color: var(--muted);
        font-size: 12px;
        font-weight: 750;
      }

      .cp-my-classes-head {
        display: flex;
        justify-content: space-between;
        gap: 18px;
        align-items: flex-end;
        margin-bottom: 22px;
      }

      .cp-my-classes-head .cp-section-title {
        margin-bottom: 0;
      }

      .cp-class-meta-label {
        display: inline-flex;
        width: fit-content;
        margin-bottom: 12px;
        color: var(--forest-800);
        background: rgba(142,182,155,.16);
        border: 1px solid rgba(142,182,155,.26);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
        text-transform: capitalize;
      }

      .cp-auth-page .cp-form-card {
        min-height: auto;
      }

      @media (max-width: 980px) {
        .cp-auth-split,
        .cp-portal-summary {
          grid-template-columns: 1fr;
        }

        .cp-auth-visual {
          min-height: 390px;
        }

        .cp-my-classes-head {
          align-items: flex-start;
          flex-direction: column;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-visual {
          min-height: 340px;
          padding: 24px;
          border-radius: 28px;
        }

        .cp-auth-visual h2 {
          font-size: 34px;
        }
      }

            .cp-premium-loader {
        overflow: hidden;
      }

      .cp-premium-loader:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(142,182,155,.20) 40%, transparent 52%),
          radial-gradient(circle at 0 0, rgba(142,182,155,.20), transparent 32%);
        pointer-events: none;
      }

      .cp-premium-loader > * {
        position: relative;
        z-index: 1;
      }

      .cp-loader-mark {
        width: 54px;
        height: 54px;
        margin: 0 auto 14px;
        border-radius: 18px;
        display: grid;
        place-items: center;
        background: rgba(35,83,71,.08);
        border: 1px solid rgba(35,83,71,.12);
      }

      .cp-loader-block p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-empty-block {
        overflow: hidden;
      }

      .cp-empty-block:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 50% 0, rgba(142,182,155,.20), transparent 34%),
          linear-gradient(180deg, rgba(255,253,247,.78), rgba(231,241,232,.28));
        pointer-events: none;
      }

      .cp-empty-block > * {
        position: relative;
        z-index: 1;
      }

      .cp-empty-icon {
        width: 56px;
        height: 56px;
        margin: 0 auto 16px;
        border-radius: 20px;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(142,182,155,.34) 40%, transparent 54%),
          var(--forest-800);
        box-shadow: var(--shadow-sm);
      }

      .cp-field-error {
        display: inline-flex;
        width: fit-content;
        margin-top: 1px;
        border-radius: 999px;
        background: rgba(194,65,12,.07);
        border: 1px solid rgba(194,65,12,.12);
        color: #a33d2d !important;
        padding: 5px 9px;
        font-size: 11px !important;
        font-weight: 850;
      }

      .cp-enrollment-card {
        overflow: hidden;
      }

      .cp-enrollment-card:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.22), transparent 32%),
          linear-gradient(180deg, rgba(255,253,247,.86), rgba(231,241,232,.32));
        pointer-events: none;
      }

      .cp-enrollment-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-enrollment-intro {
        display: grid;
        gap: 8px;
        margin-bottom: 4px;
      }

      .cp-enrollment-intro h3 {
        margin: 0;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(28px, 3vw, 38px);
        line-height: 1.06;
        letter-spacing: -1px;
      }

      .cp-enrollment-intro p {
        margin: 0;
        max-width: 660px;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-field-shell {
        position: relative;
        border: 1px solid rgba(35,83,71,.10);
        background: rgba(255,253,247,.54);
        border-radius: 20px;
        padding: 14px;
        transition:
          border-color .18s ease,
          box-shadow .18s ease,
          background .18s ease,
          transform .18s ease;
      }

      .cp-field-shell:focus-within {
        border-color: rgba(35,83,71,.32);
        background: rgba(255,253,247,.82);
        box-shadow: 0 12px 28px rgba(20,45,39,.07);
        transform: translateY(-1px);
      }

      .cp-field-shell .cp-input {
        background: rgba(255,253,247,.92);
      }

      .cp-required-star {
        color: #a33d2d;
        margin-left: 2px;
      }

      .cp-password-note {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        color: var(--muted);
        font-size: 11px;
        font-weight: 750;
      }

      .cp-submit-wide {
        width: 100%;
        min-height: 52px;
      }

      .cp-form-divider {
        grid-column: 1 / -1;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(35,83,71,.14), transparent);
        margin: 2px 0;
      }

      .cp-select-multiple-hint {
        display: block;
        color: var(--muted);
        font-size: 11px;
        font-weight: 750;
        margin-top: 4px;
      }


            .cp-auth-page {
        padding: 0;
        min-height: calc(100vh - 78px);
        display: grid;
        align-items: stretch;
      }

      .cp-auth-shell-full {
        width: min(1280px, calc(100% - 34px));
        min-height: calc(100vh - 120px);
        margin: 26px auto;
        display: grid;
      }

      .cp-auth-stage {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 18px;
        min-height: 720px;
        border-radius: 42px;
        overflow: hidden;
        isolation: isolate;
      }

      .cp-auth-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(142,182,155,.20) 36%,
            rgba(255,253,247,.16) 41%,
            transparent 52%
          ),
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.22), transparent 32%),
          rgba(255,253,247,.38);
        border: 1px solid rgba(35,83,71,.10);
        box-shadow: var(--shadow-lg);
        pointer-events: none;
        z-index: -1;
      }

      .cp-auth-visual {
        position: relative;
        min-height: 100%;
        border-radius: 38px;
        padding: clamp(28px, 4vw, 52px);
        color: var(--ivory);
        overflow: hidden;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(142,182,155,.34) 36%,
            rgba(255,253,247,.16) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            rgba(255,253,247,.10) 0 2px,
            rgba(20,45,39,.18) 2px 3px,
            transparent 3px 15px
          ),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        order: 1;
      }

      .cp-auth-stage.is-register .cp-auth-visual {
        order: 2;
      }

      .cp-auth-visual::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 14% 0%, rgba(142,182,155,.36), transparent 32%),
          radial-gradient(circle at 86% 86%, rgba(255,253,247,.18), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        margin: 18px 0 14px;
        max-width: 500px;
        color: var(--ivory);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(44px, 5vw, 76px);
        line-height: .96;
        letter-spacing: -2.6px;
      }

      .cp-auth-visual p {
        max-width: 480px;
        margin: 0;
        color: rgba(255,253,247,.72);
        font-size: 15px;
        line-height: 1.85;
      }

      .cp-auth-visual .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.08);
        border-color: rgba(255,253,247,.16);
      }

      .cp-auth-visual-list {
        display: grid;
        gap: 10px;
        margin-top: 30px;
      }

      .cp-auth-visual-list span {
        display: flex;
        align-items: center;
        gap: 10px;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.14);
        background: rgba(255,253,247,.08);
        color: rgba(255,253,247,.86);
        padding: 9px 13px;
        font-size: 12px;
        font-weight: 850;
        backdrop-filter: blur(16px);
      }

      .cp-auth-visual-card {
        width: min(100%, 430px);
        border-radius: 28px;
        border: 1px solid rgba(255,253,247,.18);
        background: rgba(255,253,247,.10);
        backdrop-filter: blur(20px);
        padding: 20px;
        box-shadow: 0 22px 60px rgba(0,0,0,.14);
      }

      .cp-auth-visual-card small {
        display: block;
        color: rgba(255,253,247,.56);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 8px;
      }

      .cp-auth-visual-card strong {
        display: block;
        color: var(--ivory);
        font-size: 20px;
        line-height: 1.35;
      }

      .cp-auth-form-pane {
        position: relative;
        order: 2;
        min-height: 100%;
        border-radius: 38px;
        display: grid;
        place-items: center;
        padding: clamp(22px, 3vw, 42px);
        background: rgba(255,253,247,.36);
        border: 1px solid rgba(255,253,247,.54);
        backdrop-filter: blur(24px) saturate(125%);
        overflow: hidden;
      }

      .cp-auth-stage.is-register .cp-auth-form-pane {
        order: 1;
      }

      .cp-auth-form-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.24), transparent 32%),
          linear-gradient(180deg, rgba(255,253,247,.78), rgba(231,241,232,.34));
        pointer-events: none;
      }

      .cp-auth-glass-card {
        position: relative;
        z-index: 1;
        width: min(100%, 560px);
        border-radius: 34px;
        border: 1px solid rgba(35,83,71,.13);
        background: rgba(255,253,247,.74);
        box-shadow: var(--shadow-lg);
        backdrop-filter: blur(24px);
        padding: clamp(24px, 3vw, 36px);
        overflow: hidden;
      }

      .cp-auth-glass-card::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(142,182,155,.18) 40%, transparent 52%),
          radial-gradient(circle at 100% 0, rgba(142,182,155,.18), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-glass-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-tabs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 6px;
        margin-bottom: 22px;
        padding: 6px;
        border-radius: 999px;
        background: rgba(35,83,71,.07);
        border: 1px solid rgba(35,83,71,.10);
      }

      .cp-auth-tab {
        position: relative;
        border: 0;
        background: transparent;
        color: var(--muted);
        border-radius: 999px;
        padding: 11px 14px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 900;
        overflow: hidden;
      }

      .cp-auth-tab.is-active {
        color: var(--ivory);
      }

      .cp-auth-tab-bg {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--forest-800);
        box-shadow: 0 14px 30px rgba(35,83,71,.20);
        z-index: -1;
      }

      .cp-auth-form-title {
        margin-bottom: 22px;
      }

      .cp-auth-form-title h1 {
        margin: 13px 0 8px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(34px, 4vw, 50px);
        line-height: 1;
        letter-spacing: -1.7px;
      }

      .cp-auth-form-title p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.7;
      }

      .cp-auth-form-scroll {
        max-height: calc(100vh - 280px);
        overflow: auto;
        padding-right: 3px;
      }

      .cp-auth-form-scroll::-webkit-scrollbar {
        width: 6px;
      }

      .cp-auth-form-scroll::-webkit-scrollbar-thumb {
        background: rgba(35,83,71,.18);
        border-radius: 999px;
      }

      .cp-auth-switch-line {
        margin: 18px 0 0;
        color: var(--muted);
        font-size: 13px;
        text-align: center;
      }

      .cp-auth-switch-line button {
        border: 0;
        background: transparent;
        color: var(--forest-800);
        cursor: pointer;
        font-weight: 950;
        padding: 0 2px;
      }

      @media (max-width: 980px) {
        .cp-auth-shell-full {
          min-height: auto;
          margin: 18px auto;
        }

        .cp-auth-stage {
          grid-template-columns: 1fr;
          min-height: auto;
        }

        .cp-auth-visual,
        .cp-auth-stage.is-register .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-stage.is-register .cp-auth-form-pane {
          order: initial;
        }

        .cp-auth-visual {
          min-height: 420px;
        }

        .cp-auth-form-scroll {
          max-height: none;
          overflow: visible;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-shell-full {
          width: min(100% - 24px, 1280px);
        }

        .cp-auth-stage {
          gap: 12px;
          border-radius: 30px;
        }

        .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-glass-card {
          border-radius: 28px;
        }

        .cp-auth-visual {
          min-height: 360px;
          padding: 24px;
        }

        .cp-auth-visual h2 {
          font-size: 40px;
          letter-spacing: -1.8px;
        }

        .cp-auth-form-pane {
          padding: 14px;
        }

        .cp-auth-glass-card {
          padding: 22px;
        }
      }

            /* FULLSCREEN GLASS AUTH OVERRIDE */
      .cp-auth-page {
        padding: 0 !important;
        min-height: calc(100vh - 78px) !important;
        display: block !important;
        background:
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.24), transparent 34%),
          radial-gradient(circle at 92% 8%, rgba(35,83,71,.12), transparent 32%),
          linear-gradient(135deg, rgba(247,250,245,.94), rgba(255,253,247,.86));
      }

      .cp-auth-shell-full {
        width: 100% !important;
        min-height: calc(100vh - 78px) !important;
        margin: 0 !important;
        display: grid !important;
      }

      .cp-auth-stage {
        position: relative !important;
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 0 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        overflow: hidden !important;
        isolation: isolate !important;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(142,182,155,.22) 36%,
            rgba(255,253,247,.18) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            rgba(255,253,247,.08) 0 2px,
            rgba(20,45,39,.08) 2px 3px,
            transparent 3px 16px
          ),
          linear-gradient(135deg, #f7faf5, #fffdf7);
      }

      .cp-auth-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -2;
        background:
          radial-gradient(circle at 20% 10%, rgba(142,182,155,.28), transparent 34%),
          radial-gradient(circle at 88% 80%, rgba(35,83,71,.14), transparent 30%),
          linear-gradient(180deg, rgba(255,253,247,.58), rgba(231,241,232,.36));
        pointer-events: none;
      }

      .cp-auth-visual {
        position: relative !important;
        order: 1 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        padding: clamp(34px, 5vw, 74px) !important;
        color: var(--ivory) !important;
        overflow: hidden !important;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(142,182,155,.36) 36%,
            rgba(255,253,247,.18) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            rgba(255,253,247,.10) 0 2px,
            rgba(20,45,39,.20) 2px 3px,
            transparent 3px 15px
          ),
          linear-gradient(135deg, var(--forest-950), var(--forest-800)) !important;
        box-shadow: none !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: space-between !important;
      }

      .cp-auth-stage.is-register .cp-auth-visual {
        order: 2 !important;
      }

      .cp-auth-visual::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 15% 0%, rgba(142,182,155,.42), transparent 34%),
          radial-gradient(circle at 85% 84%, rgba(255,253,247,.20), transparent 34%),
          linear-gradient(180deg, rgba(255,255,255,.04), transparent);
        pointer-events: none;
      }

      .cp-auth-visual::after {
        content: "";
        position: absolute;
        inset: 20px;
        border: 1px solid rgba(255,253,247,.12);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        margin: 20px 0 16px !important;
        max-width: 560px !important;
        color: var(--ivory) !important;
        font-family: "Fraunces", Georgia, serif !important;
        font-size: clamp(50px, 5.6vw, 88px) !important;
        line-height: .94 !important;
        letter-spacing: -3px !important;
      }

      .cp-auth-visual p {
        max-width: 500px !important;
        margin: 0 !important;
        color: rgba(255,253,247,.72) !important;
        font-size: 16px !important;
        line-height: 1.85 !important;
      }

      .cp-auth-visual .cp-section-label {
        color: var(--sage-300) !important;
        background: rgba(255,253,247,.08) !important;
        border-color: rgba(255,253,247,.16) !important;
      }

      .cp-auth-visual-list {
        display: grid !important;
        gap: 10px !important;
        margin-top: 34px !important;
      }

      .cp-auth-visual-list span {
        display: flex !important;
        align-items: center !important;
        width: fit-content !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255,253,247,.14) !important;
        background: rgba(255,253,247,.08) !important;
        color: rgba(255,253,247,.88) !important;
        padding: 10px 14px !important;
        font-size: 12px !important;
        font-weight: 850 !important;
        backdrop-filter: blur(18px) !important;
      }

      .cp-auth-visual-card {
        width: min(100%, 460px) !important;
        border-radius: 30px !important;
        border: 1px solid rgba(255,253,247,.18) !important;
        background: rgba(255,253,247,.10) !important;
        backdrop-filter: blur(24px) saturate(130%) !important;
        padding: 22px !important;
        box-shadow: 0 28px 80px rgba(0,0,0,.16) !important;
      }

      .cp-auth-visual-card small {
        display: block !important;
        color: rgba(255,253,247,.58) !important;
        font-size: 10px !important;
        font-weight: 950 !important;
        text-transform: uppercase !important;
        letter-spacing: 1px !important;
        margin-bottom: 9px !important;
      }

      .cp-auth-visual-card strong {
        display: block !important;
        color: var(--ivory) !important;
        font-size: 21px !important;
        line-height: 1.35 !important;
      }

      .cp-auth-form-pane {
        position: relative !important;
        order: 2 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        display: grid !important;
        place-items: center !important;
        padding: clamp(24px, 4vw, 64px) !important;
        overflow: hidden !important;
        background:
          radial-gradient(circle at 20% 0%, rgba(142,182,155,.26), transparent 34%),
          radial-gradient(circle at 90% 90%, rgba(35,83,71,.10), transparent 32%),
          rgba(255,253,247,.26) !important;
        border: 0 !important;
        backdrop-filter: blur(26px) saturate(130%) !important;
      }

      .cp-auth-stage.is-register .cp-auth-form-pane {
        order: 1 !important;
      }

      .cp-auth-form-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(142,182,155,.22) 36%,
            rgba(255,253,247,.22) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            rgba(255,253,247,.18) 0 2px,
            rgba(35,83,71,.06) 2px 3px,
            transparent 3px 15px
          );
        opacity: .78;
        pointer-events: none;
      }

      .cp-auth-form-pane::after {
        content: "";
        position: absolute;
        width: 460px;
        height: 460px;
        border-radius: 999px;
        right: -160px;
        bottom: -170px;
        background: radial-gradient(circle, rgba(142,182,155,.38), transparent 66%);
        pointer-events: none;
        filter: blur(2px);
      }

      .cp-auth-glass-card {
        position: relative !important;
        z-index: 1 !important;
        width: min(100%, 590px) !important;
        max-height: calc(100vh - 150px) !important;
        overflow: auto !important;
        border-radius: 38px !important;
        border: 1px solid rgba(255,255,255,.52) !important;
        background:
          linear-gradient(
            145deg,
            rgba(255,253,247,.56),
            rgba(231,241,232,.30)
          ) !important;
        box-shadow:
          0 34px 110px rgba(20,45,39,.20),
          inset 0 1px 0 rgba(255,255,255,.76),
          inset 0 -1px 0 rgba(35,83,71,.06) !important;
        backdrop-filter: blur(34px) saturate(150%) !important;
        -webkit-backdrop-filter: blur(34px) saturate(150%) !important;
        padding: clamp(26px, 3.4vw, 44px) !important;
      }

      .cp-auth-glass-card::-webkit-scrollbar {
        width: 6px;
      }

      .cp-auth-glass-card::-webkit-scrollbar-thumb {
        background: rgba(35,83,71,.18);
        border-radius: 999px;
      }

      .cp-auth-glass-card::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(255,255,255,.30) 40%, transparent 52%),
          radial-gradient(circle at 0 0, rgba(142,182,155,.26), transparent 32%),
          radial-gradient(circle at 100% 100%, rgba(35,83,71,.08), transparent 34%);
        pointer-events: none;
      }

      .cp-auth-glass-card::after {
        content: "";
        position: absolute;
        inset: 1px;
        border-radius: inherit;
        border: 1px solid rgba(255,255,255,.35);
        pointer-events: none;
      }

      .cp-auth-glass-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-tabs {
        display: none !important;
      }

      .cp-auth-form-title {
        margin-bottom: 24px !important;
      }

      .cp-auth-form-title h1 {
        margin: 14px 0 9px !important;
        color: var(--forest-950) !important;
        font-family: "Fraunces", Georgia, serif !important;
        font-size: clamp(38px, 4vw, 56px) !important;
        line-height: .98 !important;
        letter-spacing: -1.8px !important;
      }

      .cp-auth-form-title p {
        margin: 0 !important;
        color: var(--muted) !important;
        font-size: 14px !important;
        line-height: 1.72 !important;
      }

      .cp-auth-glass-card .cp-field {
        padding: 13px !important;
        border-radius: 20px !important;
        border: 1px solid rgba(255,255,255,.40) !important;
        background: rgba(255,253,247,.32) !important;
        backdrop-filter: blur(18px) !important;
      }

      .cp-auth-glass-card .cp-field span {
        color: var(--forest-900) !important;
      }

      .cp-auth-glass-card .cp-input {
        background: rgba(255,253,247,.50) !important;
        border-color: rgba(35,83,71,.12) !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,.56),
          0 8px 20px rgba(20,45,39,.04) !important;
      }

      .cp-auth-glass-card .cp-input:focus {
        background: rgba(255,253,247,.78) !important;
        border-color: rgba(35,83,71,.42) !important;
        box-shadow:
          0 0 0 4px rgba(142,182,155,.18),
          0 16px 36px rgba(20,45,39,.08) !important;
      }

      .cp-auth-form-scroll {
        max-height: none !important;
        overflow: visible !important;
        padding-right: 0 !important;
      }

      .cp-auth-switch-line {
        margin: 20px 0 0 !important;
        color: var(--muted) !important;
        font-size: 13px !important;
        text-align: center !important;
      }

      .cp-auth-switch-line button {
        border: 0 !important;
        background: transparent !important;
        color: var(--forest-800) !important;
        cursor: pointer !important;
        font-weight: 950 !important;
        padding: 0 2px !important;
      }

      .cp-auth-switch-line button:hover {
        text-decoration: underline !important;
      }

      @media (max-width: 980px) {
        .cp-auth-stage {
          grid-template-columns: 1fr !important;
          min-height: auto !important;
        }

        .cp-auth-visual,
        .cp-auth-stage.is-register .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-stage.is-register .cp-auth-form-pane {
          order: initial !important;
        }

        .cp-auth-visual {
          min-height: 430px !important;
        }

        .cp-auth-form-pane {
          min-height: auto !important;
        }

        .cp-auth-glass-card {
          max-height: none !important;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-visual {
          min-height: 360px !important;
          padding: 26px !important;
        }

        .cp-auth-visual h2 {
          font-size: 42px !important;
          letter-spacing: -1.8px !important;
        }

        .cp-auth-form-pane {
          padding: 18px !important;
        }

        .cp-auth-glass-card {
          border-radius: 30px !important;
          padding: 22px !important;
        }

        .cp-auth-form-title h1 {
          font-size: 38px !important;
        }
      }



      @media (max-width: 980px) {
        .cp-hero-grid,
        .cp-detail-layout,
        .cp-class-grid,
        .cp-testimonial-grid,
        .cp-learning-grid {
          grid-template-columns: 1fr;
        }

        .cp-dashboard-visual {
          min-height: 470px;
        }

        .cp-stats-grid,
        .cp-problem-grid,
        .cp-step-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-detail-side-card {
          position: static;
        }

        .cp-nav {
          flex-wrap: wrap;
        }

        .cp-nav-links {
          order: 3;
          width: 100%;
          justify-content: center;
        }
      }

      @media (max-width: 640px) {
        .cp-container {
          width: min(100% - 28px, 1160px);
        }

        .cp-nav {
          align-items: flex-start;
        }

        .cp-nav-links {
          justify-content: flex-start;
          overflow-x: auto;
          padding-bottom: 2px;
        }

        .cp-nav-actions {
          flex-direction: column;
          align-items: stretch;
          width: 100%;
        }

        .cp-nav-primary,
        .cp-nav-secondary,
        .cp-account-trigger {
          width: 100%;
          justify-content: center;
        }

        .cp-account {
          width: 100%;
        }

        .cp-account-menu {
          left: 0;
          right: auto;
          width: 100%;
        }

        .cp-hero-copy h1 {
          font-size: clamp(42px, 14vw, 60px);
          letter-spacing: -2.4px;
        }

        .cp-hero-copy p {
          font-size: 16px;
        }

        .cp-ribbed-frame {
          min-height: 430px;
        }

        .cp-dashboard-visual {
          min-height: 430px;
        }

        .cp-dashboard-main {
          padding: 22px;
        }

        .cp-dashboard-main h3 {
          font-size: 27px;
        }

        .cp-floating-card {
          position: relative;
          left: auto;
          right: auto;
          top: auto;
          bottom: auto;
          margin-top: -22px;
          width: min(100%, 270px);
        }

        .cp-floating-card-two {
          justify-self: end;
        }

        .cp-stats-grid,
        .cp-problem-grid,
        .cp-step-grid,
        .cp-detail-stat-grid,
        .cp-detail-topic-list,
        .cp-response-grid,
        .cp-enrolled-box,
        .cp-form-grid,
        .cp-upload-grid,
        .cp-inquiry-form {
          grid-template-columns: 1fr;
        }

        .cp-section-head {
          align-items: flex-start;
          flex-direction: column;
        }

        .cp-detail-head {
          grid-template-columns: 1fr;
          padding: 23px 23px 14px;
        }

        .cp-detail-meta-box {
          align-items: flex-start;
        }

        .cp-topic-grid {
          grid-template-columns: 1fr;
        }

        .cp-detail-inner,
        .cp-detail-card.open .cp-detail-inner {
          padding-left: 23px;
          padding-right: 23px;
        }

        .cp-share-icon-btn {
          right: 14px;
          top: 14px;
          width: 38px;
          height: 38px;
        }

        .cp-detail-main-card {
          padding-top: 60px;
        }

        .cp-footer {
          flex-direction: column;
        }

        .cp-inquiry-card {
          padding: 20px;
          border-radius: 24px;
        }

        .cp-inquiry-copy {
          padding: 4px 38px 16px;
        }

        .cp-inquiry-copy h2 {
          font-size: 25px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *:before,
        *:after {
          animation-duration: .001ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-duration: .001ms !important;
        }

        .cp-click-layer {
          display: none !important;
        }
      }
              /* IMAGE GLASSMORPHISM AUTH PAGE - NO GLITCH */
      .cp-auth-page {
        position: fixed !important;
        inset: 0 !important;
        z-index: 500 !important;
        min-height: 100vh !important;
        padding: 0 !important;
        display: block !important;
        overflow: hidden !important;
        background: #10261f !important;
      }

      .cp-auth-shell-full {
        width: 100% !important;
        height: 100vh !important;
        min-height: 100vh !important;
        margin: 0 !important;
        display: block !important;
      }

      .cp-auth-photo-stage {
        --auth-bg-image: url("/bg.jpeg");
        position: relative;
        width: 100%;
        height: 100vh;
        overflow: hidden;
        isolation: isolate;
        background:
          linear-gradient(90deg, rgba(4, 14, 11, .50), rgba(13, 37, 31, .32)),
          var(--auth-bg-image),
          linear-gradient(135deg, #142d27, #235347);
        background-size: auto, cover, auto;
        background-position: center, center, center;
        background-repeat: no-repeat;
      }

      .cp-auth-photo-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          radial-gradient(circle at 18% 10%, rgba(142,182,155,.14), transparent 32%),
          radial-gradient(circle at 86% 84%, rgba(0,0,0,.32), transparent 38%),
          linear-gradient(90deg, rgba(0,0,0,.28), rgba(0,0,0,.08));
        pointer-events: none;
      }

      .cp-auth-photo-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          repeating-linear-gradient(
            90deg,
            rgba(255,255,255,.018) 0 1px,
            transparent 1px 15px
          );
        pointer-events: none;
      }

      .cp-auth-image-side {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 50%;
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: clamp(28px, 5vw, 72px);
        color: #fffdf7;
        pointer-events: none;
      }

      .cp-auth-photo-stage.is-login .cp-auth-image-side,
      .cp-auth-photo-stage.is-change-password .cp-auth-image-side {
        left: 0;
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side {
        right: 0;
        text-align: right;
        align-items: flex-end;
      }

      .cp-auth-brand-chip {
        width: fit-content;
        border-radius: 999px;
        padding: 8px 14px;
        border: 1px solid rgba(255,255,255,.18);
        background: rgba(255,255,255,.08);
        color: rgba(255,253,247,.82);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-auth-image-side h2 {
        max-width: 520px;
        margin: 18px 0 12px;
        color: #fffdf7;
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(42px, 5vw, 74px);
        line-height: .96;
        letter-spacing: -2.5px;
      }

      .cp-auth-image-side p {
        max-width: 470px;
        margin: 0;
        color: rgba(255,253,247,.70);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-auth-glass-pane {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 50%;
        z-index: 5;
        display: grid;
        place-items: center;
        padding: clamp(24px, 4vw, 70px);
        background:
          linear-gradient(
            145deg,
            rgba(14, 36, 30, .50),
            rgba(35, 83, 71, .24)
          );
        border-left: 1px solid rgba(255,255,255,.10);
        border-right: 1px solid rgba(255,255,255,.10);
        box-shadow:
          0 0 70px rgba(0,0,0,.20),
          inset 1px 0 0 rgba(255,255,255,.08),
          inset -1px 0 0 rgba(255,255,255,.06);
        transition: transform .54s cubic-bezier(.16, 1, .3, 1);
        will-change: transform;
        backface-visibility: hidden;
        transform: translate3d(0, 0, 0);
        contain: layout paint;
      }

      .cp-auth-glass-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,255,255,.10) 36%,
            rgba(142,182,155,.08) 42%,
            transparent 54%
          ),
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.16), transparent 34%),
          radial-gradient(circle at 88% 100%, rgba(0,0,0,.24), transparent 36%);
        pointer-events: none;
      }

      .cp-auth-form-box {
        position: relative;
        z-index: 2;
        width: min(430px, 100%);
        max-height: calc(100vh - 110px);
        overflow: auto;
        color: #fffdf7;
        padding: clamp(20px, 2.8vw, 30px);
        border: 0;
        background: transparent;
        box-shadow: none;
        transition:
          opacity .16s ease,
          transform .16s ease;
      }

      .cp-auth-form-box.is-changing {
        opacity: 0;
        transform: translateY(8px);
      }

      .cp-auth-form-box::-webkit-scrollbar {
        width: 5px;
      }

      .cp-auth-form-box::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,.20);
        border-radius: 999px;
      }

      .cp-auth-form-motion {
        will-change: transform, opacity;
        backface-visibility: hidden;
      }

      .cp-auth-title {
        text-align: center;
        margin-bottom: 32px;
      }

      .cp-auth-title span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,.14);
        background: rgba(255,255,255,.08);
        color: rgba(255,253,247,.72);
        padding: 7px 13px;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 14px;
      }

      .cp-auth-title h1 {
        margin: 0 0 10px;
        color: #fffdf7;
        font-family: "Plus Jakarta Sans", Inter, sans-serif;
        font-size: clamp(34px, 4vw, 48px);
        line-height: 1.05;
        letter-spacing: -1.7px;
        font-weight: 900;
      }

      .cp-auth-title p {
        margin: 0;
        color: rgba(255,253,247,.60);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-auth-clean-form {
        display: grid;
        gap: 21px;
      }

      .cp-auth-clean-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-auth-clean-field {
        display: grid;
        gap: 8px;
      }

      .cp-auth-clean-field.full {
        grid-column: 1 / -1;
      }

      .cp-auth-clean-field label,
      .cp-auth-clean-field span {
        color: rgba(255,253,247,.86);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-auth-line-input {
        width: 100%;
        border: 0;
        border-bottom: 1px solid rgba(255,255,255,.22);
        border-radius: 0;
        background: transparent;
        color: #fffdf7;
        min-height: 44px;
        padding: 8px 0 11px;
        outline: none;
        font-size: 14px;
        transition:
          border-color .2s ease,
          box-shadow .2s ease;
      }

      .cp-auth-line-input::placeholder {
        color: rgba(255,253,247,.40);
      }

      .cp-auth-line-input:focus {
        border-bottom-color: rgba(142,182,155,.96);
        box-shadow: 0 10px 22px rgba(142,182,155,.06);
      }

      .cp-auth-line-input option {
        color: #142d27;
      }

      .cp-auth-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        color: rgba(255,253,247,.60);
        font-size: 12px;
      }

      .cp-auth-check {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }

      .cp-auth-check input {
        accent-color: #8eb69b;
      }

      .cp-auth-link {
        border: 0;
        background: transparent;
        color: rgba(255,253,247,.88);
        cursor: pointer;
        padding: 0;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-auth-link:hover {
        text-decoration: underline;
      }

      .cp-auth-submit {
        width: 100%;
        min-height: 54px;
        border: 0;
        border-radius: 6px;
        background: #050908;
        color: #fffdf7;
        cursor: pointer;
        font-size: 14px;
        font-weight: 900;
        box-shadow: 0 20px 44px rgba(0,0,0,.24);
        transition:
          transform .22s cubic-bezier(.16,1,.3,1),
          background .22s ease,
          box-shadow .22s ease;
      }

      .cp-auth-submit:hover {
        transform: translateY(-2px);
        background: #0d1714;
        box-shadow: 0 26px 58px rgba(0,0,0,.30);
      }

      .cp-auth-submit:disabled {
        opacity: .48;
        cursor: not-allowed;
        pointer-events: none;
      }

      .cp-auth-bottom-text {
        margin: 0;
        text-align: center;
        color: rgba(255,253,247,.58);
        font-size: 12px;
      }

      .cp-auth-bottom-text button {
        border: 0;
        background: transparent;
        color: #fffdf7;
        cursor: pointer;
        font-size: 12px;
        font-weight: 850;
        padding: 0 3px;
      }

      .cp-auth-bottom-text button:hover {
        text-decoration: underline;
      }

      .cp-auth-form-box .cp-inline-message {
        background: rgba(255,255,255,.10) !important;
        border-color: rgba(255,255,255,.14) !important;
        color: rgba(255,253,247,.88) !important;
      }

      .cp-auth-form-box .cp-inline-message.error {
        color: #ffd7ce !important;
        background: rgba(194,65,12,.16) !important;
        border-color: rgba(255,255,255,.12) !important;
      }

      .cp-auth-form-box .cp-inline-message.success {
        color: #dff4e4 !important;
        background: rgba(142,182,155,.16) !important;
        border-color: rgba(255,255,255,.12) !important;
      }

      .cp-auth-form-box .cp-field-error {
        background: rgba(194,65,12,.20) !important;
        border-color: rgba(255,255,255,.10) !important;
        color: #ffd7ce !important;
      }

      .cp-auth-form-box .cp-password-strength {
        background: rgba(255,255,255,.10) !important;
        border-color: rgba(255,255,255,.12) !important;
        color: rgba(255,253,247,.78) !important;
      }

      .cp-auth-form-box .cp-password-strength.strong {
        color: #dff4e4 !important;
        background: rgba(142,182,155,.18) !important;
      }

      @media (max-width: 980px) {
        .cp-auth-photo-stage {
          min-height: 100vh;
          overflow-y: auto;
        }

        .cp-auth-image-side {
          display: none;
        }

        .cp-auth-glass-pane {
          position: relative;
          width: 100%;
          min-height: 100vh;
          transform: none !important;
        }

        .cp-auth-form-box {
          max-height: none;
          width: min(460px, 100%);
        }
      }

      @media (max-width: 640px) {
        .cp-auth-glass-pane {
          padding: 24px;
        }

        .cp-auth-clean-grid {
          grid-template-columns: 1fr;
        }

        .cp-auth-title h1 {
          font-size: 36px;
        }
      }
              /* SSPLIVE × MORPHQORE LANDING PAGE */
      @keyframes cpHomeLabTicker {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      .cp-home-lab-hero {
        position: relative;
        overflow: hidden;
        padding: clamp(64px, 8vw, 110px) 0 clamp(62px, 7vw, 96px);
      }

      .cp-home-lab-hero:before {
        content: "";
        position: absolute;
        width: 760px;
        height: 760px;
        right: -260px;
        top: -300px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(142,182,155,.32), transparent 64%);
        pointer-events: none;
      }

      .cp-home-lab-hero-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(340px, .95fr);
        gap: clamp(34px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-copy h1 {
        margin: 24px 0 22px;
        max-width: 920px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(50px, 6.3vw, 88px);
        line-height: .94;
        letter-spacing: -3.8px;
        font-weight: 800;
      }

      .cp-home-lab-copy h1 span {
        color: var(--forest-800);
      }

      .cp-home-lab-copy p {
        max-width: 680px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-home-lab-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
      }

      .cp-home-lab-visual {
        position: relative;
        min-height: 540px;
        display: grid;
        place-items: center;
        border-radius: 42px;
        overflow: hidden;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.38) 36%, rgba(255,253,247,.16) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.12) 0 2px, rgba(20,45,39,.16) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-home-lab-visual:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 16% 0%, rgba(142,182,155,.34), transparent 32%),
          radial-gradient(circle at 90% 90%, rgba(255,253,247,.14), transparent 30%);
        pointer-events: none;
      }

      .cp-home-lab-console {
        position: relative;
        z-index: 2;
        width: min(calc(100% - 56px), 430px);
        border-radius: 34px;
        border: 1px solid rgba(255,253,247,.44);
        background: linear-gradient(145deg, rgba(255,253,247,.96), rgba(231,241,232,.88));
        box-shadow: var(--shadow-lg);
        padding: 28px;
      }

      .cp-home-lab-console-top {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        margin-bottom: 30px;
      }

      .cp-home-lab-console-top span,
      .cp-home-lab-console-grid small,
      .cp-home-lab-float small {
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-home-lab-console-top strong {
        border-radius: 999px;
        background: var(--forest-800);
        color: var(--ivory);
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
      }

      .cp-home-lab-console h3 {
        margin: 0 0 22px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: 36px;
        line-height: 1.04;
        letter-spacing: -1px;
      }

      .cp-home-lab-progress {
        height: 11px;
        border-radius: 999px;
        background: rgba(35,83,71,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-home-lab-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-home-lab-console-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-console-grid div {
        border-radius: 18px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.72);
        padding: 14px;
      }

      .cp-home-lab-console-grid strong {
        display: block;
        margin-top: 6px;
        color: var(--forest-950);
        font-size: 15px;
      }

      .cp-home-lab-float {
        position: absolute;
        z-index: 3;
        max-width: 245px;
        border-radius: 22px;
        border: 1px solid rgba(255,253,247,.22);
        background: rgba(20,45,39,.88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-float strong {
        display: block;
        margin-top: 6px;
        color: var(--ivory);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-home-lab-float small {
        color: rgba(255,253,247,.62);
      }

      .cp-home-lab-float.one {
        left: 18px;
        top: 86px;
      }

      .cp-home-lab-float.two {
        right: 18px;
        bottom: 86px;
      }

      .cp-home-lab-strip {
        overflow: hidden;
        background: var(--forest-950);
        border-block: 1px solid rgba(255,253,247,.08);
        padding: 13px 0;
      }

      .cp-home-lab-track {
        display: flex;
        gap: 56px;
        width: max-content;
        white-space: nowrap;
        animation: cpHomeLabTicker 30s linear infinite;
      }

      .cp-home-lab-track span {
        flex: 0 0 auto;
        color: var(--sage-300);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-home-lab-stats {
        background: var(--forest-950);
        color: var(--ivory);
        padding: 44px 0;
      }

      .cp-home-lab-stats-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border: 1px solid rgba(255,253,247,.08);
        border-radius: 28px;
        overflow: hidden;
      }

      .cp-home-lab-stat {
        padding: 28px 18px;
        text-align: center;
        border-right: 1px solid rgba(255,253,247,.08);
        background: rgba(255,253,247,.02);
      }

      .cp-home-lab-stat:last-child {
        border-right: 0;
      }

      .cp-home-lab-stat strong {
        display: block;
        color: var(--sage-500);
        font-size: clamp(36px, 4vw, 58px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-home-lab-stat p {
        margin: 10px 0 0;
        color: rgba(255,253,247,.64);
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-home-lab-title {
        margin: 14px 0 30px;
        max-width: 850px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(36px, 4.6vw, 62px);
        line-height: 1.02;
        letter-spacing: -2px;
      }

      .cp-home-lab-title.light {
        color: var(--ivory);
      }

      .cp-home-lab-pillar-grid,
      .cp-home-lab-workspace-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-home-lab-pillar,
      .cp-home-lab-workspace-card {
        position: relative;
        overflow: hidden;
        min-height: 260px;
        border-radius: 30px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.78);
        box-shadow: var(--shadow-sm);
        padding: 26px;
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-pillar:before,
      .cp-home-lab-workspace-card:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 0 0, rgba(142,182,155,.20), transparent 32%),
          linear-gradient(180deg, rgba(255,253,247,.84), rgba(231,241,232,.30));
      }

      .cp-home-lab-pillar > *,
      .cp-home-lab-workspace-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-home-lab-pillar span,
      .cp-home-lab-workspace-card div span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        padding: 7px 11px;
        color: var(--forest-800);
        background: rgba(142,182,155,.16);
        border: 1px solid rgba(142,182,155,.28);
        font-size: 10px;
        font-weight: 950;
        letter-spacing: .8px;
        text-transform: uppercase;
        margin-bottom: 22px;
      }

      .cp-home-lab-pillar h3,
      .cp-home-lab-workspace-card h3 {
        margin: 0 0 10px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: 25px;
        line-height: 1.08;
        letter-spacing: -.6px;
      }

      .cp-home-lab-pillar p,
      .cp-home-lab-workspace-card p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-home-lab-workflow-section {
        background: var(--forest-950);
        color: var(--ivory);
      }

      .cp-home-lab-workflow-section .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.06);
        border-color: rgba(255,253,247,.12);
      }

      .cp-home-lab-workflow {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 14px;
      }

      .cp-home-lab-step {
        position: relative;
        min-height: 240px;
        border-radius: 26px;
        border: 1px solid rgba(255,253,247,.10);
        background: rgba(255,253,247,.055);
        padding: 22px;
        overflow: hidden;
      }

      .cp-home-lab-step:before {
        content: "";
        position: absolute;
        left: 22px;
        top: 0;
        width: 1px;
        height: 100%;
        background: linear-gradient(180deg, var(--sage-500), transparent);
        opacity: .65;
      }

      .cp-home-lab-step span {
        position: relative;
        z-index: 1;
        display: inline-flex;
        width: 46px;
        height: 46px;
        border-radius: 16px;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--forest-950);
        font-size: 12px;
        font-weight: 950;
        margin-bottom: 24px;
      }

      .cp-home-lab-step h3 {
        position: relative;
        z-index: 1;
        margin: 0 0 9px;
        color: var(--ivory);
        font-size: 17px;
      }

      .cp-home-lab-step p {
        position: relative;
        z-index: 1;
        margin: 0;
        color: rgba(255,253,247,.62);
        font-size: 12.5px;
        line-height: 1.7;
      }

      .cp-home-lab-workspace-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      .cp-home-lab-workspace-card {
        min-height: 280px;
      }

      .cp-home-lab-workspace-card div {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: flex-start;
        margin-bottom: 22px;
      }

      .cp-home-lab-workspace-card div span {
        margin-bottom: 0;
      }

      .cp-home-lab-workspace-card em {
        flex: 0 0 auto;
        border-radius: 999px;
        background: rgba(35,83,71,.08);
        color: var(--forest-800);
        padding: 6px 9px;
        font-size: 9px;
        font-style: normal;
        font-weight: 950;
      }

      .cp-home-lab-audience-section {
        background:
          radial-gradient(circle at 8% 0%, rgba(142,182,155,.18), transparent 32%),
          linear-gradient(180deg, rgba(231,241,232,.24), rgba(255,255,255,.70));
      }

      .cp-home-lab-audience-grid {
        display: grid;
        grid-template-columns: minmax(0, .9fr) minmax(320px, 1fr);
        gap: clamp(24px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-audience-grid p {
        max-width: 620px;
        margin: -14px 0 0;
        color: var(--muted);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-home-lab-audience-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-audience-item {
        display: grid;
        grid-template-columns: 46px 1fr;
        gap: 12px;
        align-items: center;
        border-radius: 20px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.78);
        box-shadow: var(--shadow-sm);
        padding: 14px;
      }

      .cp-home-lab-audience-item span {
        width: 40px;
        height: 40px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-home-lab-audience-item strong {
        color: var(--forest-950);
        font-size: 14px;
      }

      .cp-home-lab-outcome {
        position: relative;
        overflow: hidden;
        padding: clamp(68px, 8vw, 100px) 0;
        color: var(--ivory);
        background:
          radial-gradient(circle at 16% 0%, rgba(142,182,155,.22), transparent 34%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-home-lab-outcome:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.24) 36%, rgba(255,253,247,.12) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.08) 0 2px, rgba(20,45,39,.18) 2px 3px, transparent 3px 15px);
        pointer-events: none;
      }

      .cp-home-lab-outcome-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: minmax(0, .9fr) minmax(320px, 1fr);
        gap: clamp(24px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-outcome .cp-section-label {
        color: var(--sage-300);
        background: rgba(255,253,247,.08);
        border-color: rgba(255,253,247,.16);
      }

      .cp-home-lab-outcome-copy h2 {
        margin: 16px 0 12px;
        color: var(--ivory);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(36px, 4.6vw, 68px);
        line-height: .98;
        letter-spacing: -2px;
      }

      .cp-home-lab-outcome-copy p {
        max-width: 560px;
        margin: 0;
        color: rgba(255,253,247,.68);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-home-lab-outcome-list {
        display: grid;
        gap: 10px;
      }

      .cp-home-lab-outcome-item {
        display: grid;
        grid-template-columns: 50px 1fr;
        gap: 12px;
        align-items: center;
        border-radius: 18px;
        border: 1px solid rgba(255,253,247,.12);
        background: rgba(255,253,247,.08);
        padding: 13px;
      }

      .cp-home-lab-outcome-item span {
        width: 42px;
        height: 42px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--forest-950);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-home-lab-outcome-item strong {
        color: rgba(255,253,247,.88);
        font-size: 14px;
      }

      @media (max-width: 1100px) {
        .cp-home-lab-workflow {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .cp-home-lab-workspace-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 900px) {
        .cp-home-lab-hero-grid,
        .cp-home-lab-audience-grid,
        .cp-home-lab-outcome-grid {
          grid-template-columns: 1fr;
        }

        .cp-home-lab-visual {
          min-height: 470px;
        }

        .cp-home-lab-pillar-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 640px) {
        .cp-home-lab-copy h1 {
          font-size: 42px;
          letter-spacing: -2px;
        }

        .cp-home-lab-copy p {
          font-size: 16px;
        }

        .cp-home-lab-visual {
          min-height: 430px;
          border-radius: 30px;
        }

        .cp-home-lab-console {
          width: min(calc(100% - 32px), 430px);
          padding: 22px;
        }

        .cp-home-lab-console h3 {
          font-size: 28px;
        }

        .cp-home-lab-float {
          position: relative;
          left: auto !important;
          right: auto !important;
          top: auto !important;
          bottom: auto !important;
          width: min(100% - 32px, 260px);
          margin-top: -20px;
        }

        .cp-home-lab-float.two {
          justify-self: end;
        }

        .cp-home-lab-stats-grid,
        .cp-home-lab-workflow,
        .cp-home-lab-workspace-grid,
        .cp-home-lab-audience-list {
          grid-template-columns: 1fr;
        }

        .cp-home-lab-stat {
          border-right: 0;
          border-bottom: 1px solid rgba(255,253,247,.08);
        }

        .cp-home-lab-stat:last-child {
          border-bottom: 0;
        }

        .cp-home-lab-step,
        .cp-home-lab-workspace-card {
          min-height: auto;
        }
      }
              /* LANDING PAGE V2 - FIXED FULL-WIDTH HERO */
      .cp-home-lab-hero-v2 {
        padding-top: clamp(74px, 9vw, 128px);
        padding-bottom: clamp(54px, 7vw, 88px);
        background:
          radial-gradient(circle at 6% 4%, rgba(142,182,155,.18), transparent 30%),
          radial-gradient(circle at 92% 10%, rgba(35,83,71,.09), transparent 32%);
      }

      .cp-home-lab-hero-v2 .cp-container,
      .cp-home-lab-stats-v2 .cp-container,
      .cp-home-lab-intro-v2 .cp-container,
      .cp-home-lab-workflow-section-v2 .cp-container,
      .cp-home-lab-workspace-section-v2 .cp-container,
      .cp-home-lab-audience-section-v2 .cp-container,
      .cp-home-lab-live-section-v2 .cp-container,
      .cp-home-lab-outcome-v2 .cp-container {
        max-width: 1380px !important;
        width: min(1380px, calc(100vw - 56px)) !important;
      }

      .cp-home-lab-hero-v2:after {
        content: "";
        position: absolute;
        left: 50%;
        top: 8%;
        width: 1px;
        height: 82%;
        background: linear-gradient(180deg, transparent, rgba(35,83,71,.16), transparent);
        pointer-events: none;
      }

      .cp-home-lab-hero-grid {
        display: grid !important;
        grid-template-columns: minmax(0, 1.12fr) minmax(480px, .88fr) !important;
        gap: clamp(34px, 4vw, 68px) !important;
        align-items: center !important;
      }

      .cp-home-lab-copy {
        min-width: 0;
        padding-right: clamp(0px, 1vw, 12px);
      }

      .cp-home-lab-copy h1 {
        max-width: 100% !important;
        width: 100%;
        margin: 24px 0 22px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(56px, 5.5vw, 102px) !important;
        line-height: .92 !important;
        letter-spacing: -3.6px !important;
      }

      .cp-home-lab-title-line {
        display: block;
        white-space: normal !important;
      }

      .cp-home-lab-deliver-line {
        display: block !important;
      }

      .cp-home-lab-typed-word {
        display: inline-block;
        min-width: 300px;
        width: 340px;
        vertical-align: baseline;
        color: var(--forest-800);
        white-space: nowrap;
      }

      .cp-home-lab-copy p {
        max-width: 720px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-home-lab-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
      }

      .cp-home-lab-proof-cloud {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 28px;
        max-width: 780px;
      }

      .cp-home-lab-proof-cloud span {
        border-radius: 999px;
        border: 1px solid rgba(35,83,71,.12);
        background: rgba(255,253,247,.78);
        color: var(--forest-800);
        padding: 9px 13px;
        font-size: 12px;
        font-weight: 850;
        box-shadow: 0 12px 28px rgba(20,45,39,.055);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-strip {
        display: none !important;
      }

      .cp-home-lab-visual-v2 {
        position: relative;
        justify-self: end;
        width: 100%;
        max-width: 620px;
        min-height: 600px;
        border-radius: 52px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background:
          radial-gradient(circle at 50% 50%, rgba(142,182,155,.24), transparent 28%),
          linear-gradient(128deg, transparent 0 30%, rgba(142,182,155,.38) 36%, rgba(255,253,247,.16) 41%, transparent 52%),
          repeating-linear-gradient(90deg, rgba(255,253,247,.10) 0 2px, rgba(20,45,39,.15) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-home-lab-orbit-ring {
        position: absolute;
        z-index: 1;
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.18);
        pointer-events: none;
      }

      .cp-home-lab-orbit-ring.one {
        width: 430px;
        height: 430px;
        border-style: dashed;
      }

      .cp-home-lab-orbit-ring.two {
        width: 310px;
        height: 310px;
        border-color: rgba(142,182,155,.35);
      }

      .cp-home-lab-orbit-nodes {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }

      .cp-home-lab-orbit-nodes span {
        position: absolute;
        display: inline-flex;
        border-radius: 999px;
        border: 1px solid rgba(255,253,247,.18);
        background: rgba(20,45,39,.74);
        color: var(--ivory);
        padding: 8px 11px;
        font-size: 11px;
        font-weight: 900;
        box-shadow: 0 16px 34px rgba(0,0,0,.18);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-orbit-nodes .node-1 { left: 50%; top: 46px; transform: translateX(-50%); }
      .cp-home-lab-orbit-nodes .node-2 { right: 48px; top: 145px; }
      .cp-home-lab-orbit-nodes .node-3 { right: 72px; bottom: 128px; }
      .cp-home-lab-orbit-nodes .node-4 { left: 50%; bottom: 46px; transform: translateX(-50%); }
      .cp-home-lab-orbit-nodes .node-5 { left: 58px; bottom: 138px; }
      .cp-home-lab-orbit-nodes .node-6 { left: 54px; top: 145px; }

      .cp-home-lab-console-v2 {
        position: relative;
        z-index: 3;
        width: min(calc(100% - 70px), 470px);
        border-radius: 34px;
        border: 1px solid rgba(255,253,247,.44);
        background: linear-gradient(145deg, rgba(255,253,247,.96), rgba(231,241,232,.88));
        box-shadow: var(--shadow-lg);
        padding: 30px;
        transform: translateZ(0);
      }

      .cp-home-lab-console-top {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        margin-bottom: 30px;
      }

      .cp-home-lab-console-top span,
      .cp-home-lab-console-grid small,
      .cp-home-lab-float small {
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-home-lab-console-top strong {
        border-radius: 999px;
        background: var(--forest-800);
        color: var(--ivory);
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
      }

      .cp-home-lab-console h3 {
        margin: 0 0 22px;
        color: var(--forest-950);
        font-family: "Fraunces", Georgia, serif;
        font-size: 36px;
        line-height: 1.04;
        letter-spacing: -1px;
      }

      .cp-home-lab-progress {
        height: 11px;
        border-radius: 999px;
        background: rgba(35,83,71,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-home-lab-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-home-lab-console-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-console-grid div {
        border-radius: 18px;
        border: 1px solid var(--line);
        background: rgba(255,253,247,.72);
        padding: 14px;
      }

      .cp-home-lab-console-grid strong {
        display: block;
        margin-top: 6px;
        color: var(--forest-950);
        font-size: 15px;
      }

      .cp-home-lab-float {
        position: absolute;
        z-index: 3;
        max-width: 255px;
        border-radius: 22px;
        border: 1px solid rgba(255,253,247,.22);
        background: rgba(20,45,39,.88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-float strong {
        display: block;
        margin-top: 6px;
        color: var(--ivory);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-home-lab-float small {
        color: rgba(255,253,247,.62);
      }

      .cp-home-lab-float.one {
        left: 18px;
        top: 78px;
      }

      .cp-home-lab-float.two {
        right: 18px;
        bottom: 74px;
      }

      .cp-home-lab-stats-v2 {
        background: transparent !important;
        color: var(--ink) !important;
        padding: 20px 0 56px !important;
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stats-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border: 0 !important;
        gap: 16px;
        overflow: visible;
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat {
        border: 1px solid var(--line) !important;
        border-radius: 28px;
        background: rgba(255,253,247,.78);
        color: var(--forest-950);
        box-shadow: var(--shadow-sm);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat strong {
        color: var(--forest-800);
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat p {
        color: var(--muted);
      }

      .cp-home-lab-intro-v2 {
        padding-top: clamp(54px, 7vw, 86px);
        background:
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.16), transparent 32%);
      }

      .cp-home-lab-pillar-grid-v2 {
        align-items: stretch;
      }

      .cp-home-lab-pillar-v2 {
        min-height: 340px;
        border-radius: 36px;
        padding: 30px;
        background: rgba(255,253,247,.72);
      }

      .cp-home-lab-pillar-v2:after {
        content: "";
        position: absolute;
        inset: auto 24px 24px auto;
        width: 72px;
        height: 72px;
        border-radius: 24px;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(142,182,155,.34) 40%, transparent 54%),
          rgba(35,83,71,.08);
        border: 1px solid rgba(35,83,71,.10);
        pointer-events: none;
      }

      .cp-pillar-number {
        position: absolute !important;
        right: 24px;
        top: 20px;
        color: rgba(35,83,71,.08);
        font-family: "Fraunces", Georgia, serif;
        font-size: 74px;
        line-height: 1;
        font-weight: 800;
      }

      .cp-home-lab-workflow-section-v2 {
        background:
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.18), transparent 30%),
          linear-gradient(135deg, var(--forest-950), var(--forest-900)) !important;
      }

      .cp-home-lab-workflow-v2 {
        align-items: stretch;
      }

      .cp-home-lab-step-v2 {
        border-radius: 30px;
        background: rgba(255,253,247,.065);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-step-v2:after {
        content: "";
        position: absolute;
        width: 110px;
        height: 110px;
        border-radius: 999px;
        right: -44px;
        bottom: -44px;
        background: radial-gradient(circle, rgba(142,182,155,.24), transparent 68%);
        pointer-events: none;
      }

      .cp-home-lab-workspace-section-v2 {
        background:
          radial-gradient(circle at 88% 0%, rgba(142,182,155,.15), transparent 30%),
          linear-gradient(180deg, rgba(255,255,255,.72), rgba(231,241,232,.24));
      }

      .cp-home-lab-workspace-grid-v2 {
        gap: 18px;
      }

      .cp-home-lab-workspace-card-v2 {
        border-radius: 34px;
        min-height: 320px;
        padding: 28px;
      }

      .cp-home-lab-workspace-card-v2.accent-dark {
        background: var(--forest-900);
        color: var(--ivory);
      }

      .cp-home-lab-workspace-card-v2.accent-dark:before {
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(142,182,155,.24) 42%, transparent 56%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-home-lab-workspace-card-v2.accent-dark h3 {
        color: var(--ivory);
      }

      .cp-home-lab-workspace-card-v2.accent-dark p {
        color: rgba(255,253,247,.70);
      }

      .cp-home-lab-workspace-card-v2.accent-dark div span {
        color: var(--ivory);
        background: rgba(255,253,247,.12);
        border-color: rgba(255,253,247,.16);
      }

      .cp-home-lab-workspace-card-v2.accent-dark em {
        color: var(--forest-950);
        background: var(--sage-500);
      }

      .cp-home-lab-workspace-card-v2.accent-forest {
        background:
          linear-gradient(145deg, rgba(35,83,71,.12), rgba(255,253,247,.72));
      }

      .cp-home-lab-workspace-card-v2.accent-sage {
        background:
          linear-gradient(145deg, rgba(142,182,155,.24), rgba(255,253,247,.78));
      }

      .cp-home-lab-workspace-card-v2.accent-mint {
        background:
          linear-gradient(145deg, rgba(231,241,232,.76), rgba(255,253,247,.88));
      }

      .cp-home-lab-audience-section-v2 {
        background:
          radial-gradient(circle at 8% 8%, rgba(142,182,155,.15), transparent 30%),
          linear-gradient(180deg, rgba(247,250,245,.92), rgba(255,255,255,.72));
      }

      .cp-home-lab-audience-list-v2 .cp-home-lab-audience-item {
        backdrop-filter: blur(18px);
        transition:
          transform .22s var(--ease),
          box-shadow .22s var(--ease),
          border-color .22s var(--ease);
      }

      .cp-home-lab-audience-list-v2 .cp-home-lab-audience-item:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-home-lab-live-section-v2 {
        background:
          radial-gradient(circle at 92% 0%, rgba(142,182,155,.14), transparent 30%),
          linear-gradient(180deg, rgba(231,241,232,.22), rgba(255,255,255,.72));
      }

      .cp-home-lab-outcome-v2 {
        margin-top: 0;
      }

      @media (max-width: 1240px) {
        .cp-home-lab-hero-grid {
          grid-template-columns: minmax(0, 1fr) minmax(420px, .86fr) !important;
        }

        .cp-home-lab-copy h1 {
          font-size: clamp(50px, 5vw, 86px) !important;
        }
      }

      @media (max-width: 1100px) {
        .cp-home-lab-hero-grid {
          grid-template-columns: 1fr !important;
        }

        .cp-home-lab-title-line {
          white-space: normal !important;
        }

        .cp-home-lab-deliver-line {
          display: block !important;
        }

        .cp-home-lab-typed-word {
          width: clamp(250px, 48vw, 420px);
          min-width: clamp(250px, 48vw, 420px);
        }

        .cp-home-lab-visual-v2 {
          justify-self: center;
          max-width: 720px;
        }
      }

      @media (max-width: 900px) {
        .cp-home-lab-hero-v2:after {
          display: none;
        }

        .cp-home-lab-orbit-ring,
        .cp-home-lab-orbit-nodes {
          display: none;
        }

        .cp-home-lab-pillar-v2,
        .cp-home-lab-workspace-card-v2 {
          min-height: auto;
        }

        .cp-home-lab-hero-v2 .cp-container,
        .cp-home-lab-stats-v2 .cp-container,
        .cp-home-lab-intro-v2 .cp-container,
        .cp-home-lab-workflow-section-v2 .cp-container,
        .cp-home-lab-workspace-section-v2 .cp-container,
        .cp-home-lab-audience-section-v2 .cp-container,
        .cp-home-lab-live-section-v2 .cp-container,
        .cp-home-lab-outcome-v2 .cp-container {
          width: min(100vw - 32px, 1380px) !important;
        }
      }

      @media (max-width: 640px) {
        .cp-home-lab-copy h1 {
          font-size: 44px !important;
          letter-spacing: -2px !important;
        }

        .cp-home-lab-title-line {
          white-space: normal !important;
        }

        .cp-home-lab-deliver-line {
          display: block !important;
        }

        .cp-home-lab-typed-word {
          display: block;
          width: 100%;
          min-width: 0;
          margin-top: 4px;
        }

        .cp-home-lab-proof-cloud span {
          font-size: 11px;
          padding: 8px 11px;
        }

        .cp-home-lab-visual-v2 {
          min-height: 430px;
          max-width: 100%;
          border-radius: 32px;
        }

        .cp-home-lab-console-v2 {
          width: min(calc(100% - 24px), 420px);
          padding: 22px;
        }

        .cp-home-lab-float {
          transform: scale(.92);
        }

        .cp-home-lab-float.one {
          left: 4px;
          top: 20px;
        }

        .cp-home-lab-float.two {
          right: 4px;
          bottom: 18px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .cp-home-lab-proof-cloud span,
        .cp-home-lab-console-v2,
        .cp-home-lab-float,
        .cp-home-lab-pillar-v2,
        .cp-home-lab-step-v2,
        .cp-home-lab-workspace-card-v2 {
          animation: none !important;
          transform: none !important;
        }
      }

            /* AUTH PAGE - FINAL PREMIUM GLASS + SMOOTH SLIDE */
      .cp-auth-page {
        position: fixed !important;
        inset: 0 !important;
        z-index: 500 !important;
        width: 100vw !important;
        min-height: 100vh !important;
        padding: 0 !important;
        margin: 0 !important;
        display: block !important;
        overflow: hidden !important;
        background: #10261f !important;
      }

      .cp-auth-shell-full {
        width: 100vw !important;
        height: 100vh !important;
        min-height: 100vh !important;
        margin: 0 !important;
        padding: 0 !important;
        display: block !important;
        overflow: hidden !important;
      }

      .cp-auth-photo-stage {
        --auth-bg-image: url("/bg3.jpeg");
        position: relative !important;
        width: 100% !important;
        height: 100vh !important;
        min-height: 100vh !important;
        overflow: hidden !important;
        isolation: isolate !important;
        background:
          linear-gradient(90deg, rgba(4, 14, 11, .52), rgba(13, 37, 31, .30)),
          var(--auth-bg-image),
          linear-gradient(135deg, #142d27, #235347) !important;
        background-size: auto, cover, auto !important;
        background-position: center, center, center !important;
        background-repeat: no-repeat !important;
      }

      .cp-auth-photo-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          radial-gradient(circle at 18% 10%, rgba(142,182,155,.16), transparent 32%),
          radial-gradient(circle at 86% 84%, rgba(0,0,0,.34), transparent 38%),
          linear-gradient(90deg, rgba(0,0,0,.30), rgba(0,0,0,.08));
        pointer-events: none;
      }

      .cp-auth-photo-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          repeating-linear-gradient(
            90deg,
            rgba(255,255,255,.018) 0 1px,
            transparent 1px 15px
          );
        pointer-events: none;
      }

      .cp-auth-top-logo {
        position: absolute;
        top: clamp(18px, 3vw, 34px);
        left: clamp(18px, 4vw, 54px);
        z-index: 30;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        border: 1px solid rgba(255,255,255,.16);
        border-radius: 999px;
        background: rgba(7, 18, 15, .44);
        color: #fffdf7;
        padding: 9px 15px 9px 9px;
        cursor: pointer;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        box-shadow: 0 18px 44px rgba(0,0,0,.18);
        transition:
          transform .24s cubic-bezier(.16,1,.3,1),
          background .24s ease,
          border-color .24s ease;
      }

      .cp-auth-top-logo:hover {
        transform: translateY(-2px);
        background: rgba(7, 18, 15, .64);
        border-color: rgba(255,255,255,.28);
      }

      .cp-auth-logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #8EB69B, #E7F1E8);
        color: #10261f;
        font-family: "Fraunces", Georgia, serif;
        font-size: 22px;
        font-weight: 900;
        line-height: 1;
      }

      .cp-auth-logo-text {
        display: grid;
        gap: 1px;
        text-align: left;
      }

      .cp-auth-logo-text strong {
        color: #fffdf7;
        font-size: 14px;
        font-weight: 950;
        letter-spacing: -.2px;
      }

      .cp-auth-logo-text small {
        color: rgba(255,253,247,.58);
        font-size: 9px;
        font-weight: 850;
        text-transform: uppercase;
        letter-spacing: .8px;
      }

      .cp-auth-photo-stage.is-register .cp-auth-top-logo {
        left: auto;
        right: clamp(18px, 4vw, 54px);
      }

      .cp-auth-image-side {
        position: absolute !important;
        top: 0 !important;
        bottom: 0 !important;
        width: 50% !important;
        z-index: 4 !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-end !important;
        padding: clamp(118px, 9vw, 150px) clamp(28px, 5vw, 76px) clamp(42px, 6vw, 86px) !important;
        color: #fffdf7 !important;
        pointer-events: none !important;
      }

      .cp-auth-photo-stage.is-login .cp-auth-image-side,
      .cp-auth-photo-stage.is-change-password .cp-auth-image-side {
        left: 0 !important;
        right: auto !important;
        text-align: left !important;
        align-items: flex-start !important;
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side {
        right: 0 !important;
        left: auto !important;
        text-align: right !important;
        align-items: flex-end !important;
      }

      .cp-auth-brand-chip {
        width: fit-content;
        border-radius: 999px;
        padding: 9px 15px !important;
        border: 1px solid rgba(255,255,255,.18);
        background: rgba(255,255,255,.10) !important;
        color: rgba(255,253,247,.84);
        font-size: 12px !important;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1.2px;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }

      .cp-auth-image-side h2 {
        max-width: 760px !important;
        margin: 22px 0 10px !important;
        color: #fffdf7 !important;
        font-family: "Fraunces", Georgia, serif !important;
        font-size: clamp(56px, 6.6vw, 108px) !important;
        line-height: .88 !important;
        letter-spacing: -4.6px !important;
        text-shadow: 0 28px 74px rgba(0,0,0,.32);
      }

      .cp-auth-kicker {
        display: block;
        max-width: 760px;
        color: #8EB69B;
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(34px, 4vw, 64px);
        line-height: .96;
        letter-spacing: -2.2px;
        margin: 0 0 18px;
        text-shadow: 0 20px 58px rgba(0,0,0,.28);
      }

      .cp-auth-image-side p {
        max-width: 620px !important;
        margin: 0 !important;
        color: rgba(255,253,247,.76) !important;
        font-size: clamp(16px, 1.35vw, 21px) !important;
        line-height: 1.75 !important;
        text-shadow: 0 16px 44px rgba(0,0,0,.22);
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side h2,
      .cp-auth-photo-stage.is-register .cp-auth-kicker,
      .cp-auth-photo-stage.is-register .cp-auth-image-side p {
        margin-left: auto !important;
      }

      .cp-auth-floating-words {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
      }

      .cp-auth-floating-words span {
        position: absolute;
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,.16);
        background: rgba(7, 18, 15, .38);
        color: rgba(255,253,247,.74);
        padding: 8px 12px;
        font-size: 11px;
        font-weight: 900;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 16px 38px rgba(0,0,0,.16);
      }

      .cp-auth-floating-words .word-1 { left: 12%; top: 22%; }
      .cp-auth-floating-words .word-2 { left: 62%; top: 18%; }
      .cp-auth-floating-words .word-3 { left: 8%; bottom: 34%; }
      .cp-auth-floating-words .word-4 { left: 58%; bottom: 28%; }
      .cp-auth-floating-words .word-5 { left: 30%; top: 42%; }
      .cp-auth-floating-words .word-6 { left: 72%; bottom: 48%; }

      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-1 { left: auto; right: 12%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-2 { left: auto; right: 62%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-3 { left: auto; right: 8%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-4 { left: auto; right: 58%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-5 { left: auto; right: 30%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-6 { left: auto; right: 72%; }

      .cp-auth-glass-pane {
        position: absolute !important;
        top: 0 !important;
        bottom: 0 !important;
        left: 0 !important;
        width: 50% !important;
        z-index: 10 !important;
        display: grid !important;
        place-items: center !important;
        padding: clamp(24px, 4vw, 70px) !important;
        background:
          linear-gradient(
            145deg,
            rgba(14, 36, 30, .54),
            rgba(35, 83, 71, .27)
          ) !important;
        border-left: 1px solid rgba(255,255,255,.10) !important;
        border-right: 1px solid rgba(255,255,255,.10) !important;
        box-shadow:
          0 0 76px rgba(0,0,0,.22),
          inset 1px 0 0 rgba(255,255,255,.08),
          inset -1px 0 0 rgba(255,255,255,.06) !important;
        transition: transform .54s cubic-bezier(.16, 1, .3, 1) !important;
        will-change: transform !important;
        backface-visibility: hidden !important;
        contain: layout paint !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }

      .cp-auth-glass-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,255,255,.10) 36%,
            rgba(142,182,155,.08) 42%,
            transparent 54%
          ),
          radial-gradient(circle at 12% 0%, rgba(142,182,155,.17), transparent 34%),
          radial-gradient(circle at 88% 100%, rgba(0,0,0,.24), transparent 36%);
        pointer-events: none;
      }

      .cp-auth-form-box {
        position: relative !important;
        z-index: 2 !important;
        width: min(440px, 100%) !important;
        max-height: calc(100vh - 112px) !important;
        overflow: auto !important;
        color: #fffdf7 !important;
        padding: clamp(20px, 2.8vw, 30px) !important;
        border: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        transition:
          opacity .16s ease,
          transform .16s ease !important;
      }

      .cp-auth-form-box.is-changing {
        opacity: 0 !important;
        transform: translateY(8px) !important;
      }

      .cp-auth-form-box::-webkit-scrollbar {
        width: 5px;
      }

      .cp-auth-form-box::-webkit-scrollbar-track {
        background: transparent;
      }

      .cp-auth-form-box::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,.20);
        border-radius: 999px;
      }

      .cp-auth-form-motion {
        will-change: transform, opacity;
        backface-visibility: hidden;
      }

      .cp-auth-title {
        text-align: center !important;
        margin-bottom: 32px !important;
      }

      .cp-auth-title span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,.14);
        background: rgba(255,255,255,.08);
        color: rgba(255,253,247,.72);
        padding: 7px 13px;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 14px;
      }

      .cp-auth-title h1 {
        margin: 0 0 10px !important;
        color: #fffdf7 !important;
        font-family: "Plus Jakarta Sans", Inter, sans-serif !important;
        font-size: clamp(34px, 4vw, 50px) !important;
        line-height: 1.04 !important;
        letter-spacing: -1.8px !important;
        font-weight: 950 !important;
      }

      .cp-auth-title p {
        margin: 0 !important;
        color: rgba(255,253,247,.60) !important;
        font-size: 13px !important;
        line-height: 1.7 !important;
      }

      .cp-auth-clean-form {
        display: grid !important;
        gap: 21px !important;
      }

      .cp-auth-clean-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 18px !important;
      }

      .cp-auth-clean-field {
        display: grid !important;
        gap: 8px !important;
      }

      .cp-auth-clean-field.full {
        grid-column: 1 / -1 !important;
      }

      .cp-auth-clean-field label,
      .cp-auth-clean-field span {
        color: rgba(255,253,247,.86) !important;
        font-size: 13px !important;
        font-weight: 850 !important;
      }

      .cp-auth-line-input {
        width: 100% !important;
        border: 0 !important;
        border-bottom: 1px solid rgba(255,255,255,.22) !important;
        border-radius: 0 !important;
        background: transparent !important;
        color: #fffdf7 !important;
        min-height: 44px !important;
        padding: 8px 0 11px !important;
        outline: none !important;
        font-size: 14px !important;
        font-family: "Plus Jakarta Sans", Inter, sans-serif !important;
        transition:
          border-color .2s ease,
          box-shadow .2s ease !important;
      }

      .cp-auth-line-input::placeholder {
        color: rgba(255,253,247,.40) !important;
      }

      .cp-auth-line-input:focus {
        border-bottom-color: rgba(142,182,155,.96) !important;
        box-shadow: 0 10px 22px rgba(142,182,155,.06) !important;
      }

      .cp-auth-line-input option {
        color: #142d27 !important;
        background: #fffdf7 !important;
      }

      .cp-auth-row {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 16px !important;
        flex-wrap: wrap !important;
        color: rgba(255,253,247,.60) !important;
        font-size: 12px !important;
      }

      .cp-auth-check {
        display: inline-flex !important;
        align-items: center !important;
        gap: 8px !important;
        cursor: pointer !important;
      }

      .cp-auth-check input {
        accent-color: #8eb69b !important;
      }

      .cp-auth-link {
        border: 0 !important;
        background: transparent !important;
        color: rgba(255,253,247,.88) !important;
        cursor: pointer !important;
        padding: 0 !important;
        font-size: 12px !important;
        font-weight: 850 !important;
      }

      .cp-auth-link:hover {
        text-decoration: underline !important;
      }

      .cp-auth-submit {
        width: 100% !important;
        min-height: 54px !important;
        border: 0 !important;
        border-radius: 7px !important;
        background: #050908 !important;
        color: #fffdf7 !important;
        cursor: pointer !important;
        font-size: 14px !important;
        font-weight: 950 !important;
        box-shadow: 0 20px 44px rgba(0,0,0,.24) !important;
        transition:
          transform .22s cubic-bezier(.16,1,.3,1),
          background .22s ease,
          box-shadow .22s ease !important;
      }

      .cp-auth-submit:hover {
        transform: translateY(-2px) !important;
        background: #0d1714 !important;
        box-shadow: 0 26px 58px rgba(0,0,0,.30) !important;
      }

      .cp-auth-submit:disabled {
        opacity: .48 !important;
        cursor: not-allowed !important;
        pointer-events: none !important;
      }

      .cp-auth-bottom-text {
        margin: 0 !important;
        text-align: center !important;
        color: rgba(255,253,247,.58) !important;
        font-size: 12px !important;
      }

      .cp-auth-bottom-text button {
        border: 0 !important;
        background: transparent !important;
        color: #fffdf7 !important;
        cursor: pointer !important;
        font-size: 12px !important;
        font-weight: 850 !important;
        padding: 0 3px !important;
      }

      .cp-auth-bottom-text button:hover {
        text-decoration: underline !important;
      }

      .cp-auth-form-box .cp-inline-message {
        background: rgba(255,255,255,.10) !important;
        border-color: rgba(255,255,255,.14) !important;
        color: rgba(255,253,247,.88) !important;
      }

      .cp-auth-form-box .cp-inline-message.error {
        color: #ffd7ce !important;
        background: rgba(194,65,12,.16) !important;
        border-color: rgba(255,255,255,.12) !important;
      }

      .cp-auth-form-box .cp-inline-message.success {
        color: #dff4e4 !important;
        background: rgba(142,182,155,.16) !important;
        border-color: rgba(255,255,255,.12) !important;
      }

      .cp-auth-form-box .cp-field-error {
        background: rgba(194,65,12,.20) !important;
        border-color: rgba(255,255,255,.10) !important;
        color: #ffd7ce !important;
      }

      .cp-auth-form-box .cp-password-strength {
        display: inline-flex !important;
        width: fit-content !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255,255,255,.12) !important;
        background: rgba(255,255,255,.10) !important;
        color: rgba(255,253,247,.78) !important;
        padding: 5px 8px !important;
        font-size: 10px !important;
        font-weight: 850 !important;
      }

      .cp-auth-form-box .cp-password-strength.strong {
        color: #dff4e4 !important;
        background: rgba(142,182,155,.18) !important;
      }

      @media (max-width: 1180px) {
        .cp-auth-image-side h2 {
          font-size: clamp(48px, 6vw, 82px) !important;
        }

        .cp-auth-kicker {
          font-size: clamp(30px, 3.6vw, 52px) !important;
        }

        .cp-auth-image-side p {
          font-size: 16px !important;
        }

        .cp-auth-form-box {
          width: min(410px, 100%) !important;
        }
      }

      @media (max-width: 980px) {
        .cp-auth-photo-stage {
          min-height: 100vh !important;
          overflow-y: auto !important;
        }

        .cp-auth-top-logo {
          left: 24px !important;
          right: auto !important;
          top: 22px !important;
        }

        .cp-auth-image-side {
          display: none !important;
        }

        .cp-auth-glass-pane {
          position: relative !important;
          width: 100% !important;
          min-height: 100vh !important;
          transform: none !important;
          padding: 104px 24px 32px !important;
        }

        .cp-auth-form-box {
          max-height: none !important;
          width: min(460px, 100%) !important;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-glass-pane {
          padding: 96px 22px 28px !important;
        }

        .cp-auth-clean-grid {
          grid-template-columns: 1fr !important;
        }

        .cp-auth-title h1 {
          font-size: 36px !important;
        }

        .cp-auth-row {
          align-items: flex-start !important;
        }
      }

      @media (max-width: 520px) {
        .cp-auth-top-logo {
          padding: 8px 12px 8px 8px !important;
        }

        .cp-auth-logo-mark {
          width: 34px !important;
          height: 34px !important;
          font-size: 20px !important;
        }

        .cp-auth-logo-text strong {
          font-size: 13px !important;
        }

        .cp-auth-logo-text small {
          display: none !important;
        }

        .cp-auth-form-box {
          padding: 18px 4px !important;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .cp-auth-glass-pane,
        .cp-auth-image-side,
        .cp-auth-brand-chip,
        .cp-auth-image-side h2,
        .cp-auth-kicker,
        .cp-auth-image-side p,
        .cp-auth-floating-words span,
        .cp-auth-form-motion {
          animation: none !important;
          transition-duration: .01ms !important;
          transform: none !important;
        }
      }
    `}</style>
  );
}