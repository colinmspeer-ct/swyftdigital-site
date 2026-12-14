// Swyft Digital: small progressive enhancement for the lead forms. The site works without JS
// (the form's mailto action is the fallback). Same mechanism as swyft-hq.com.
(function () {
  document.querySelectorAll('form.lead-form').forEach(function (form) {
    var page = form.querySelector('input[name="page"]');
    if (page) page.value = location.href;
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.querySelector('input[name="_gotcha"]').value) return;
      var data = new FormData(form);
      data.delete('_gotcha');
      var labels = { name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', business_type: 'Business type', page: 'Page' };
      var lines = [];
      data.forEach(function (v, k) { lines.push((labels[k] || k) + ': ' + v); });
      var subject = 'Swyft Digital: book a call' + (data.get('company') ? ' (' + data.get('company') + ')' : '');
      var email = form.getAttribute('data-email');
      location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = 'Opening your email app… If nothing opens, email ' + email + ' or call 267-606-8667.';
    });
  });
})();
