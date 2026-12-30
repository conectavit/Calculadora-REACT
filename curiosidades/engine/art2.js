// Ilustrações da segunda leva (vídeos 11–20). Mesmo sistema de animação de art.js.
(function () {
  const O = (o) => `style="transform-box:fill-box;transform-origin:${o}"`;
  const stars = (pts, col = "#fff") => pts.map(([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="${1.8 + (i % 3)}" fill="${col}" data-a="pulse:0.6:${1 + i * 0.23}:${i}" ${O("50% 50%")}/>`).join("");
  const glowBg = (c, id) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;

  Object.assign(ART, {
    // 11. corpo que brilha
    glow: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>${glowBg("#7cf7d4", "gg")}
        <radialGradient id="face" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#eafff8"/><stop offset=".5" stop-color="#7cf7d4"/><stop offset="1" stop-color="#3b2a7a"/></radialGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf7d4" stop-opacity=".9"/><stop offset="1" stop-color="#b98cff" stop-opacity=".15"/></linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
      </defs>
      <circle cx="300" cy="300" r="280" fill="url(#gg)"/>
      ${stars([[70, 90], [520, 110], [90, 470], [520, 480], [300, 40], [40, 300], [560, 300]], "#b98cff")}
      <g data-a="pulse:0.05:0.6:0" ${O("50% 50%")}>
        <ellipse cx="300" cy="215" rx="120" ry="140" fill="#7cf7d4" opacity=".45" filter="url(#blur)"/>
        <path d="M120,560 C130,430 210,390 300,390 C390,390 470,430 480,560Z" fill="url(#body)"/>
        <ellipse cx="300" cy="215" rx="98" ry="118" fill="url(#face)"/>
        <ellipse cx="248" cy="250" rx="26" ry="16" fill="#fff" opacity=".7" data-a="pulse:0.25:1.2:0" ${O("50% 50%")}/>
        <ellipse cx="352" cy="250" rx="26" ry="16" fill="#fff" opacity=".7" data-a="pulse:0.25:1.2:1" ${O("50% 50%")}/>
        <g data-a="blink" ${O("50% 50%")}><ellipse cx="262" cy="205" rx="10" ry="13" fill="#1b0f3a"/><ellipse cx="338" cy="205" rx="10" ry="13" fill="#1b0f3a"/></g>
        <path d="M270,290 q30,20 60,0" stroke="#1b0f3a" stroke-width="7" fill="none" stroke-linecap="round"/>
      </g>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<text x="${130 + i * 70}" y="${120 + (i % 2) * 360}" font-size="34" fill="#eafff8" data-a="float:16:0.8:${i}">✦</text>`).join("")}
    </svg>`,

    // 12. lago Natron
    natron: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b4a"/><stop offset="1" stop-color="#8a1c1c"/></linearGradient>
        <linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37a"/><stop offset="1" stop-color="#ffe2b8"/></linearGradient>
        <clipPath id="cl"><circle cx="300" cy="300" r="280"/></clipPath>
      </defs>
      <g clip-path="url(#cl)">
        <rect width="600" height="330" fill="url(#sk2)"/>
        <path d="M0,300 L120,220 L200,260 L300,170 L380,250 L470,210 L600,280 V330 H0Z" fill="#c9734d" opacity=".7"/>
        <rect y="320" width="600" height="300" fill="url(#lk)"/>
        <g data-a="drift:12:0.4:0">
          <path d="M20,390 q40,-12 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0" stroke="#ffd0b8" stroke-width="5" fill="none" opacity=".4"/>
          <path d="M0,470 q40,-12 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0" stroke="#ffd0b8" stroke-width="5" fill="none" opacity=".3"/>
        </g>
        <path d="M60,350 C120,335 200,340 250,352 C210,366 100,366 60,350Z" fill="#f4ede2"/>
        <path d="M360,420 C420,405 520,410 560,425 C510,440 400,440 360,420Z" fill="#f4ede2"/>
        <g transform="translate(150,190)">
          <path d="M0,160 L10,60" stroke="#6b4a3a" stroke-width="10"/>
          <g fill="#b9b1a6" stroke="#8a8178" stroke-width="3">
            <ellipse cx="20" cy="50" rx="34" ry="22"/><path d="M40,40 q30,-40 10,-60 q-10,-10 -20,0" fill="none" stroke-width="9"/>
            <circle cx="30" cy="-20" r="10"/><path d="M36,-18 l18,8 l-16,2Z"/>
          </g>
        </g>
        <g transform="translate(400,170)"><g data-a="sway:2:0.6:0" ${O("50% 100%")}>
          <path d="M0,170 L4,90 M14,170 L12,95" stroke="#ff7aa8" stroke-width="6" stroke-linecap="round"/>
          <ellipse cx="10" cy="80" rx="42" ry="28" fill="#ff8fb5"/>
          <path d="M40,70 C70,30 40,-10 30,-30" stroke="#ff8fb5" stroke-width="14" fill="none" stroke-linecap="round"/>
          <circle cx="30" cy="-34" r="14" fill="#ff8fb5"/>
          <path d="M40,-30 q22,6 18,26 l-10,-12Z" fill="#2a1a1a"/>
          <circle cx="28" cy="-38" r="3.5" fill="#2a1a1a"/>
        </g></g>
      </g>
    </svg>`,

    // 13. camarão-louva-a-deus
    mantis: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>${glowBg("#ff5fa2", "mg")}
        <linearGradient id="mb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2ad1a3"/><stop offset=".5" stop-color="#3a8bff"/><stop offset="1" stop-color="#ff5f6d"/></linearGradient>
      </defs>
      <circle cx="300" cy="300" r="280" fill="url(#mg)"/>
      <g data-a="float:12:0.7:0">
        <g data-a="sway:12:1.6:0" ${O("100% 50%")}>
          <path d="M70,330 L20,280 L40,330 L20,385Z" fill="#ff5f6d"/><path d="M70,330 L30,300 L45,330 L30,360Z" fill="#ffd34d"/>
        </g>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${100 + i * 52}" cy="${330 - i * 6}" rx="40" ry="${52 - i * 2}" fill="url(#mb)" stroke="#123" stroke-width="4"/>`).join("")}
        ${[0, 1, 2, 3, 4].map((i) => `<g data-a="sway:14:3:${i}" ${O("50% 0%")}><path d="M${120 + i * 45},375 l-8,40" stroke="#ffd34d" stroke-width="7" stroke-linecap="round"/></g>`).join("")}
        <ellipse cx="420" cy="290" rx="62" ry="50" fill="#2ad1a3" stroke="#123" stroke-width="4"/>
        <path d="M455,250 l25,-60 M475,255 l40,-50" stroke="#ff5fa2" stroke-width="7" stroke-linecap="round"/>
        <g data-a="sway:6:1:0" ${O("0% 100%")}><circle cx="440" cy="230" r="22" fill="#ffd34d" stroke="#123" stroke-width="4"/><rect x="430" y="224" width="20" height="10" rx="5" fill="#123"/></g>
        <g data-a="sway:6:1:1" ${O("0% 100%")}><circle cx="478" cy="222" r="22" fill="#ffd34d" stroke="#123" stroke-width="4"/><rect x="468" y="216" width="20" height="10" rx="5" fill="#123"/></g>
        <g data-a="sway:22:2.2:0" ${O("0% 0%")}>
          <path d="M440,330 C500,360 530,400 520,440" stroke="#ff5f6d" stroke-width="26" fill="none" stroke-linecap="round"/>
          <circle cx="520" cy="448" r="26" fill="#ff5fa2" stroke="#123" stroke-width="4"/>
        </g>
        <path d="M555,420 l30,-8 M560,450 l34,0 M555,478 l30,8" stroke="#fff" stroke-width="6" stroke-linecap="round" data-a="pulse:0.4:4:0" ${O("0% 50%")}/>
      </g>
    </svg>`,

    // 14. baleia-azul
    whale: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>${glowBg("#5cc8ff", "wg2")}
        <linearGradient id="wb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8fd6"/><stop offset=".6" stop-color="#2f5f9e"/><stop offset=".61" stop-color="#9fc3e6"/><stop offset="1" stop-color="#7ea8d4"/></linearGradient>
      </defs>
      <circle cx="300" cy="300" r="280" fill="url(#wg2)"/>
      ${[[120, 140], [160, 100], [470, 470], [500, 430], [90, 470]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 5}" fill="none" stroke="#bfeaff" stroke-width="3" opacity=".6" data-a="float:22:0.7:${i}"/>`).join("")}
      <g data-a="float:14:0.4:0">
        <g data-a="sway:10:0.8:0" ${O("0% 50%")}><path d="M500,290 C540,260 570,230 590,200 C580,260 585,300 590,370 C570,340 540,310 500,310Z" fill="#2f5f9e"/></g>
        <path d="M40,300 C60,220 200,200 330,220 C430,235 490,260 510,295 C490,330 420,360 300,365 C170,370 50,350 40,300Z" fill="url(#wb2)" stroke="#1c3d6b" stroke-width="5"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${90 + i * 30},${330 + (i % 2) * 3} q60,10 120,8" stroke="#5f86b3" stroke-width="3" fill="none" opacity=".8"/>`).join("")}
        <path d="M250,340 C240,380 270,400 300,395 C290,375 290,355 300,342Z" fill="#2f5f9e"/>
        <circle cx="110" cy="285" r="8" fill="#0b1a33" data-a="blink" ${O("50% 50%")}/>
        <path d="M45,305 q50,12 120,6" stroke="#1c3d6b" stroke-width="4" fill="none"/>
        <g data-a="pulse:0.22:0.5:0" ${O("50% 50%")}><path d="M300,262 c-18,-24 -52,-6 -38,20 l38,34 l38,-34 c14,-26 -20,-44 -38,-20Z" fill="#ff5f7a" opacity=".92"/></g>
      </g>
    </svg>`,

    // 15. Vales Secos
    valley: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ff"/><stop offset="1" stop-color="#eaf6ff"/></linearGradient>
        <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a55"/><stop offset="1" stop-color="#7a4a2a"/></linearGradient>
        <clipPath id="vc"><circle cx="300" cy="300" r="280"/></clipPath>
      </defs>
      <g clip-path="url(#vc)">
        <rect width="600" height="600" fill="url(#vs)"/>
        <circle cx="470" cy="130" r="42" fill="#fff6d6"/>
        <path d="M0,300 L80,200 L150,250 L240,150 L330,240 L420,170 L520,240 L600,200 V330 H0Z" fill="#fff"/>
        <path d="M0,300 L80,200 L150,250 L240,150 L330,240 L420,170 L520,240 L600,200 V230 L520,265 L420,200 L330,265 L240,185 L150,275 L80,230 L0,325Z" fill="#cfe8f7"/>
        <path d="M0,380 L120,280 L220,340 L320,270 L430,350 L600,290 V600 H0Z" fill="url(#vg)"/>
        <path d="M0,470 C150,430 300,450 600,410 V600 H0Z" fill="#a06a40"/>
        <ellipse cx="420" cy="470" rx="50" ry="18" fill="#8a5636"/>
        <g data-a="drift:60:0.5:0" opacity=".85">
          <path d="M60,250 h120 M120,280 h160 M40,320 h90" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
        </g>
        <circle cx="140" cy="420" r="8" fill="#ff5f4a" data-a="pulse:0.4:1.5:0" ${O("50% 50%")}/>
      </g>
    </svg>`,

    // 16. corvo
    crow: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>${glowBg("#ffc94d", "cg2")}
        <linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3456"/><stop offset="1" stop-color="#0c0a14"/></linearGradient>
      </defs>
      <circle cx="300" cy="300" r="280" fill="url(#cg2)"/>
      <rect x="60" y="440" width="480" height="22" rx="11" fill="#5a3b20"/>
      <g data-a="pulse:0.02:1:0" ${O("50% 100%")}>
        <path d="M250,440 l-10,-40 M320,440 l6,-40" stroke="#1a1a1a" stroke-width="9" stroke-linecap="round"/>
        <path d="M150,330 C150,240 230,200 300,210 C380,220 420,280 410,350 C400,420 300,430 230,410 C190,400 150,380 150,330Z" fill="url(#cb)"/>
        <path d="M170,360 C120,390 90,420 70,470 C120,440 170,420 220,400Z" fill="#14111e"/>
        <path d="M230,260 C280,240 360,250 390,300 C340,300 280,320 230,330Z" fill="#4a4270" opacity=".6"/>
        <g data-a="sway:5:0.9:0" ${O("30% 80%")}>
          <circle cx="400" cy="210" r="70" fill="url(#cb)"/>
          <path d="M455,195 L540,215 L455,235Z" fill="#2a2a2a"/>
          <circle cx="425" cy="195" r="15" fill="#ffc94d"/>
          <circle cx="428" cy="195" r="7" fill="#0c0a14" data-a="blink" ${O("50% 50%")}/>
          <path d="M400,172 L448,184" stroke="#0c0a14" stroke-width="9" stroke-linecap="round"/>
        </g>
      </g>
      <g data-a="float:14:0.8:0"><text x="70" y="160" font-size="72">🎭</text></g>
      <g data-a="pulse:0.3:2:0" ${O("50% 50%")}><text x="470" y="110" font-size="64" fill="#ffc94d" font-family="Inter Display" font-weight="900">!!</text></g>
    </svg>`,

    // 17. Grande Muralha
    wall: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#ffe0b0"/></linearGradient>
        <clipPath id="wc"><circle cx="300" cy="300" r="280"/></clipPath>
      </defs>
      <g clip-path="url(#wc)">
        <rect width="600" height="600" fill="url(#wsky)"/>
        <circle cx="140" cy="140" r="46" fill="#fff4d6"/>
        <path d="M0,330 C100,250 180,300 260,240 C340,180 420,260 600,220 V600 H0Z" fill="#7ab05a"/>
        <path d="M0,430 C120,380 250,420 380,360 C460,320 540,350 600,330 V600 H0Z" fill="#4f8a3a"/>
        <path d="M-10,470 C80,440 140,380 220,350 C300,320 330,280 400,265 C470,250 520,230 610,215" stroke="#8a6a4a" stroke-width="40" fill="none" stroke-linecap="round"/>
        <path d="M-10,470 C80,440 140,380 220,350 C300,320 330,280 400,265 C470,250 520,230 610,215" stroke="#c9a77a" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M-10,458 C80,428 140,368 220,338 C300,308 330,268 400,253 C470,238 520,218 610,203" stroke="#8a6a4a" stroke-width="8" fill="none" stroke-dasharray="10 12"/>
        ${[[130, 395], [300, 312], [470, 243]].map(([x, y]) => `<g><rect x="${x - 26}" y="${y - 62}" width="52" height="64" fill="#b8925f" stroke="#6a4f32" stroke-width="4"/><rect x="${x - 32}" y="${y - 74}" width="64" height="16" fill="#8a6a4a"/><rect x="${x - 8}" y="${y - 40}" width="16" height="22" rx="8" fill="#3a2a1a"/></g>`).join("")}
        <g data-a="drift:30:0.3:0"><text x="420" y="110" font-size="56">🛰️</text></g>
      </g>
    </svg>`,

    // 18. Napoleão (chapéu bicorne + régua)
    napoleon: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>${glowBg("#ffd35c", "ng2")}</defs>
      <circle cx="300" cy="300" r="280" fill="url(#ng2)"/>
      <g data-a="float:10:0.6:0">
        <path d="M70,330 C120,180 230,150 300,150 C370,150 480,180 530,330 C460,300 380,290 300,290 C220,290 140,300 70,330Z" fill="#14141c" stroke="#ffd35c" stroke-width="6"/>
        <path d="M110,315 C220,280 380,280 490,315" stroke="#ffd35c" stroke-width="5" fill="none"/>
        <g data-a="spin:30" ${O("50% 50%")}>
          <circle cx="400" cy="225" r="34" fill="#e63946"/><circle cx="400" cy="225" r="23" fill="#fff"/><circle cx="400" cy="225" r="12" fill="#1d4ed8"/>
        </g>
      </g>
      <g>
        <rect x="120" y="390" width="360" height="56" rx="8" fill="#ffd35c" stroke="#8a6a1a" stroke-width="4"/>
        ${Array.from({ length: 19 }, (_, i) => `<path d="M${135 + i * 18},390 v${i % 5 === 0 ? 26 : 14}" stroke="#5a4210" stroke-width="3"/>`).join("")}
        <text x="300" y="438" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="34" fill="#5a4210">1,69 m</text>
      </g>
    </svg>`,

    // 19. árvores x estrelas
    trees: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f3a"/><stop offset="1" stop-color="#2a3a7a"/></linearGradient>
        <clipPath id="tc"><circle cx="300" cy="300" r="280"/></clipPath>
      </defs>
      <g clip-path="url(#tc)">
        <rect width="600" height="600" fill="url(#ts)"/>
        <path d="M60,200 C200,120 400,140 560,60" stroke="#a8b8ff" stroke-width="60" opacity=".12" fill="none"/>
        ${stars([[60, 80], [130, 150], [200, 60], [260, 130], [330, 70], [400, 150], [470, 90], [540, 160], [90, 240], [500, 250], [300, 210], [180, 210], [420, 40], [560, 90]], "#fff")}
        <path d="M0,470 C150,440 450,440 600,470 V600 H0Z" fill="#14331f"/>
        ${[[110, 470, 0.8], [210, 460, 1], [320, 455, 1.25], [440, 462, 0.95], [530, 472, 0.75]].map(([x, y, s], i) => `
          <g data-a="sway:2.5:0.6:${i}" ${O("50% 100%")}>
            <rect x="${x - 7 * s}" y="${y - 70 * s}" width="${14 * s}" height="${70 * s}" fill="#5a3b20"/>
            <path d="M${x},${y - 230 * s} L${x + 70 * s},${y - 60 * s} L${x - 70 * s},${y - 60 * s}Z" fill="${i % 2 ? "#3fae4f" : "#2d8a3e"}"/>
            <path d="M${x},${y - 270 * s} L${x + 52 * s},${y - 150 * s} L${x - 52 * s},${y - 150 * s}Z" fill="${i % 2 ? "#5fcf6a" : "#49c05a"}"/>
          </g>`).join("")}
      </g>
    </svg>`,

    // 20. fungo gigante
    fungus: () => `
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a3a"/><stop offset="1" stop-color="#1a2a1a"/></linearGradient>
        <linearGradient id="fsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a20"/><stop offset="1" stop-color="#2a1a0c"/></linearGradient>
        <clipPath id="fc"><circle cx="300" cy="300" r="280"/></clipPath>
      </defs>
      <g clip-path="url(#fc)">
        <rect width="600" height="290" fill="url(#fs)"/>
        ${[80, 180, 430, 530].map((x, i) => `<g><rect x="${x - 8}" y="120" width="16" height="170" fill="#3a2614"/><path d="M${x},${40 + i * 10} L${x + 50},200 L${x - 50},200Z" fill="#244a2a"/></g>`).join("")}
        <rect y="285" width="600" height="320" fill="url(#fsoil)"/>
        <g stroke="#ffd9a0" stroke-width="3" fill="none" opacity=".85" data-a="pulse:0.04:0.8:0" ${O("50% 0%")}>
          <path d="M300,300 C260,360 180,380 100,420 M300,300 C340,370 430,380 520,430 M300,300 C300,380 280,450 300,560 M200,370 C190,430 140,470 90,520 M410,375 C420,440 470,480 520,520 M300,440 C250,470 200,500 170,560 M300,440 C350,470 400,500 430,560"/>
        </g>
        ${[[300, 300], [200, 370], [410, 375], [300, 440], [100, 420], [520, 430]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffd9a0" data-a="pulse:0.6:${1 + i * 0.3}:${i}" ${O("50% 50%")}/>`).join("")}
        ${[[250, 292, 1], [310, 290, 1.3], [370, 294, 0.9]].map(([x, y, s], i) => `
          <g data-a="pulse:0.04:1:${i}" ${O("50% 100%")}>
            <rect x="${x - 10 * s}" y="${y - 60 * s}" width="${20 * s}" height="${60 * s}" rx="${8 * s}" fill="#f4e6c8"/>
            <path d="M${x - 50 * s},${y - 55 * s} C${x - 45 * s},${y - 110 * s} ${x + 45 * s},${y - 110 * s} ${x + 50 * s},${y - 55 * s}Z" fill="#d9822b"/>
            <circle cx="${x - 15 * s}" cy="${y - 80 * s}" r="${6 * s}" fill="#ffd9a0"/><circle cx="${x + 18 * s}" cy="${y - 75 * s}" r="${5 * s}" fill="#ffd9a0"/>
          </g>`).join("")}
      </g>
    </svg>`,
  });
})();
