function encodeSvg(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    svg.replace(/\s+/g, " ").trim()
  )}`;
}

function createWatchImages({
  id,
  brand,
  sku,
  dialColor,
  bezelColor = "#18181b",
  accentColor = "#e4e4e7",
  strapColor = "#9ca3af",
  caseShape = "round",
  style = "diver",
  caseSize = "40 mm",
  movement = "Automatic",
}) {
  const uid = `w${id || Math.floor(Math.random() * 9999)}`;
  const isSquare = caseShape === "square";
  const isOctagon = caseShape === "octagon";
  const isLeather =
    strapColor === "#78350f" ||
    strapColor === "#451a03" ||
    strapColor === "#27272a" ||
    strapColor === "#18181b";

  // 60-minute graduation ticks & bezel teeth for 3D realism
  const minuteTicks = Array.from({ length: 60 }, (_, i) => {
    const angle = i * 6;
    const isMajor = i % 5 === 0;
    const y1 = isMajor ? 58 : 59.5;
    const y2 = isMajor ? 63.5 : 62.2;
    const width = isMajor ? 1.4 : 0.65;
    const opacity = isMajor ? 0.85 : 0.42;
    return `<line x1="150" y1="${y1}" x2="150" y2="${y2}" stroke="${accentColor}" stroke-width="${width}" stroke-opacity="${opacity}" transform="rotate(${angle} 150 150)"/>`;
  }).join("");

  const bezelKnurling = Array.from({ length: 72 }, (_, i) => {
    const angle = i * 5;
    return `<rect x="148.2" y="42" width="3.6" height="4.5" rx="1" fill="url(#${uid}-steel)" stroke="#18181b" stroke-width="0.4" transform="rotate(${angle} 150 150)"/>`;
  }).join("");

  const diverBezelScale = Array.from({ length: 12 }, (_, i) => {
    if (i === 0) return "";
    const angle = i * 30;
    if (i % 3 === 0) {
      const num = i * 5;
      return `<g transform="rotate(${angle} 150 150)">
        <text x="150" y="54.5" text-anchor="middle" fill="#e4e4e7" font-family="system-ui, sans-serif" font-size="6.8" font-weight="800">${num}</text>
      </g>`;
    }
    return `<line x1="150" y1="47.5" x2="150" y2="54" stroke="#e4e4e7" stroke-width="1.5" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
  }).join("");

  const renderStrap3D = () => {
    if (isLeather) {
      return `
        <!-- Top Leather / Rubber Strap with 3D Padded Bolster & Stitching -->
        <g filter="url(#${uid}-drop)">
          <path d="M108 10 L192 10 L187 72 L113 72 Z" fill="${strapColor}" stroke="#09090b" stroke-width="1"/>
          <path d="M116 12 L184 12 L180 70 L120 70 Z" fill="url(#${uid}-strapSheen)" opacity="0.55"/>
          <line x1="115" y1="14" x2="118" y2="66" stroke="#d6d3d1" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
          <line x1="185" y1="14" x2="182" y2="66" stroke="#d6d3d1" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
          <rect x="111" y="24" width="78" height="8" rx="2" fill="${strapColor}" stroke="#09090b" stroke-width="0.9"/>
        </g>
        <!-- Bottom Leather / Rubber Strap -->
        <g filter="url(#${uid}-drop)">
          <path d="M113 228 L187 228 L192 290 L108 290 Z" fill="${strapColor}" stroke="#09090b" stroke-width="1"/>
          <path d="M120 230 L180 230 L184 288 L116 288 Z" fill="url(#${uid}-strapSheen)" opacity="0.55"/>
          <line x1="118" y1="234" x2="115" y2="286" stroke="#d6d3d1" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
          <line x1="182" y1="234" x2="185" y2="286" stroke="#d6d3d1" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
          <circle cx="150" cy="252" r="2.2" fill="#09090b" opacity="0.7"/>
          <circle cx="150" cy="266" r="2.2" fill="#09090b" opacity="0.7"/>
          <circle cx="150" cy="280" r="2.2" fill="#09090b" opacity="0.7"/>
        </g>
      `;
    }
    // 3D Articulated 3-Link Brushed Steel Bracelet
    const renderLinks = (yStart, count, taperDir) =>
      Array.from({ length: count }, (_, idx) => {
        const y = yStart + idx * 15;
        const inset = taperDir > 0 ? idx * 1.4 : (count - 1 - idx) * 1.4;
        const x = 107 + inset;
        const w = 86 - inset * 2;
        const sideW = w * 0.27;
        const centerW = w - sideW * 2 - 2;
        return `
          <g>
            <rect x="${x}" y="${y}" width="${sideW}" height="13.5" rx="2" fill="url(#${uid}-linkCyl)" stroke="#3f3f46" stroke-width="0.6"/>
            <rect x="${x + sideW + 1}" y="${y - 0.5}" width="${centerW}" height="14.5" rx="2.2" fill="url(#${uid}-centerLink)" stroke="#27272a" stroke-width="0.7"/>
            <rect x="${x + sideW + centerW + 2}" y="${y}" width="${sideW}" height="13.5" rx="2" fill="url(#${uid}-linkCyl)" stroke="#3f3f46" stroke-width="0.6"/>
          </g>
        `;
      }).join("");

    return `
      <g filter="url(#${uid}-drop)">
        ${renderLinks(10, 4, -1)}
        ${renderLinks(230, 4, 1)}
      </g>
    `;
  };

  const renderDialComplications = () => {
    if (style === "digital") {
      return `
        <!-- 3D Recessed Octagonal/Tactical Digital Module -->
        <polygon points="108,92 192,92 210,115 210,185 192,208 108,208 90,185 90,115" fill="#14181d" stroke="#374151" stroke-width="1.5"/>
        <rect x="103" y="106" width="94" height="44" rx="4" fill="#18221d" stroke="#4b5563" stroke-width="1.5"/>
        <rect x="106" y="109" width="88" height="38" rx="2.5" fill="url(#${uid}-lcdGrad)"/>
        <text x="112" y="120" fill="#86efac" font-family="monospace" font-size="6.8" font-weight="700" opacity="0.85">BARO 1013 hPa · SOLAR</text>
        <text x="150" y="140" text-anchor="middle" fill="#dcfce7" font-family="monospace" font-size="21" font-weight="800" letter-spacing="1.5">10:08:42</text>
        <!-- Sub-gauge & tactical telemetry -->
        <circle cx="122" cy="175" r="16" fill="#0f1317" stroke="#4b5563" stroke-width="1.4"/>
        <path d="M111 175 A11 11 0 1 1 133 175" fill="none" stroke="${accentColor}" stroke-width="2" stroke-dasharray="2.5 2"/>
        <line x1="122" y1="175" x2="129" y2="167" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="145" y="162" width="50" height="26" rx="3" fill="#0f1317" stroke="#374151" stroke-width="1.2"/>
        <text x="170" y="173" text-anchor="middle" fill="${accentColor}" font-family="monospace" font-size="7.5" font-weight="700">SAT · 27 NOV</text>
        <text x="170" y="183" text-anchor="middle" fill="#9ca3af" font-family="monospace" font-size="6.8">PWR RESERVE 100%</text>
      `;
    }

    if (style === "chrono") {
      return `
        <!-- 3D Recessed Subdials with Guilloche Rings -->
        <g filter="url(#${uid}-innerShadow)">
          <circle cx="116" cy="150" r="19" fill="url(#${uid}-subdial)" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="1"/>
          <circle cx="116" cy="150" r="15" fill="none" stroke="${accentColor}" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="1.5 1.5"/>
          <line x1="116" y1="150" x2="108" y2="139" stroke="${accentColor}" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="116" cy="150" r="2.2" fill="#e4e4e7"/>

          <circle cx="184" cy="150" r="19" fill="url(#${uid}-subdial)" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="1"/>
          <circle cx="184" cy="150" r="15" fill="none" stroke="${accentColor}" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="1.5 1.5"/>
          <line x1="184" y1="150" x2="195" y2="144" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="184" cy="150" r="2.2" fill="#e4e4e7"/>

          <circle cx="150" cy="182" r="18" fill="url(#${uid}-subdial)" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="1"/>
          <line x1="150" y1="182" x2="150" y2="169" stroke="${accentColor}" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="150" cy="182" r="2.2" fill="#e4e4e7"/>
        </g>
      `;
    }

    if (style === "diver") {
      return `
        <!-- Applied 3D Luminous Diver Plots & Cyclops Date Magnifier -->
        <g filter="url(#${uid}-handDrop)">
          <polygon points="150,87 142,103 158,103" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
          <rect x="146.5" y="196" width="7" height="16" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <rect x="88" y="146.5" width="16" height="7" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="179" cy="99" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="201" cy="121" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="201" cy="179" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="179" cy="201" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="121" cy="201" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="99" cy="179" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="99" cy="121" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="121" cy="99" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
        </g>
        <!-- Date Window + 3D Cyclops Bubble -->
        <rect x="187" y="143" width="19" height="14" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
        <text x="196.5" y="153.2" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800">28</text>
        <ellipse cx="196.5" cy="150" rx="13" ry="10" fill="url(#${uid}-glassGlare)" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.8"/>
      `;
    }

    // Dress / Field Automatic Applied Faceted Baton Indices + Date
    const batons = Array.from({ length: 12 }, (_, i) => {
      const angle = i * 30;
      if (i === 3) return "";
      const isDouble = i === 0;
      if (isDouble) {
        return `<g transform="rotate(${angle} 150 150)">
          <rect x="145.5" y="86" width="3.8" height="16" rx="1" fill="url(#${uid}-steel)" stroke="#27272a" stroke-width="0.6"/>
          <rect x="150.7" y="86" width="3.8" height="16" rx="1" fill="url(#${uid}-steel)" stroke="#27272a" stroke-width="0.6"/>
        </g>`;
      }
      return `<g transform="rotate(${angle} 150 150)">
        <rect x="147.8" y="86" width="4.4" height="15" rx="1" fill="url(#${uid}-steel)" stroke="#27272a" stroke-width="0.6"/>
      </g>`;
    }).join("");

    return `
      <!-- Subtle 3D Waffle / Sunray Texture Grid -->
      <circle cx="150" cy="150" r="46" fill="none" stroke="${accentColor}" stroke-opacity="0.14" stroke-width="0.7"/>
      <g filter="url(#${uid}-handDrop)">${batons}</g>
      <rect x="188" y="144" width="17" height="12" rx="1.5" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
      <text x="196.5" y="153" text-anchor="middle" fill="#111315" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800">28</text>
    `;
  };

  // VIEW 1: 3D Studio Front Render with Brushed Steel, Specular Highlights & Cast Shadows
  const frontView = encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <radialGradient id="${uid}-bg" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#e4e7ec" stop-opacity="0.35"/>
        </radialGradient>
        <radialGradient id="${uid}-plinth" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#09090b" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#09090b" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}-steel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="22%" stop-color="#cbd5e1"/>
          <stop offset="48%" stop-color="#f1f5f9"/>
          <stop offset="75%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="${uid}-caseFlank" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="40%" stop-color="#94a3b8"/>
          <stop offset="70%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="${uid}-linkCyl" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="50%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="${uid}-centerLink" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="${uid}-strapSheen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0.45"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.5"/>
        </linearGradient>
        <linearGradient id="${uid}-bezelGrad" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="${bezelColor}"/>
          <stop offset="35%" stop-color="${bezelColor}"/>
          <stop offset="52%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <radialGradient id="${uid}-dialSunray" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stop-color="${dialColor}" stop-opacity="0.88"/>
          <stop offset="55%" stop-color="${dialColor}"/>
          <stop offset="100%" stop-color="#09090b"/>
        </radialGradient>
        <radialGradient id="${uid}-subdial" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#09090b"/>
        </radialGradient>
        <linearGradient id="${uid}-lcdGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e2d24"/>
          <stop offset="100%" stop-color="#0d1512"/>
        </linearGradient>
        <linearGradient id="${uid}-glassGlare" x1="0%" y1="0%" x2="85%" y2="85%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46"/>
          <stop offset="35%" stop-color="#93c5fd" stop-opacity="0.16"/>
          <stop offset="60%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <filter id="${uid}-drop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#09090b" flood-opacity="0.28"/>
        </filter>
        <filter id="${uid}-handDrop" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1.8" dy="2.8" stdDeviation="1.4" flood-color="#000000" flood-opacity="0.55"/>
        </filter>
      </defs>

      <!-- 3D Studio Floor Plinth Shadow -->
      <ellipse cx="150" cy="285" rx="76" ry="10" fill="url(#${uid}-plinth)"/>

      ${renderStrap3D()}

      <!-- 3D Sculpted Metallic Lugs & Case Cushion -->
      <g filter="url(#${uid}-drop)">
        <path d="M95 72 L113 48 L187 48 L205 72 L205 228 L187 252 L113 252 L95 228 Z" fill="url(#${uid}-caseFlank)" stroke="#334155" stroke-width="1.2"/>
        <path d="M98 74 L115 51 L126 51 L106 82 Z" fill="#ffffff" opacity="0.45"/>
        <path d="M202 74 L185 51 L174 51 L194 82 Z" fill="#0f172a" opacity="0.28"/>

        <!-- 3D Crown Guards, Knurled Screw-Down Crown & Chronograph Pushers -->
        <path d="M242 132 L254 138 L254 162 L242 168 Z" fill="url(#${uid}-caseFlank)" stroke="#334155" stroke-width="1"/>
        <rect x="251" y="139" width="11" height="22" rx="2.5" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="1"/>
        <line x1="253" y1="143" x2="260" y2="143" stroke="#334155" stroke-width="1"/>
        <line x1="253" y1="147" x2="260" y2="147" stroke="#334155" stroke-width="1"/>
        <line x1="253" y1="151" x2="260" y2="151" stroke="#334155" stroke-width="1"/>
        <line x1="253" y1="155" x2="260" y2="155" stroke="#334155" stroke-width="1"/>
        ${
          style === "chrono"
            ? `<rect x="242" y="98" width="12" height="16" rx="2" transform="rotate(-18 246 106)" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="1"/>
               <rect x="242" y="186" width="12" height="16" rx="2" transform="rotate(18 246 194)" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="1"/>`
            : ""
        }

        ${
          isSquare
            ? `<!-- 3D Square Monaco Racing Case -->
               <rect x="56" y="56" width="188" height="188" rx="24" fill="url(#${uid}-steel)" stroke="#334155" stroke-width="1.8"/>
               <rect x="66" y="66" width="168" height="168" rx="18" fill="url(#${uid}-bezelGrad)" stroke="#475569" stroke-width="1.2"/>
               <rect x="76" y="76" width="148" height="148" rx="12" fill="url(#${uid}-dialSunray)" stroke="#1e293b" stroke-width="1.5"/>`
            : isOctagon
            ? `<!-- 3D Octagonal Royal/Oak G-Steel Bezel with 8 Hex Screws -->
               <polygon points="104,46 196,46 254,104 254,196 196,254 104,254 46,196 46,104" fill="url(#${uid}-steel)" stroke="#334155" stroke-width="1.8"/>
               <polygon points="109,54 191,54 246,109 246,191 191,246 109,246 54,191 54,109" fill="url(#${uid}-bezelGrad)" stroke="#475569" stroke-width="1.2"/>
               <circle cx="114" cy="64" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="186" cy="64" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="236" cy="114" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="236" cy="186" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="186" cy="236" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="114" cy="236" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="64" cy="186" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="64" cy="114" r="3.4" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="0.8"/>
               <circle cx="150" cy="150" r="80" fill="url(#${uid}-dialSunray)" stroke="#1e293b" stroke-width="2"/>`
            : `<!-- 3D Round Fluted/Knurled Outer Case & Ceramic Bezel -->
               ${bezelKnurling}
               <circle cx="150" cy="150" r="106" fill="url(#${uid}-steel)" stroke="#334155" stroke-width="1.5"/>
               <circle cx="150" cy="150" r="101" fill="url(#${uid}-bezelGrad)" stroke="#475569" stroke-width="1.2"/>
               ${
                 style === "diver"
                   ? `<polygon points="150,45 144,55 156,55" fill="#e2e8f0"/>
                      <circle cx="150" cy="51.5" r="2.6" fill="#86efac" stroke="#0f172a" stroke-width="0.7"/>
                      ${diverBezelScale}`
                   : ""
               }
               <!-- Deep 3D Inner Rehaut Chapter Ring -->
               <circle cx="150" cy="150" r="84" fill="#09090b"/>
               <circle cx="150" cy="150" r="81" fill="url(#${uid}-dialSunray)" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1.2"/>`
        }
      </g>

      <!-- Dial Sunburst Dynamic Light Cone -->
      <path d="M150 150 L92 78 A78 78 0 0 1 162 72 Z" fill="#ffffff" opacity="0.09"/>
      <path d="M150 150 L208 222 A78 78 0 0 1 138 228 Z" fill="#ffffff" opacity="0.07"/>

      <!-- 60-Minute Precision Track -->
      ${style !== "digital" ? minuteTicks : ""}

      <!-- Brand Crest & Dial Typography -->
      <text x="150" y="116" text-anchor="middle" fill="${accentColor}" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" letter-spacing="2.4">${brand.toUpperCase()}</text>
      <text x="150" y="125.5" text-anchor="middle" fill="${accentColor}" fill-opacity="0.72" font-family="system-ui, sans-serif" font-size="5.5" font-weight="600" letter-spacing="1.4">${movement.toUpperCase()}</text>

      ${renderDialComplications()}

      ${
        style !== "digital"
          ? `<!-- 3D Faceted Hands with Real Cast Drop Shadow -->
             <g filter="url(#${uid}-handDrop)">
               <!-- Hour Hand (Split-Bevel 3D Sword/Mercedes) -->
               <g transform="rotate(-58 150 150)">
                 <polygon points="146.5,158 147.5,103 150,95 150,158" fill="#ffffff"/>
                 <polygon points="150,158 150,95 152.5,103 153.5,158" fill="#94a3b8"/>
                 <rect x="148.6" y="106" width="2.8" height="26" rx="1" fill="#dcfce7"/>
               </g>
               <!-- Minute Hand (Split-Bevel 3D) -->
               <g transform="rotate(52 150 150)">
                 <polygon points="147.2,162 148.2,80 150,71 150,162" fill="#ffffff"/>
                 <polygon points="150,162 150,71 151.8,80 152.8,162" fill="#94a3b8"/>
                 <rect x="148.9" y="84" width="2.2" height="44" rx="1" fill="#dcfce7"/>
               </g>
               <!-- Seconds Hand with Counterweight -->
               <g transform="rotate(168 150 150)">
                 <line x1="150" y1="172" x2="150" y2="73" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/>
                 <circle cx="150" cy="96" r="2.6" fill="#dcfce7" stroke="#ef4444" stroke-width="1.2"/>
                 <circle cx="150" cy="150" r="5" fill="url(#${uid}-steel)" stroke="#1e293b" stroke-width="1"/>
                 <circle cx="150" cy="150" r="1.8" fill="#0f172a"/>
               </g>
             </g>`
          : ""
      }

      <!-- 3D Domed Sapphire Anti-Reflective Specular Glare -->
      <path d="M84 114 A76 76 0 0 1 206 98 A68 62 0 0 0 88 134 Z" fill="url(#${uid}-glassGlare)" pointer-events="none"/>
    </svg>
  `);

  // VIEW 2: 3D Isometric 35° Perspective Studio View (Shows 3D Case Thickness, Lugs, Domed Sapphire & Crown)
  const perspectiveView = encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="${uid}-isoSteel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="35%" stop-color="#cbd5e1"/>
          <stop offset="70%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="${uid}-isoSide" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="30%" stop-color="#e2e8f0"/>
          <stop offset="65%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
        <radialGradient id="${uid}-isoDial" cx="38%" cy="38%" r="68%">
          <stop offset="0%" stop-color="${dialColor}"/>
          <stop offset="100%" stop-color="#09090b"/>
        </radialGradient>
        <radialGradient id="${uid}-isoShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#09090b" stop-opacity="0.45"/>
          <stop offset="70%" stop-color="#09090b" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
        </radialGradient>
        <filter id="${uid}-isoBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="10" dy="14" stdDeviation="8" flood-color="#09090b" flood-opacity="0.32"/>
        </filter>
      </defs>

      <!-- 3D Pedestal Shadow -->
      <ellipse cx="154" cy="246" rx="108" ry="22" fill="url(#${uid}-isoShadow)"/>

      <!-- 3D Angled Watch Assembly in Isometric 35° Perspective -->
      <g filter="url(#${uid}-isoBlur)">
        <!-- Left & Right Bracelet / Strap Draping in 3D -->
        <path d="M36 164 L96 122 L124 148 L56 196 Z" fill="${
          isLeather ? strapColor : `url(#${uid}-isoSide)`
        }" stroke="#1e293b" stroke-width="1.2"/>
        <path d="M188 128 L264 166 L244 198 L168 156 Z" fill="${
          isLeather ? strapColor : `url(#${uid}-isoSide)`
        }" stroke="#1e293b" stroke-width="1.2"/>

        <!-- Extruded 3D Case Flank (Shows Real 12mm Horological Case Thickness) -->
        <path d="M66 136 C66 175, 234 175, 234 136 L234 156 C234 196, 66 196, 66 156 Z" fill="url(#${uid}-isoSide)" stroke="#334155" stroke-width="1.2"/>

        <!-- 3D Screw-Down Crown & Pushers on Case Flank -->
        <ellipse cx="216" cy="172" rx="11" ry="15" fill="url(#${uid}-isoSteel)" stroke="#1e293b" stroke-width="1.2"/>
        <ellipse cx="220" cy="173" rx="7" ry="11" fill="#64748b" stroke="#1e293b" stroke-width="1"/>

        <!-- 3D Bezel Rim & Insert Tilted Plane -->
        <ellipse cx="150" cy="134" rx="84" ry="54" fill="url(#${uid}-isoSteel)" stroke="#334155" stroke-width="1.5"/>
        <ellipse cx="150" cy="131" rx="78" ry="49" fill="${bezelColor}" stroke="#475569" stroke-width="1.2"/>

        <!-- Recessed 3D Dial Plane -->
        <ellipse cx="150" cy="131" rx="64" ry="39" fill="#09090b"/>
        <ellipse cx="150" cy="133" rx="62" ry="37" fill="url(#${uid}-isoDial)" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1"/>

        <!-- Perspective Dial Markers & Hands -->
        <text x="150" y="116" text-anchor="middle" fill="${accentColor}" font-family="system-ui, sans-serif" font-size="8.2" font-weight="800" letter-spacing="2">${brand.toUpperCase()}</text>
        <line x1="150" y1="98" x2="150" y2="104" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
        <line x1="150" y1="158" x2="150" y2="164" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
        <line x1="94" y1="133" x2="102" y2="133" stroke="${accentColor}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="198" y1="133" x2="206" y2="133" stroke="${accentColor}" stroke-width="2.5" stroke-linecap="round"/>

        <!-- 3D Hands Elevated Above Dial -->
        <line x1="150" y1="133" x2="124" y2="117" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
        <line x1="150" y1="133" x2="184" y2="114" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
        <line x1="150" y1="139" x2="162" y2="102" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="150" cy="133" rx="4.5" ry="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1"/>

        <!-- Domed Box-Form Sapphire Crystal 3D Arch -->
        <path d="M88 128 C96 86, 204 86, 212 128 C194 102, 106 102, 88 128 Z" fill="#ffffff" opacity="0.28"/>
      </g>

      <!-- Technical Spec Caption -->
      <text x="150" y="274" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="8.5" font-weight="700" letter-spacing="1.4">3D CASE PROFILE · ${caseSize.toUpperCase()} · ${sku}</text>
    </svg>
  `);

  // VIEW 3: 3D Exhibition Calibre Movement & Super-LumiNova Night Chamber
  const movementLumeView = encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <radialGradient id="${uid}-lumeBg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#131822"/>
          <stop offset="100%" stop-color="#07090d"/>
        </radialGradient>
        <radialGradient id="${uid}-lumeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.24"/>
          <stop offset="65%" stop-color="#22c55e" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}-rotorGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="45%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
        <filter id="${uid}-neon" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="14" y="14" width="272" height="272" rx="14" fill="url(#${uid}-lumeBg)" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="150" cy="146" r="110" fill="url(#${uid}-lumeGlow)"/>

      <!-- Outer Case Ring in Dark Chamber -->
      <circle cx="150" cy="146" r="96" fill="#0f141c" stroke="#334155" stroke-width="2.2"/>
      <circle cx="150" cy="146" r="82" fill="#090c10" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Half-Cutaway Mechanical Calibre Bridges, Balance Wheel & Ruby Jewels -->
      <path d="M150 64 A82 82 0 0 1 232 146 L150 146 Z" fill="#1e293b" opacity="0.65" stroke="#475569" stroke-width="1"/>
      <circle cx="182" cy="112" r="18" fill="none" stroke="url(#${uid}-rotorGold)" stroke-width="2.2" stroke-dasharray="4 2"/>
      <circle cx="182" cy="112" r="4.5" fill="#e11d48" stroke="#fef08a" stroke-width="1"/>
      <circle cx="164" cy="96" r="3" fill="#e11d48"/>
      <circle cx="204" cy="130" r="3" fill="#e11d48"/>

      <!-- Super-LumiNova BGW9 / Chromalight 3D Glowing Indices & Hands -->
      <g filter="url(#${uid}-neon)">
        <polygon points="150,72 143,86 157,86" fill="#38bdf8"/>
        <rect x="146.5" y="206" width="7" height="14" rx="1.5" fill="#38bdf8"/>
        <rect x="76" y="142.5" width="14" height="7" rx="1.5" fill="#38bdf8"/>
        <rect x="210" y="142.5" width="14" height="7" rx="1.5" fill="#38bdf8"/>
        <circle cx="185" cy="85" r="4.5" fill="#4ade80"/>
        <circle cx="211" cy="111" r="4.5" fill="#4ade80"/>
        <circle cx="211" cy="181" r="4.5" fill="#4ade80"/>
        <circle cx="185" cy="207" r="4.5" fill="#4ade80"/>
        <circle cx="115" cy="207" r="4.5" fill="#4ade80"/>
        <circle cx="89" cy="181" r="4.5" fill="#4ade80"/>
        <circle cx="89" cy="111" r="4.5" fill="#4ade80"/>
        <circle cx="115" cy="85" r="4.5" fill="#4ade80"/>

        <line x1="150" y1="146" x2="116" y2="122" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
        <line x1="150" y1="146" x2="196" y2="112" stroke="#4ade80" stroke-width="3.8" stroke-linecap="round"/>
        <circle cx="150" cy="146" r="5" fill="#38bdf8"/>
      </g>

      <text x="150" y="264" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="8" font-weight="700" letter-spacing="1.4">CHROMALIGHT LUME &amp; ${movement.toUpperCase()}</text>
    </svg>
  `);

  return [frontView, perspectiveView, movementLumeView];
}

