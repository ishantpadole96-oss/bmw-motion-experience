// Keep readable error fallback exposed; stage is interactive content, not decorative.
const fix=()=>{const stage=document.querySelector('.stage');if(stage?.getAttribute('aria-hidden')==='true')stage.removeAttribute('aria-hidden');};
const observer=new MutationObserver(fix);observer.observe(document.getElementById('root'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-hidden']});fix();
