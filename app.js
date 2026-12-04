(function(){
  var header=document.querySelector('[data-header]');
  var menu=document.querySelector('[data-menu]');
  var nav=document.querySelector('[data-nav]');
  function updateHeader(){header.classList.toggle('scrolled',window.scrollY>18)}
  updateHeader();
  window.addEventListener('scroll',updateHeader,{passive:true});
  if(menu&&nav){
    menu.addEventListener('click',function(){var open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
    nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')})});
  }
  document.querySelectorAll('[data-track]').forEach(function(link){
    link.addEventListener('click',function(){
      var label=link.getAttribute('data-track');
      window.dataLayer=window.dataLayer||[];
      window.dataLayer.push({event:'outbound_click',destination:label,link_url:link.href,page_location:location.href});
    });
  });
})();
