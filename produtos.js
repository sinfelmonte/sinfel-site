// Tema, ano do rodapé e pedido pelo WhatsApp das páginas de produto.
(function(){
  document.getElementById('ano').textContent=new Date().getFullYear();
  var root=document.documentElement;
  document.getElementById('themeBtn').addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme',dark?'light':'dark');
  });
  var f=document.getElementById('pedidoForm');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var linhas=['Olá, vim pelo site da Sinfel e quero um orçamento.','Assunto: '+f.dataset.assunto];
    new FormData(f).forEach(function(v,k){ if(v.trim()) linhas.push(k+': '+v.trim()); });
    window.open('https://wa.me/5534998271583?text='+encodeURIComponent(linhas.join('\n')),'_blank','noopener');
  });
  // Painéis que passam para o lado: os botões rolam o trilho, e a rolagem marca o botão.
  document.querySelectorAll('[data-deslizar]').forEach(function(d){
    var trilho=d.querySelector('.trilho'), paineis=[].slice.call(trilho.children), abas=d.querySelectorAll('.abas button');
    d.addEventListener('click',function(e){
      var b=e.target.closest('[data-ir]'); if(!b) return;
      var alvo=document.getElementById(b.dataset.ir), calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
      trilho.scrollTo({left:alvo.offsetLeft-paineis[0].offsetLeft,behavior:calmo?'auto':'smooth'});
      if(!b.closest('.abas')&&d.getBoundingClientRect().top<0) d.scrollIntoView({behavior:calmo?'auto':'smooth'});
    });
    trilho.addEventListener('scroll',function(){
      var fim=trilho.scrollLeft>(trilho.scrollWidth-trilho.clientWidth)/2, atual=paineis[fim?paineis.length-1:0].id;
      abas.forEach(function(a){a.setAttribute('aria-pressed',String(a.dataset.ir===atual));});
    },{passive:true});
  });
})();
