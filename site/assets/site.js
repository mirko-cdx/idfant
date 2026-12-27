document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
var t=document.querySelector('.mt'),n=document.querySelector('.hd nav');
t.addEventListener('click',function(){t.setAttribute('aria-expanded',String(n.classList.toggle('on')))});
var p=document.querySelector('.play'),d=document.querySelector('dialog');
if(p&&d){var v=d.querySelector('video');p.addEventListener('click',function(){d.showModal();v.play()});
d.querySelector('button').addEventListener('click',function(){d.close()});d.addEventListener('close',function(){v.pause()})}});
