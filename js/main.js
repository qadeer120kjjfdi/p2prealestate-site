(function () {
  var WA = '923109174461';
  function openWA(text) {
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  // mobile menu
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // home hero search tabs
  var searchForm = document.getElementById('search');
  if (searchForm) {
    var mode = 'buy';
    var tabs = document.querySelectorAll('.tab');
    var budgetLabel = document.getElementById('budgetLabel');
    var btnText = document.getElementById('searchBtnText');
    function setMode(m) {
      mode = m;
      tabs.forEach(function (t) {
        var on = t.dataset.mode === m;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (budgetLabel) budgetLabel.textContent = m === 'sell' ? 'Expected price (optional)' : m === 'rent' ? 'Monthly rent (optional)' : 'Budget (optional)';
      if (btnText) btnText.textContent = m === 'sell' ? 'Sell on WhatsApp' : 'Find on WhatsApp';
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { setMode(t.dataset.mode); }); });
    document.querySelectorAll('[data-tab]').forEach(function (a) {
      a.addEventListener('click', function () { setMode(a.dataset.tab); });
    });

    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var verb = mode === 'buy' ? 'I want to buy' : mode === 'rent' ? 'I want to rent' : 'I want to sell';
      var msg = 'Assalam o Alaikum P2P Estate & Builders. ' + verb + ' a ' + f.type.value.toLowerCase() + '.';
      if (f.area.value.trim()) msg += ' Area: ' + f.area.value.trim() + '.';
      if (f.budget.value.trim()) msg += (mode === 'sell' ? ' Expected price: ' : mode === 'rent' ? ' Rent: ' : ' Budget: ') + f.budget.value.trim() + '.';
      openWA(msg);
    });
  }

  // quick WhatsApp links
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openWA('Assalam o Alaikum P2P Estate & Builders. ' + a.dataset.wa);
    });
  });

  // generic WhatsApp forms on all pages
  document.querySelectorAll('[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var prefix = form.dataset.waForm || 'Property enquiry';
      var parts = ['Assalam o Alaikum P2P Estate & Builders. ' + prefix + ':'];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.type === 'submit') return;
        var val = el.value.trim();
        if (!val) return;
        var label = el.dataset.label || el.name;
        parts.push(label + ': ' + val);
      });
      openWA(parts.join(' | '));
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = expanded;
    });
  });

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // gentle reveal
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var els = document.querySelectorAll('.svc, .prop, .step-list li, .office-photo, .office-text, .intro-in, .cform, .card, .card-dark');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
