// UniMate — Lucide-style line icons (2px, round caps/joins). Zero emoji in UI.
(function () {
  const STROKE = {
    menu: 'M4 6h16M4 12h16M4 18h16',
    x: 'M18 6 6 18M6 6l12 12',
    chevR: 'm9 18 6-6-6-6',
    chevL: 'm15 18-6-6 6-6',
    chevD: 'm6 9 6 6 6-6',
    arrowR: 'M5 12h14M12 5l7 7-7 7',
    arrowL: 'M19 12H5M12 19l-7-7 7-7',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',
    search: 'circle:11,11,8|m21 21-4.3-4.3',
    shieldCheck: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z|m9 12 2 2 4-4',
    shield: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    lock: 'rect:3,11,18,11,2|M7 11V7a5 5 0 0 1 10 0v4',
    refund: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8|M3 3v5h5',
    pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z|circle:12,10,3',
    cap: 'M22 10 12 5 2 10l10 5 10-5z|M6 12v5c3 3 9 3 12 0v-5|M22 10v6',
    clock: 'circle:12,12,10|M12 6v6l4 2',
    wifi: 'M12 20h.01|M2 8.82a15 15 0 0 1 20 0|M5 12.86a10 10 0 0 1 14 0|M8.5 16.43a5 5 0 0 1 7 0',
    home: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M9 22V12h6v10',
    download: 'M12 15V3|M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|m7 10 5 5 5-5',
    doc: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z|M14 2v5h5|M16 13H8M16 17H8M10 9H8',
    check: 'M20 6 9 17l-5-5',
    checkCircle: 'circle:12,12,10|m9 12 2 2 4-4',
    alertCircle: 'circle:12,12,10|M12 8v4M12 16h.01',
    alertTri: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z|M12 9v4M12 17h.01',
    info: 'circle:12,12,10|M12 16v-4M12 8h.01',
    globe: 'circle:12,12,10|M2 12h20|M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
    chat: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
    car: 'M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0|M5 17H3v-5l2-5h12l2 5v5h-2M9 17h6M3 12h18',
    plane: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|circle:9,7,4|M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2|circle:12,7,4',
    calendar: 'rect:3,4,18,18,2|M16 2v4M8 2v4M3 10h18',
    card: 'rect:2,5,20,14,2|M2 10h20',
    filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
    heart: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
    wallet: 'M21 12V7H5a2 2 0 0 1 0-4h14v4|M3 5v14a2 2 0 0 0 2 2h16v-5|M18 12a2 2 0 0 0 0 4h4v-4z',
    sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4',
    image: 'rect:3,3,18,18,2|circle:8.5,8.5,1.5|M21 15l-5-5L5 21',
    walk: 'circle:13,4,1|M11 8l-2 5 3 2 1 5M9 13l-3 1M14 11l3 1',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z|M9 4v14M15 6v14',
    refresh: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8|M21 3v5h-5|M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16|M3 21v-5h5',
    play: 'circle:12,12,10|m10 8 6 4-6 4z',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z|circle:12,12,3',
    upload: 'M12 3v12|m7 8 5-5 5 5|M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
    spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8',
    badgeCheck: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z|m9 12 2 2 4-4',
    star: 'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
  };
  const FILLED = new Set(['star', 'play']);

  function renderSpec(spec, color) {
    return spec.split('|').filter(Boolean).map((p, i) => {
      if (p.startsWith('circle:')) {
        const [cx, cy, r] = p.slice(7).split(',');
        return React.createElement('circle', { key: i, cx, cy, r });
      }
      if (p.startsWith('rect:')) {
        const [x, y, w, h, rx] = p.slice(5).split(',');
        return React.createElement('rect', { key: i, x, y, width: w, height: h, rx });
      }
      return React.createElement('path', { key: i, d: p });
    });
  }

  function Icon({ name, size = 22, color = 'currentColor', stroke = 2, style }) {
    const spec = STROKE[name];
    if (!spec) return null;
    const solid = FILLED.has(name);
    return React.createElement('svg', {
      width: size, height: size, viewBox: '0 0 24 24',
      fill: solid ? color : 'none',
      stroke: solid ? 'none' : color,
      strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
      style: { flex: 'none', display: 'block', ...style },
    }, renderSpec(spec, color));
  }

  window.UMIcon = Icon;
})();
