/* Mẫu đăng ký hướng dẫn du học: gửi vào Google Forms "Đăng ký du học Canada (từ web CVCEC)".
   Tên ô (entry.…) và các lựa chọn phải khớp với Google Forms. Nếu đổi câu hỏi bên đó thì sửa lại ở đây.
   Không có JavaScript thì mẫu vẫn gửi được, và trang cảm ơn của Google hiện ra. */
(function(){
  var f=document.getElementById('dk-form'); if(!f||!window.fetch||!window.URLSearchParams) return;
  var out=document.getElementById('dk-out'), err=document.getElementById('dk-err'), btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    f.querySelectorAll('input:not([type=checkbox])').forEach(function(i){i.value=i.value.trim()});
    if(!f.reportValidity()) return;
    var data=new URLSearchParams();
    new FormData(f).forEach(function(v,k){v=String(v).trim(); if(v) data.append(k,v)});
    btn.disabled=true; err.hidden=true; out.hidden=true;
    fetch(f.action,{method:'POST',mode:'no-cors',body:data}).then(function(){
      out.hidden=false; out.focus(); f.reset();
      if(typeof gtag==='function'){
        gtag('event','conversion',{send_to:'AW-18642049299/2jRPCIu0qM8dEJOynLlF'});
        gtag('event','generate_lead',{send_to:'G-ZH1TWYQ97G',form_name:'dang-ky-du-hoc'});
      }
    },function(){err.hidden=false}).then(function(){btn.disabled=false});
  });
})();
