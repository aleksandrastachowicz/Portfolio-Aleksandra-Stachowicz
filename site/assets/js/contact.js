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
  // the big footer name always fits the width
  var word = document.querySelector('[data-ffit]');
  function fit() { if (!word) return; word.style.fontSize = ''; var room = word.parentElement.clientWidth, need = word.scrollWidth; if (need > room) word.style.fontSize = (parseFloat(getComputedStyle(word).fontSize) * room / need * 0.99) + 'px'; }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit); addEventListener('resize', fit);
  if (!f) return;
  // topics: the message hint follows the last picked topic
  var ta = f.elements.message;
  f.querySelectorAll('input[name=topic]').forEach(function (c) {
    c.addEventListener('change', function () {
      var on = f.querySelectorAll('input[name=topic]:checked');
      ta.placeholder = c.checked ? c.dataset.ph : (on.length ? on[on.length - 1].dataset.ph : ta.dataset.ph);
    });
  });
  function topics() { return [].map.call(f.querySelectorAll('input[name=topic]:checked'), function (c) { return c.value; }).join(', '); }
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
    var name = f.elements.name.value.trim(), from = f.elements.email.value.trim(), tp = topics(), msg = (tp ? f.dataset.topic + ': ' + tp + '\n\n' : '') + f.elements.message.value.trim();
    var subj = f.dataset.subject + ': ' + name + (tp ? ' (' + tp + ')' : '');
    var key = f.dataset.key;
    if (!key) {
      var body = msg + '\n\n— ' + name + ' (' + from + ')';
      location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
      say(f.dataset.msgMail, 'ok'); return;
    }
    btn.disabled = true; say(f.dataset.msgSending);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, subject: subj, from_name: name, email: from, replyto: from, message: msg })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) { f.reset(); ta.placeholder = ta.dataset.ph; say(f.dataset.msgOk, 'ok'); } else throw 0;
    }).catch(function () { say(f.dataset.msgErr, 'err'); }).finally(function () { btn.disabled = false; });
  });
})();
