// Contact form: sends through Web3Forms when an access key is set, otherwise opens a ready email to Aleksandra.
// Also "Copy address". Accessible: inline status in a live region, invalid fields marked with aria-invalid.
(function () {
  var f = document.querySelector('[data-contact]');
  var copy = document.querySelector('[data-copy]');
  if (copy) copy.addEventListener('click', function () {
    var label = copy.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(copy.dataset.copy) : Promise.reject()).then(function () {
      copy.textContent = copy.dataset.copied; setTimeout(function () { copy.textContent = label; }, 1800);
    }).catch(function () { location.href = 'mailto:' + copy.dataset.copy; });
  });
  if (!f) return;
  var status = f.querySelector('.cf-status'), btn = f.querySelector('button[type=submit]');
  function say(msg, kind) { status.textContent = msg; status.dataset.kind = kind || ''; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = null;
    ['name', 'email', 'message'].forEach(function (n) {
      var el = f.elements[n], ok = el.value.trim() && (n !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok && !bad) bad = el;
    });
    if (bad) { say(f.dataset.msgInvalid, 'err'); bad.focus(); return; }
    if (f.elements.botcheck.checked) return;
    var name = f.elements.name.value.trim(), from = f.elements.email.value.trim(), msg = f.elements.message.value.trim();
    var key = f.dataset.key;
    if (!key) {
      var body = msg + '\n\n— ' + name + ' (' + from + ')';
      location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent(f.dataset.subject + ': ' + name) + '&body=' + encodeURIComponent(body);
      say(f.dataset.msgMail, 'ok'); return;
    }
    btn.disabled = true; say(f.dataset.msgSending);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, subject: f.dataset.subject + ': ' + name, from_name: name, email: from, replyto: from, message: msg })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) { f.reset(); say(f.dataset.msgOk, 'ok'); } else throw 0;
    }).catch(function () { say(f.dataset.msgErr, 'err'); }).finally(function () { btn.disabled = false; });
  });
})();
