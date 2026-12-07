/* Reusable Geometric SVG Icon System for INSTAA */
const Icons = (() => {
  const svg = (paths, size = 18, cls = '') =>
    `<svg class="geo-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;flex-shrink:0">${paths}</svg>`;

  const catSvg = (paths, size = 28) =>
    `<svg class="geo-cat" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true" style="display:block;margin:0 auto 2px">${paths}</svg>`;

  const NAV = {
    dash: svg('<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>'),
    cust: svg('<circle cx="9.5" cy="7.5" r="3.5"/><path d="M3 19.5c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5"/><circle cx="17.5" cy="8.5" r="2.5"/><path d="M17.5 14c2.4 0 4.2 1.6 4.2 4.5"/>'),
    shops: svg('<path d="M4 9.5l1.5-5h13l1.5 5"/><path d="M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/><path d="M5.5 12v8.5h13V12"/><rect x="9.5" y="15" width="5" height="5.5" rx="1"/>'),
    rests: svg('<path d="M4 16h16"/><path d="M5 16a7 7 0 0 1 14 0"/><circle cx="12" cy="7" r="1.5"/><path d="M7 19.5h10"/>'),
    riders: svg('<circle cx="6.5" cy="17.5" r="3"/><circle cx="17.5" cy="17.5" r="3"/><path d="M6.5 17.5L10 10h4.5l3 7.5"/><path d="M10 10L8.5 7H6"/><rect x="12" y="5.5" width="5" height="4" rx="1"/>'),
    orders: svg('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5L12 12l8-4.5"/><path d="M12 12v9"/>'),
    live: svg('<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>'),
    cats: svg('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><circle cx="17" cy="7" r="3.5"/><path d="M7 13.5l3.5 6.5h-7L7 13.5z"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" transform="rotate(45 17 17)"/>'),
    comm: svg('<circle cx="8" cy="8" r="2.2"/><circle cx="16" cy="16" r="2.2"/><path d="M17.5 6.5L6.5 17.5"/><rect x="3" y="3" width="18" height="18" rx="4"/>'),
    pay: svg('<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 14.5h4"/>'),
    wal: svg('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M15 10.5h6v3h-6a1.5 1.5 0 0 1 0-3z"/>'),
    wd: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M12 8v8"/><path d="M8.5 12.5L12 16l3.5-3.5"/>'),
    ref: svg('<path d="M4 10h10a5 5 0 1 1 0 10H9"/><path d="M7.5 6.5L4 10l3.5 3.5"/>'),
    rep: svg('<path d="M4 20h16"/><rect x="5.5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="10" rx="1"/><rect x="15.5" y="5" width="3" height="13" rx="1"/>'),
    noti: svg('<path d="M18 15H6l1.5-2.5V9.5a4.5 4.5 0 0 1 9 0v3L18 15z"/><path d="M10 18.5a2 2 0 0 0 4 0"/>'),
    set: svg('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M4.9 6.9l1.6 1.6M17.5 17.5l1.6 1.6M3.5 12h2.2M18.3 12h2.2M4.9 17.1l1.6-1.6M17.5 6.5l1.6-1.6"/>'),
    inv: svg('<rect x="3.5" y="4" width="17" height="5" rx="1.5"/><rect x="3.5" y="10.5" width="17" height="5" rx="1.5"/><path d="M5.5 18.5h13"/>'),
    menu: svg('<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8.5h8M8 12.5h8M8 16.5h5"/>'),
    prof: svg('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5"/>'),
    home: svg('<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/><rect x="10" y="14" width="4" height="6" rx=".8"/>'),
    loc: svg('<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>'),
    saved: svg('<path d="M6.5 4h11a1 1 0 0 1 1 1v15.5l-6.5-4-6.5 4V5a1 1 0 0 1 1-1z"/>'),
    family: svg('<path d="M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z"/>'),
    help: svg('<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.7-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>'),
    terms: svg('<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4.5"/>')
  };

  const CAT = {
    'All': catSvg('<rect x="4" y="4" width="10" height="10" rx="3" fill="#269B45" opacity=".9"/><rect x="18" y="4" width="10" height="10" rx="3" fill="#F2A5A0"/><rect x="4" y="18" width="10" height="10" rx="3" fill="#F2A5A0"/><rect x="18" y="18" width="10" height="10" rx="3" fill="#269B45" opacity=".6"/>'),
    'Fruits & Veg': catSvg('<circle cx="13.5" cy="18" r="8" fill="#F26B5B"/><path d="M13.5 10c0-3 2-5 4.5-5.5" stroke="#269B45" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="18.5" cy="7.5" rx="3.2" ry="1.8" transform="rotate(-25 18.5 7.5)" fill="#269B45"/><path d="M21 15l5 5-3 6-5-5z" fill="#FF9F43" rx="2"/><path d="M22.5 12.5l2 2" stroke="#269B45" stroke-width="2" stroke-linecap="round"/>'),
    'Fruits': catSvg('<circle cx="16" cy="17.5" r="8.5" fill="#F26B5B"/><path d="M16 9c0-3 2-4.8 4.5-5.2" stroke="#269B45" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="20.5" cy="7" rx="3.5" ry="2" transform="rotate(-20 20.5 7)" fill="#269B45"/>'),
    'Vegetables': catSvg('<path d="M10 19l11-11 4 4-11 11a2.8 2.8 0 0 1-4-4z" fill="#FF9F43"/><path d="M21 8l3-3M23 10l4-1M19 6l1-4" stroke="#269B45" stroke-width="2.2" stroke-linecap="round"/>'),
    'Dairy': catSvg('<path d="M9 11l3-5h8l3 5v15a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V11z" fill="#E8F4FD" stroke="#4A90D9" stroke-width="1.8"/><rect x="12" y="4" width="8" height="2.5" rx="1" fill="#4A90D9"/><circle cx="16" cy="18.5" r="3" fill="#4A90D9" opacity=".35"/>'),
    'Kitchen Staples': catSvg('<rect x="9" y="10" width="14" height="17" rx="4" fill="#FFF3E0" stroke="#E08E45" stroke-width="1.8"/><rect x="11" y="5.5" width="10" height="4.5" rx="2" fill="#E08E45"/><circle cx="16" cy="18.5" r="3" fill="#E08E45" opacity=".35"/>'),
    'Rice & Atta': catSvg('<path d="M6 17h20a10 10 0 0 1-20 0z" fill="#E6B87D"/><path d="M11 15c0-4 2-7 5-9 3 2 5 5 5 9" stroke="#269B45" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="16" cy="9" r="1.5" fill="#269B45"/>'),
    'Snacks': catSvg('<circle cx="16" cy="16" r="10" fill="#F4A261"/><circle cx="12.5" cy="13" r="1.5" fill="#8D4B20"/><circle cx="19" cy="14.5" r="1.5" fill="#8D4B20"/><circle cx="15" cy="20" r="1.6" fill="#8D4B20"/><circle cx="20" cy="19.5" r="1.2" fill="#8D4B20"/>'),
    'Beverages': catSvg('<path d="M10 11h12l-1.5 15a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8L10 11z" fill="#F2A5A0" stroke="#D96B64" stroke-width="1.8"/><rect x="8.5" y="8.5" width="15" height="3" rx="1.5" fill="#D96B64"/><path d="M18 8.5l2.5-4.5h3" stroke="#269B45" stroke-width="2" stroke-linecap="round"/>'),
    'Personal Care': catSvg('<rect x="10" y="11" width="12" height="16" rx="4" fill="#E0F2F1" stroke="#26A69A" stroke-width="1.8"/><rect x="13.5" y="7" width="5" height="4" rx="1" fill="#26A69A"/><path d="M16 4v3M13 4h6" stroke="#26A69A" stroke-width="2" stroke-linecap="round"/>'),
    'Household': catSvg('<rect x="7" y="11" width="18" height="12" rx="4" fill="#B2EBF2" stroke="#00ACC1" stroke-width="1.8"/><circle cx="12" cy="16" r="1.3" fill="#00ACC1"/><circle cx="17" cy="18" r="1.3" fill="#00ACC1"/><circle cx="20" cy="15" r="1.1" fill="#00ACC1"/>'),
    'Bakery': catSvg('<path d="M6 15a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9z" fill="#F6C28B" stroke="#C67D38" stroke-width="1.8"/><path d="M11 13l3 4M17 13l3 4" stroke="#C67D38" stroke-width="1.8" stroke-linecap="round"/>'),
    'Baby Care': catSvg('<rect x="11" y="12" width="10" height="15" rx="3.5" fill="#FCE4EC" stroke="#EC407A" stroke-width="1.8"/><rect x="12.5" y="9" width="7" height="3" rx="1" fill="#EC407A"/><path d="M14.5 9c0-2.5 3-2.5 3 0" stroke="#EC407A" stroke-width="1.8"/>'),
    'Meat & Seafood': catSvg('<ellipse cx="16" cy="16" rx="10" ry="6" fill="#F2A5A0" stroke="#D96B64" stroke-width="1.8"/><circle cx="13" cy="16" r="2.2" fill="#fff"/>'),
    'Frozen Foods': catSvg('<path d="M16 5v22M6.5 10.5l19 11M25.5 10.5l-19 11" stroke="#4FC3F7" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="1.8"/>'),
    'Default': catSvg('<rect x="6" y="6" width="20" height="20" rx="5" fill="#FFF1F0" stroke="#269B45" stroke-width="1.8"/><circle cx="16" cy="16" r="4" fill="#269B45" opacity=".7"/>')
  };

  return {
    nav: (key, size = 18) => (NAV[key] || NAV.dash).replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`),
    cat: (name, size = 28) => (CAT[name] || CAT.Default).replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`),
    hydrate: () => {
      document.querySelectorAll('[data-ico]').forEach(el => {
        el.innerHTML = (NAV[el.dataset.ico] || NAV.dash).replace(/width="\d+" height="\d+"/, `width="${el.dataset.size || 20}" height="${el.dataset.size || 20}"`);
      });
    }
  };
})();
Icons.hydrate();
