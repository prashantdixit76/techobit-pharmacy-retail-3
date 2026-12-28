

(function(){
 var search=document.getElementById('stockSearch');
 if(!search) return;
 var rows=[].slice.call(document.querySelectorAll('#stockBody tr'));
 var cats=[].slice.call(document.querySelectorAll('.cat'));
 var count=document.getElementById('stockCount');
 var empty=document.getElementById('stockEmpty');
 var active='All';
 function apply(){
   var q=search.value.trim().toLowerCase(), shown=0;
   rows.forEach(function(r){
     var ok=(active==='All'||r.dataset.cat===active)&&(!q||r.dataset.name.indexOf(q)>-1);
     r.style.display=ok?'':'none'; if(ok)shown++;
   });
   count.textContent=shown+' items shown';
   empty.style.display=shown?'none':'block';
 }
 search.addEventListener('input',apply);
 cats.forEach(function(b){b.addEventListener('click',function(){
   cats.forEach(function(x){x.classList.remove('active')});
   b.classList.add('active'); active=b.dataset.cat; apply();
 });});
})();
