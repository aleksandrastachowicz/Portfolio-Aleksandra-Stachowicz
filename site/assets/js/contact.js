// Contact form: sends through Web3Forms when an access key is set, otherwise opens a ready email to Aleksandra.
// Also "Copy address". Accessible: inline status in a live region, invalid fields marked with aria-invalid.
(function () {
  var f = document.querySelector('[data-contact]');
  var copy = document.querySelector('[data-copy]');
  if (copy) copy.addEventListener('click', function () {
    var label = copy.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(copy.dataset.copy) : Promise.reject()).then(function () {
      copy.textContent = copy.dataset.copied; copy.dataset.copiedState = '1'; setTimeout(function () { copy.textContent = label; copy.dataset.copiedState = ''; }, 1800);
    }).catch(function () { location.href = 'mailto:' + copy.dataset.copy; });
  });
  if (!f) return;
  var status = f.querySelector('.cf-status'), btn = f.querySelector('button[type=submit]');
  // Each field says in words what is wrong, under the field, not only with a red edge.
  function check(el, v) {
    var err = document.getElementById(el.getAttribute('aria-describedby'));
    var msg = '';
    if (!v) msg = (el.name === 'email' && err.dataset.msgEmpty) || err.dataset.msg;
    else if (el.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = err.dataset.msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    err.textContent = msg;
    return msg;
  }
  ['name', 'email', 'message'].forEach(function (n) {
    var el = f && f.elements[n];
    if (!el) return;
    el.addEventListener('blur', function () { if (el.getAttribute('aria-invalid') === 'true' || el.value.trim()) check(el, el.value.trim()); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el, el.value.trim()); });
  });
  function say(msg, kind) { status.textContent = msg; status.dataset.kind = kind || ''; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = null;
    ['name', 'email', 'message'].forEach(function (n) {
      var el = f.elements[n], v = el.value.trim();
      var msg = check(el, v);
      if (msg && !bad) bad = el;
    });
    if (bad) { say(f.dataset.msgInvalid, 'err'); bad.focus(); return; }
    if (f.elements.botcheck.checked) return;
    var name = f.elements.name.value.trim(), from = f.elements.email.value.trim(), msg = f.elements.message.value.trim();
    var key = f.dataset.key;
    if (!key) {
      var body = msg + '\n\n' + name + ' (' + from + ')';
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