function buildWatch({
  id,
  sku,
  brand,
  title,
  category,
  movement,
  caseSize,
  waterResistance,
  crystal,
  price,
  discountPercentage = 0,
  stock,
  rating,
  dialColor,
  bezelColor,
  accentColor,
  strapColor,
  caseShape,
  style,
  description,
  reviews,
}) {
  const images = createWatchImages({
    id,
    brand,
    sku,
    dialColor,
    bezelColor,
    accentColor,
    strapColor,
    caseShape,
    style,
    caseSize,
    movement,
  });

  return {
    id,
    sku,
    brand,
    title,
    category,
    movement,
    caseSize,
    waterResistance,
    crystal,
    price,
    discountPercentage,
    stock,
    rating,
    thumbnail: images[0],
    images,
    description,
    reviews,
  };
}

export const products = [
  buildWatch({
    id: 101,
    sku: "IC-SUB-126",
    brand: "Rolex",
    title: "Rolex Submariner Date 126610LN",
    category: "Diver",
    movement: "Automatic Calibre 3235",
    caseSize: "41 mm",
    waterResistance: "300 m",
    crystal: "Sapphire Anti-Reflective",
    price: 11850,
    discountPercentage: 0,
    stock: 2,
    rating: 4.9,
    dialColor: "#111315",
    bezelColor: "#18181b",
    accentColor: "#f4f4f5",
    strapColor: "#cbd5e1",
    style: "diver",
    description:
      "Referensi selam Oystersteel 904L berdiameter 41 mm dengan insert bezel keramik Cerachrom 120-klik searah, pegas rambut Parachrom biru, dan cadangan daya 70 jam.",
    reviews: [
      {
        reviewerName: "Hendra Wijaya",
        rating: 5,
        comment:
          "Klik bezel 120-nya terasa rapat tanpa celah balik. Glidelock di clasp sangat membantu saat cuaca Jakarta siang hari.",
        date: "2026-10-14",
      },
    ],
  }),
  buildWatch({
    id: 102,
    sku: "IC-SPD-310",
    brand: "Omega",
    title: "Omega Speedmaster Moonwatch Professional",
    category: "Chronograph",
    movement: "Manual Winding Co-Axial 3861",
    caseSize: "42 mm",
    waterResistance: "50 m",
    crystal: "Sapphire Box-Form",
    price: 7200,
    discountPercentage: 8,
    stock: 4,
    rating: 4.9,
    dialColor: "#14161a",
    bezelColor: "#1e2024",
    accentColor: "#f4f4f5",
    strapColor: "#94a3b8",
    style: "chrono",
    description:
      "Kronograf putar manual Co-Axial Master Chronometer tahan medan magnet 15.000 Gauss dengan step-dial, bezel dot-over-ninety, dan bracelet 5-link menyempit.",
    reviews: [
      {
        reviewerName: "Raka Pratama",
        rating: 5,
        comment:
          "Taktil tombol pusher kronografnya halus tapi tegas. Bracelet versi 3861 ini jatuh jauh lebih nyaman di pergelangan 16,5 cm.",
        date: "2026-10-22",
      },
    ],
  }),
  buildWatch({
    id: 103,
    sku: "IC-PRX-80",
    brand: "Tissot",
    title: "Tissot PRX Powermatic 80 Ice Blue",
    category: "Automatic",
    movement: "Powermatic 80 Nivachron",
    caseSize: "40 mm",
    waterResistance: "100 m",
    crystal: "Sapphire Scratch-Resistant",
    price: 725,
    discountPercentage: 12,
    stock: 11,
    rating: 4.8,
    dialColor: "#7dd3fc",
    bezelColor: "#cbd5e1",
    accentColor: "#0f172a",
    strapColor: "#cbd5e1",
    style: "dress",
    description:
      "Casing tonneau tipis 10,9 mm dengan rantai terintegrasi brushed satin, dial tapisserie waffle biru es, dan cadangan daya 80 jam.",
    reviews: [
      {
        reviewerName: "Dimas Nugroho",
        rating: 5,
        comment:
          "Finishing chamfer pada tiap keping rantainya menangkap cahaya lampu ruangan dengan rapi. Masuk mulus di bawah lengan kemeja.",
        date: "2026-11-01",
      },
    ],
  }),
  buildWatch({
    id: 104,
    sku: "IC-ALP-121",
    brand: "Seiko",
    title: "Seiko Prospex Alpinist SPB121",
    category: "Automatic",
    movement: "Automatic Calibre 6R35",
    caseSize: "39.5 mm",
    waterResistance: "200 m",
    crystal: "Sapphire + Cyclops",
    price: 680,
    discountPercentage: 10,
    stock: 9,
    rating: 4.8,
    dialColor: "#14532d",
    bezelColor: "#cbd5e1",
    accentColor: "#fde68a",
    strapColor: "#78350f",
    style: "dress",
    description:
      "Jam pendaki gunung klasik Jepang dengan dial hijau sunburst, indeks angka emas, ring kompas internal lewat crown pukul 4, dan ketahanan air 200 meter.",
    reviews: [
      {
        reviewerName: "Bagas Santoso",
        rating: 5,
        comment:
          "Hijau dial-nya berubah dari gelap ke zamrud terang saat kena sinar matahari pagi. Ukuran 39,5 mm sangat proporsional.",
        date: "2026-11-05",
      },
    ],
  }),
  buildWatch({
    id: 105,
    sku: "IC-BB58-01",
    brand: "Tudor",
    title: "Tudor Black Bay 58 Navy Blue",
    category: "Diver",
    movement: "Manufacture Calibre MT5402",
    caseSize: "39 mm",
    waterResistance: "200 m",
    crystal: "Domed Sapphire",
    price: 3950,
    discountPercentage: 6,
    stock: 3,
    rating: 4.9,
    dialColor: "#1e3a5f",
    bezelColor: "#172554",
    accentColor: "#f8fafc",
    strapColor: "#94a3b8",
    style: "diver",
    description:
      "Diver 39 mm dengan tebal hanya 11,9 mm dan lug-to-lug 47,8 mm. Menggunakan kaliber in-house MT5402 bersertifikasi COSC dan jarum Snowflake.",
  }),
  buildWatch({
    id: 106,
    sku: "IC-MON-11",
    brand: "TAG Heuer",
    title: "TAG Heuer Monaco Calibre 11",
    category: "Chronograph",
    movement: "Automatic Calibre 11",
    caseSize: "39 mm",
    waterResistance: "100 m",
    crystal: "Beveled Sapphire",
    price: 6950,
    discountPercentage: 0,
    stock: 0,
    rating: 4.7,
    dialColor: "#1d4ed8",
    bezelColor: "#d4d4d8",
    accentColor: "#ffffff",
    strapColor: "#18181b",
    caseShape: "square",
    style: "chrono",
    description:
      "Kronograf persegi tahan air pertama di dunia sejak 1969 dengan crown di sisi kiri, kristal safir bevel tinggi, dan tali kulit perforasi balap.",
  }),
  buildWatch({
    id: 107,
    sku: "IC-KFM-38",
    brand: "Hamilton",
    title: "Hamilton Khaki Field Murph 38",
    category: "Automatic",
    movement: "Automatic H-10 (80h)",
    caseSize: "38 mm",
    waterResistance: "100 m",
    crystal: "Sapphire Anti-Reflective",
    price: 895,
    discountPercentage: 5,
    stock: 7,
    rating: 4.8,
    dialColor: "#18181b",
    bezelColor: "#cbd5e1",
    accentColor: "#fef3c7",
    strapColor: "#27272a",
    style: "dress",
    description:
      "Versi kompak 38 mm dengan lug-to-lug 44,7 mm yang diminta komunitas horologi, jarum katedral Super-LumiNova krem, dan mesin H-10 80 jam.",
  }),
  buildWatch({
    id: 108,
    sku: "IC-OAK-2100",
    brand: "Casio",
    title: "Casio G-Shock GM-2100 Metal Covered",
    category: "Sport & Digital",
    movement: "Quartz Module 5611",
    caseSize: "44.4 mm",
    waterResistance: "200 m",
    crystal: "Mineral Glass",
    price: 210,
    discountPercentage: 15,
    stock: 18,
    rating: 4.7,
    dialColor: "#1f2937",
    bezelColor: "#9ca3af",
    accentColor: "#f3f4f6",
    strapColor: "#27272a",
    caseShape: "octagon",
    style: "digital",
    description:
      "Bezel baja tempa oktagonal dengan finishing hairline melingkar di atas sasis tahan guncangan, tebal hanya 11,8 mm dengan lampu ganda Super Illuminator.",
  }),
  buildWatch({
    id: 109,
    sku: "IC-PRM-200",
    brand: "Citizen",
    title: "Citizen Promaster Diver Eco-Drive",
    category: "Diver",
    movement: "Eco-Drive Solar E168",
    caseSize: "44 mm",
    waterResistance: "200 m",
    crystal: "Anti-Reflective Mineral",
    price: 340,
    discountPercentage: 14,
    stock: 5,
    rating: 4.6,
    dialColor: "#0f172a",
    bezelColor: "#0f4c81",
    accentColor: "#f8fafc",
    strapColor: "#18181b",
    style: "diver",
    description:
      "Jam selam bersertifikasi ISO 6425 dengan sel surya Eco-Drive yang mampu bertahan 6 bulan dalam gelap total setelah terisi penuh.",
  }),
  buildWatch({
    id: 110,
    sku: "IC-BAM-07",
    brand: "Orient",
    title: "Orient Bambino 38 Version 7 Cream",
    category: "Automatic",
    movement: "Automatic Calibre F6724",
    caseSize: "38 mm",
    waterResistance: "30 m",
    crystal: "Domed Mineral",
    price: 265,
    discountPercentage: 10,
    stock: 14,
    rating: 4.7,
    dialColor: "#f5f5f4",
    bezelColor: "#d4d4d8",
    accentColor: "#18181b",
    strapColor: "#451a03",
    style: "dress",
    description:
      "Dress watch otomatis buatan in-house dengan dial melengkung krem hangat, kristal cembung bergaya tahun 1960-an, serta fitur hand-winding & hacking.",
  }),
  buildWatch({
    id: 111,
    sku: "IC-PR5-16",
    brand: "Tissot",
    title: "Tissot PR516 Chronograph Quartz",
    category: "Chronograph",
    movement: "Swiss Quartz G10.212",
    caseSize: "40 mm",
    waterResistance: "100 m",
    crystal: "Sapphire Anti-Reflective",
    price: 545,
    discountPercentage: 7,
    stock: 6,
    rating: 4.6,
    dialColor: "#f8fafc",
    bezelColor: "#18181b",
    accentColor: "#111315",
    strapColor: "#9ca3af",
    style: "chrono",
    description:
      "Kronograf panda dial putih-hitam terinspirasi seri balap PR516 tahun 1970 dengan skala tachymeter berlapis Super-LumiNova di balik ring bezel mineral.",
  }),
  buildWatch({
    id: 112,
    sku: "IC-FNX-7P",
    brand: "Garmin",
    title: "Garmin Fenix 7 Pro Solar Titanium",
    category: "Sport & Digital",
    movement: "Multi-Band GPS & Solar",
    caseSize: "47 mm",
    waterResistance: "100 m",
    crystal: "Power Sapphire",
    price: 799,
    discountPercentage: 0,
    stock: 4,
    rating: 4.9,
    dialColor: "#111827",
    bezelColor: "#4b5563",
    accentColor: "#38bdf8",
    strapColor: "#374151",
    style: "digital",
    description:
      "Instrumen navigasi lapangan berbezel titanium Grade-5 dengan lensa safir surya Power Sapphire, penerima GNSS multi-band, dan senter strobo fisik di atas lug pukul 12.",
  }),
];
