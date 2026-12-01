/* Travel360 v0.9 extras: Malayalam toggle, light/dark theme, WhatsApp share. */
(function () {
  'use strict';
  const get = k => { try { return localStorage.getItem('travel360_ui_' + k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem('travel360_ui_' + k, v); } catch { /* storage blocked */ } };

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  function isDark() { return root.getAttribute('data-theme') === 'dark' || (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches); }
  function applyTheme(t) { if (t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme'); themeBtn.textContent = isDark() ? '☀' : '☾'; }
  applyTheme(get('theme'));
  themeBtn.onclick = () => {
    const next = isDark() ? 'light' : 'dark';
    applyTheme(next); set('theme', next);
  };

  /* ---------- Malayalam (fixed screen text; generated plans stay in English) ---------- */
  const ML = {
    'Explore': 'കണ്ടെത്തുക', 'Countries': 'രാജ്യങ്ങൾ', 'Trip planner': 'യാത്രാ പ്ലാനർ',
    'Saved trips': 'സേവ് ചെയ്ത യാത്രകൾ', 'My quotes': 'എന്റെ ക്വോട്ടുകൾ',
    'Agency portal': 'ഏജൻസി പോർട്ടൽ', 'Admin': 'അഡ്മിൻ',
    'Development prototype v0.9:': 'പരീക്ഷണ പതിപ്പ് v0.9:',
    'sample prices, illustrative agencies and local-only data. No live AI, availability, payments, external agency messages or bookings. Use fictional details only.':
      'വിലകൾ സാമ്പിൾ മാത്രമാണ്, ഏജൻസികൾ ഉദാഹരണങ്ങളാണ്, വിവരങ്ങൾ ഈ ഫോണിൽ മാത്രം. ലൈവ് AI, ബുക്കിംഗ്, പേയ്‌മെന്റ് എന്നിവയില്ല. സാങ്കൽപ്പിക വിവരങ്ങൾ മാത്രം ഉപയോഗിക്കുക.',
    'Kerala & worldwide': 'കേരളവും ലോകമെമ്പാടും',
    'One search.': 'ഒരൊറ്റ തിരയൽ.', 'Every part of your trip.': 'നിങ്ങളുടെ യാത്രയുടെ എല്ലാ ഭാഗവും.',
    'Discover destinations, customise your itinerary, compare stay and transport costs, and request competing agency quotes.':
      'സ്ഥലങ്ങൾ കണ്ടെത്തൂ, യാത്രാപരിപാടി ഇഷ്ടാനുസരണം മാറ്റൂ, താമസ-യാത്രാ ചെലവുകൾ താരതമ്യം ചെയ്യൂ, ഏജൻസികളിൽ നിന്ന് ക്വോട്ടുകൾ ആവശ്യപ്പെടൂ.',
    'Destination or interest': 'സ്ഥലം അല്ലെങ്കിൽ താൽപര്യം', 'Starting from': 'പുറപ്പെടുന്നത്',
    'Departure date': 'പുറപ്പെടുന്ന തീയതി', 'Trip days': 'യാത്രാ ദിവസങ്ങൾ', 'Travellers': 'യാത്രക്കാർ',
    'Budget (₹)': 'ബജറ്റ് (₹)', 'Budget type': 'ബജറ്റ് തരം', 'Trip style': 'യാത്രാ രീതി',
    'Per person': 'ഒരാൾക്ക്', 'Whole group': 'മുഴുവൻ സംഘത്തിനും', 'Any style': 'ഏതുമാകട്ടെ',
    'Relaxed / family': 'വിശ്രമം / കുടുംബം', 'Adventure': 'സാഹസികം',
    'Nature & photography': 'പ്രകൃതിയും ഫോട്ടോഗ്രഫിയും', 'Culture & food': 'സംസ്കാരവും ഭക്ഷണവും',
    '✦ Discover my trip': '✦ എന്റെ യാത്ര കണ്ടെത്തൂ',
    '⛰ Mountains': '⛰ മലകൾ', '☀ Beaches': '☀ ബീച്ചുകൾ', '✦ Hidden gems': '✦ അധികം അറിയാത്തവ',
    'Group trips': 'ഗ്രൂപ്പ് യാത്രകൾ', 'All destinations': 'എല്ലാ സ്ഥലങ്ങളും',
    'Discover destinations': 'സ്ഥലങ്ങൾ കണ്ടെത്തൂ',
    'All continents': 'എല്ലാ ഭൂഖണ്ഡങ്ങളും', 'Asia': 'ഏഷ്യ', 'Europe': 'യൂറോപ്പ്', 'Africa': 'ആഫ്രിക്ക',
    'North America': 'വടക്കേ അമേരിക്ക', 'South America': 'തെക്കേ അമേരിക്ക', 'Oceania': 'ഓഷ്യാനിയ',
    'Best match': 'ഏറ്റവും യോജിച്ചത്', 'Lowest estimated cost': 'ചെലവ് കുറഞ്ഞത്', 'Highest estimated cost': 'ചെലവ് കൂടിയത്',
    'Compare sample packages': 'സാമ്പിൾ പാക്കേജുകൾ താരതമ്യം ചെയ്യൂ', 'Request quotes': 'ക്വോട്ട് ആവശ്യപ്പെടൂ',
    'Explore by country': 'രാജ്യം അനുസരിച്ച് കണ്ടെത്തൂ', 'Search countries and territories': 'രാജ്യങ്ങൾ തിരയൂ',
    'Personalised trip planner': 'നിങ്ങളുടെ യാത്രാ പ്ലാനർ', '← Explore': '← തിരികെ',
    'Destination': 'സ്ഥലം', 'Origin': 'പുറപ്പെടുന്ന സ്ഥലം', 'Days': 'ദിവസങ്ങൾ', 'People': 'ആളുകൾ',
    'Generate / update plan': 'പ്ലാൻ തയ്യാറാക്കൂ', 'Accommodation': 'താമസം', 'Transportation': 'യാത്രാ സൗകര്യം',
    'Food, activities & extras': 'ഭക്ഷണം, പ്രവർത്തനങ്ങൾ, മറ്റുള്ളവ', 'Day-wise itinerary': 'ദിവസംതോറുമുള്ള പരിപാടി',
    'Regenerate': 'വീണ്ടും തയ്യാറാക്കൂ', 'Trip budget': 'യാത്രാ ബജറ്റ്', 'Save itinerary': 'പ്ലാൻ സേവ് ചെയ്യൂ',
    'Download plan': 'പ്ലാൻ ഡൗൺലോഡ്', 'Share on WhatsApp': 'വാട്ട്സ്ആപ്പിൽ പങ്കിടൂ',
    'Get agency quotes': 'ഏജൻസി ക്വോട്ടുകൾ നേടൂ', 'Compare with packages': 'പാക്കേജുകളുമായി താരതമ്യം',
    'Saved destinations & plans': 'സേവ് ചെയ്ത സ്ഥലങ്ങളും പ്ലാനുകളും',
    'Saved destinations': 'സേവ് ചെയ്ത സ്ഥലങ്ങൾ', 'Saved itineraries': 'സേവ് ചെയ്ത പ്ലാനുകൾ',
    'My quotation requests': 'എന്റെ ക്വോട്ട് അഭ്യർത്ഥനകൾ', 'New request': 'പുതിയ അഭ്യർത്ഥന',
    'Agency partner portal': 'ഏജൻസി പാർട്ണർ പോർട്ടൽ', 'Admin dashboard': 'അഡ്മിൻ ഡാഷ്ബോർഡ്',
    'Photo credits & limitations': 'ഫോട്ടോ ക്രെഡിറ്റുകൾ'
  };
  const PH = { 'Paris, Japan, Kerala, beach…': 'പാരീസ്, ജപ്പാൻ, കേരളം, ബീച്ച്…' };
  const origText = new WeakMap(), origPh = new WeakMap();
  const norm = s => s.replace(/\s+/g, ' ').trim();
  let lang = get('lang') === 'ml' ? 'ml' : 'en';

  function translate() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      if (lang === 'ml') {
        const t = norm(n.nodeValue);
        if (ML[t]) { if (!origText.has(n)) origText.set(n, n.nodeValue); n.nodeValue = n.nodeValue.replace(t, ML[t]); }
      } else if (origText.has(n)) { n.nodeValue = origText.get(n); origText.delete(n); }
    });
    document.querySelectorAll('[placeholder]').forEach(el => {
      if (lang === 'ml') {
        const t = el.getAttribute('placeholder');
        if (PH[t]) { origPh.set(el, t); el.setAttribute('placeholder', PH[t]); }
      } else if (origPh.has(el)) { el.setAttribute('placeholder', origPh.get(el)); origPh.delete(el); }
    });
    root.lang = lang;
    document.getElementById('langBtn').textContent = lang === 'ml' ? 'English' : 'മലയാളം';
  }
  document.getElementById('langBtn').onclick = () => { lang = lang === 'ml' ? 'en' : 'ml'; set('lang', lang); translate(); };

  /* Re-apply after tab switches, and keep the active tab visible in the scrolling mobile menu */
  if (typeof tab === 'function') {
    const baseTab = tab;
    tab = function (n) {
      baseTab(n);
      translate();
      const a = document.querySelector('.navtabs button.active');
      if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
  }
  translate();

  /* ---------- Share plan on WhatsApp ---------- */
  document.getElementById('shareWa').onclick = () => {
    if (!document.getElementById('planForm').reportValidity()) return;
    try {
      const x = planData();
      const msg = [
        '✳ Travel360 trip plan',
        `${dest(x.dest).name} · ${x.p} travellers · ${x.date}`,
        `From: ${x.origin}`,
        '',
        ...x.rows.map(r => `${r[0]}: ${money(r[1])}`),
        `Total (group): ${money(x.total)}`,
        `Per person: ${money(x.total / x.p)}`,
        '',
        'Sample estimate only. Confirm all rates before booking.'
      ].join('\n');
      window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    } catch (e) { toast('Could not prepare the plan. Generate the plan first.'); }
  };
})();
