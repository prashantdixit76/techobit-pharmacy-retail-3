
(function(){
 var search=document.getElementById('stockSearch');
 if(search){
  var rows=[].slice.call(document.querySelectorAll('#stockBody tr'));
  var cats=[].slice.call(document.querySelectorAll('.cat'));
  var count=document.getElementById('stockCount');
  var empty=document.getElementById('stockEmpty');
  var active='All';
  function apply(){
    var q=search.value.trim().toLowerCase(),shown=0;
    rows.forEach(function(r){
      var ok=(active==='All'||r.dataset.cat===active)&&(!q||r.dataset.name.indexOf(q)>-1);
      r.style.display=ok?'':'none'; if(ok)shown++;
    });
    if(count)count.textContent=shown+' items shown';
    if(empty)empty.style.display=shown?'none':'block';
  }
  search.addEventListener('input',apply);
  cats.forEach(function(b){b.addEventListener('click',function(){
    cats.forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');active=b.dataset.cat;apply();
  });});
 }
 var form=document.getElementById('enquiryForm');
 if(form){form.addEventListener('submit',function(e){
   e.preventDefault();
   var n=document.getElementById('fName').value.trim();
   var p=document.getElementById('fPhone').value.trim();
   var m=document.getElementById('fMsg').value.trim();
   var text='Hello Your Business Name, I am '+n+(p?' ('+p+')':'')+'. '+m;
   window.open('https://wa.me/910000000000?text='+encodeURIComponent(text),'_blank');
 });}
})();
