function copyKpay() {
  const num = document.getElementById('kpay-num').innerText;
  navigator.clipboard.writeText(num).then(() => {
    const btn = document.querySelector('.kpay-btn');
    btn.innerText = 'Copied: ' + num;
    setTimeout(() => {
      btn.innerText = 'Copy KPay Number';
    }, 2500);
  });
}

