// Chinese or English: follows the visitor's browser the first time, then remembers their choice.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('nm-lang'); } catch (e) {}
  var lang = saved || (/^zh/i.test(navigator.language || '') ? 'zh-Hans' : 'en');
  var root = document.documentElement;

  function apply(next) {
    lang = next;
    root.setAttribute('lang', lang);
    var title = root.getAttribute('data-title-' + (lang === 'en' ? 'en' : 'zh'));
    if (title) document.title = title;
    var btn = document.getElementById('lang');
    if (btn) {
      btn.textContent = lang === 'en' ? '中文' : 'English';
      btn.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    }
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var btn = document.getElementById('lang');
    if (btn) btn.addEventListener('click', function () {
      var next = lang === 'en' ? 'zh-Hans' : 'en';
      try { localStorage.setItem('nm-lang', next); } catch (e) {}
      apply(next);
    });
  });
})();
