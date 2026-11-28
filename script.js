document.getElementById('y').textContent=new Date().getFullYear();
var r=document.documentElement,m=window.matchMedia('(prefers-color-scheme: dark)');
document.getElementById('tg').addEventListener('click',function(){var d=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':m.matches;r.setAttribute('data-theme',d?'light':'dark')});

(function(){
var els=document.querySelectorAll('.card,.box,.job,.jr div,.dl,.k,h2.t,.dg,.note,.av,.ed div');
els.forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.classList.add('rv');el.style.setProperty('--d',(i%6)*0.08+'s')});
function count(el){var t=el.textContent,m=t.match(/^([\d,]+)(.*)$/);if(!m)return;var n=parseInt(m[1].replace(/,/g,''),10),s=m[2],st=performance.now();
(function f(now){var p=Math.min((now-st)/1200,1),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-US')+s;if(p<1)requestAnimationFrame(f)})(st)}
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
if(!rm&&e.target.classList.contains('card'))e.target.querySelectorAll('.st b').forEach(count)}})},{threshold:.15});
els.forEach(function(e){io.observe(e)});
})();
