/* Mẫu đăng ký hướng dẫn du học: soạn sẵn email gửi tới contact@cvcec.org. Trang không lưu thông tin nào. */
(function(){
  var f=document.getElementById('dk-form'); if(!f) return;
  var out=document.getElementById('dk-out'), txt=document.getElementById('dk-text'), copy=document.getElementById('dk-copy');
  var TO='contact@cvcec.org';
  function v(n){return (f.elements[n].value||'').trim()}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var body=['Chào CVCEC,','','Tôi muốn nhận hướng dẫn du học phổ thông Canada cho con.','',
      'Phụ huynh: '+v('ten'),'Email: '+v('email'),'Con đang học lớp: '+v('lop'),'Dự định nhập học: '+v('nhaphoc'),
      'Tỉnh/thành phố: '+v('tinh'),'Người giám hộ ở Canada: '+(v('giamho')||'Chưa trả lời'),'Muốn hỏi nhất: '+(v('hoi')||'Chưa chọn'),'',
      'Tôi là phụ huynh hoặc người giám hộ và đồng ý để CVCEC dùng thông tin này để trả lời tôi.',
      'Nhận tin của CVCEC qua email: '+(f.elements.nhantin.checked?'Có':'Không')].join('\n');
    var subj='[Du học Canada] Đăng ký nhận hướng dẫn – Lớp '+v('lop')+' – '+v('nhaphoc');
    txt.textContent='Tiêu đề: '+subj+'\n\n'+body;
    out.hidden=false; out.focus();
    if(typeof gtag==='function'){
      gtag('event','conversion',{send_to:'AW-18642049299/2jRPCIu0qM8dEJOynLlF'});
      gtag('event','generate_lead',{send_to:'G-ZH1TWYQ97G',form_name:'dang-ky-du-hoc'});
    }
    window.location.href='mailto:'+TO+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'));
  });
  copy.addEventListener('click',function(){
    var o=copy.innerHTML;
    function sel(){var r=document.createRange();r.selectNodeContents(txt);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}
    try{navigator.clipboard.writeText(txt.textContent).then(function(){copy.textContent='✓';setTimeout(function(){copy.innerHTML=o},1400)},sel)}catch(e){sel()}
  });
})();
