document.addEventListener('DOMContentLoaded', () => {
  const langs = ['elixir', 'gleam', 'python', 'ruby', 'typescript', 'rust'];

  const langColors = {
    elixir: '#4e2a8e',
    gleam: '#ad2d93',
    python: '#306998',
    ruby: '#cc342d',
    typescript: '#3178c6',
    rust: '#ce422b',
  };

  const indicator = document.querySelector('.tab-indicator');

  function positionIndicator(tab) {
    indicator.style.left = tab.offsetLeft + 'px';
    indicator.style.width = tab.offsetWidth + 'px';
    indicator.style.backgroundColor = langColors[tab.dataset.lang] || '#4e2a8e';
  }

  // Tab switching -- syncs all tab groups, updates hash
  function selectLang(lang, updateHash) {
    document.querySelectorAll('.tabs').forEach(t => t.dataset.activeLang = lang);
    document.querySelectorAll('.tab').forEach(t => {
      const isActive = t.dataset.lang === lang;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive);
    });
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.dataset.lang === lang);
    });

    const activeTab = document.querySelector('.tab.active');
    if (activeTab) positionIndicator(activeTab);

    if (updateHash) {
      history.replaceState(null, '', '#' + lang);
    }
  }

  // Resolve initial language from hash
  const hash = location.hash.slice(1);
  const initialLang = langs.includes(hash) ? hash : 'elixir';
  indicator.style.transition = 'none';
  selectLang(initialLang, false);
  indicator.offsetHeight;
  indicator.style.transition = '';

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const lang = tab.dataset.lang;
      if (document.startViewTransition) {
        document.startViewTransition(() => selectLang(lang, true));
      } else {
        selectLang(lang, true);
      }
    });
  });

  // Hero language links switch to that language's tab
  document.querySelectorAll('.lang-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.dataset.target;
      if (target) {
        if (document.startViewTransition) {
          document.startViewTransition(() => selectLang(target, true));
        } else {
          selectLang(target, true);
        }
      }
    });
  });

  // Handle back/forward navigation
  window.addEventListener('hashchange', () => {
    const lang = location.hash.slice(1);
    if (langs.includes(lang)) selectLang(lang, false);
  });

  // Reposition on resize
  window.addEventListener('resize', () => {
    const activeTab = document.querySelector('.tab.active');
    if (activeTab) {
      indicator.style.transition = 'none';
      positionIndicator(activeTab);
      indicator.offsetHeight;
      indicator.style.transition = '';
    }
  });
});
