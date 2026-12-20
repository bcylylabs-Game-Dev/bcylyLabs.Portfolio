const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
$('#menu').onclick=()=>document.body.classList.toggle(innerWidth<=850?'show':'hide');
$('#search').oninput=ev=>{let q=ev.target.value.trim().toLowerCase();all('details a').forEach(a=>a.hidden=!a.dataset.index.includes(q));all('details').forEach(d=>{d.open=true;d.hidden=!d.querySelector('a:not([hidden])')});$('#empty').hidden=!!$('details:not([hidden])')};
all('figure img').forEach(im=>{im.tabIndex=0;im.onclick=()=>{$('dialog img').src=im.src;$('dialog img').alt=im.alt;$('dialog').showModal()};im.onkeydown=e=>{if(e.key==='Enter')im.click()}});
$('dialog').onclick=()=>$('dialog').close();