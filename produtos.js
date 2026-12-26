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
})();
