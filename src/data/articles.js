function encodeSvg(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    svg.replace(/\s+/g, " ").trim()
  )}`;
}

// 1. 3D Ergonomics & Lug-to-Lug Caliper Studio Visual
const ergonomy3DImage = encodeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs>
      <radialGradient id="a1-bg" cx="50%" cy="44%" r="65%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="70%" stop-color="#e5e7eb"/>
        <stop offset="100%" stop-color="#d4d4d8"/>
      </radialGradient>
      <radialGradient id="a1-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#09090b" stop-opacity="0.38"/>
        <stop offset="65%" stop-color="#09090b" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="a1-steel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="28%" stop-color="#cbd5e1"/>
        <stop offset="56%" stop-color="#f1f5f9"/>
        <stop offset="82%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <linearGradient id="a1-flank" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="26%" stop-color="#e2e8f0"/>
        <stop offset="64%" stop-color="#64748b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <radialGradient id="a1-dial" cx="38%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#273954"/>
        <stop offset="55%" stop-color="#142238"/>
        <stop offset="100%" stop-color="#090d16"/>
      </radialGradient>
      <linearGradient id="a1-glass" x1="0%" y1="0%" x2="85%" y2="85%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.5"/>
        <stop offset="45%" stop-color="#93c5fd" stop-opacity="0.15"/>
        <stop offset="70%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="a1-drop" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="8" dy="14" stdDeviation="9" flood-color="#09090b" flood-opacity="0.32"/>
      </filter>
    </defs>

    <rect width="640" height="380" fill="url(#a1-bg)"/>
    <!-- Subtle drafting grid -->
    <g stroke="#94a3b8" stroke-opacity="0.22" stroke-width="1">
      <line x1="0" y1="95" x2="640" y2="95"/>
      <line x1="0" y1="190" x2="640" y2="190"/>
      <line x1="0" y1="285" x2="640" y2="285"/>
      <line x1="160" y1="0" x2="160" y2="380"/>
      <line x1="320" y1="0" x2="320" y2="380"/>
      <line x1="480" y1="0" x2="480" y2="380"/>
    </g>

    <!-- Studio Plinth Shadow -->
    <ellipse cx="325" cy="296" rx="195" ry="34" fill="url(#a1-shadow)"/>

    <!-- 3D Precision Steel Vernier Caliper Jaw Beneath Watch -->
    <g filter="url(#a1-drop)">
      <rect x="82" y="250" width="476" height="20" rx="2" fill="url(#a1-steel)" stroke="#334155" stroke-width="1.2"/>
      <path d="M138 250 L138 192 L152 214 L152 250 Z" fill="url(#a1-flank)" stroke="#334155" stroke-width="1"/>
      <path d="M502 250 L502 192 L488 214 L488 250 Z" fill="url(#a1-flank)" stroke="#334155" stroke-width="1"/>
      <!-- Millimeter caliper scale ticks -->
      <line x1="160" y1="250" x2="160" y2="262" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="200" y1="250" x2="200" y2="258" stroke="#1e293b" stroke-width="1"/>
      <line x1="240" y1="250" x2="240" y2="262" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="280" y1="250" x2="280" y2="258" stroke="#1e293b" stroke-width="1"/>
      <line x1="320" y1="250" x2="320" y2="262" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="360" y1="250" x2="360" y2="258" stroke="#1e293b" stroke-width="1"/>
      <line x1="400" y1="250" x2="400" y2="262" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="440" y1="250" x2="440" y2="258" stroke="#1e293b" stroke-width="1"/>
      <line x1="480" y1="250" x2="480" y2="262" stroke="#1e293b" stroke-width="1.2"/>
    </g>

    <!-- 3D Isometric Curved-Lug 39mm Field/Diver Watch -->
    <g filter="url(#a1-drop)">
      <!-- Left & Right Draping Bracelet -->
      <path d="M168 188 L216 142 L248 164 L196 218 Z" fill="url(#a1-flank)" stroke="#1e293b" stroke-width="1.2"/>
      <path d="M392 142 L472 192 L444 222 L370 168 Z" fill="url(#a1-flank)" stroke="#1e293b" stroke-width="1.2"/>

      <!-- 3D Extruded Curved Case Flank (11.9mm slim profile) -->
      <path d="M198 158 C198 214, 442 214, 442 158 L442 184 C442 240, 198 240, 198 184 Z" fill="url(#a1-flank)" stroke="#334155" stroke-width="1.3"/>
      <!-- Downward-curving chamfered 3D lugs -->
      <path d="M188 162 L215 130 L232 142 L202 184 Z" fill="url(#a1-steel)" stroke="#334155" stroke-width="1"/>
      <path d="M452 162 L425 130 L408 142 L438 184 Z" fill="url(#a1-steel)" stroke="#334155" stroke-width="1"/>

      <!-- 3D Knurled Crown -->
      <ellipse cx="424" cy="196" rx="14" ry="18" fill="url(#a1-steel)" stroke="#1e293b" stroke-width="1.2"/>
      <ellipse cx="429" cy="197" rx="9" ry="13" fill="#64748b" stroke="#1e293b" stroke-width="1"/>

      <!-- Tilted 3D Bezel & Dial -->
      <ellipse cx="320" cy="148" rx="118" ry="74" fill="url(#a1-steel)" stroke="#334155" stroke-width="1.5"/>
      <ellipse cx="320" cy="144" rx="108" ry="67" fill="#172554" stroke="#475569" stroke-width="1.2"/>
      <ellipse cx="320" cy="146" rx="88" ry="53" fill="url(#a1-dial)" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="1.2"/>

      <!-- Applied Indices & 3D Hands -->
      <polygon points="320,99 313,110 327,110" fill="#f8fafc"/>
      <rect x="317" y="185" width="6" height="10" rx="1" fill="#f8fafc"/>
      <rect x="242" y="143" width="12" height="5" rx="1" fill="#f8fafc"/>
      <rect x="386" y="143" width="12" height="5" rx="1" fill="#f8fafc"/>

      <line x1="320" y1="146" x2="282" y2="126" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="320" y1="146" x2="374" y2="119" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
      <line x1="320" y1="154" x2="340" y2="108" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="320" cy="146" rx="6" ry="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1"/>

      <!-- Domed Sapphire Glare -->
      <path d="M236 140 C248 84, 392 84, 404 140 C376 108, 264 108, 236 140 Z" fill="url(#a1-glass)"/>
    </g>

    <!-- Engineering Dimension Callouts -->
    <g fill="#0f4c81" font-family="monospace" font-size="11" font-weight="700">
      <line x1="152" y1="62" x2="488" y2="62" stroke="#0f4c81" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="152" y1="54" x2="152" y2="180" stroke="#0f4c81" stroke-opacity="0.45" stroke-width="1"/>
      <line x1="488" y1="54" x2="488" y2="180" stroke="#0f4c81" stroke-opacity="0.45" stroke-width="1"/>
      <rect x="236" y="49" width="168" height="24" rx="2" fill="#f8fafc" stroke="#0f4c81" stroke-width="1"/>
      <text x="320" y="65" text-anchor="middle">LUG-TO-LUG: 47.8 MM</text>

      <rect x="242" y="328" width="156" height="24" rx="2" fill="#111315"/>
      <text x="320" y="344" text-anchor="middle" fill="#f8fafc">CASE 39 MM · TEBAL 11.9 MM</text>
    </g>
  </svg>
`);

// 2. 3D Mechanical Calibre Cutaway & Silicon Hairspring Visual
const calibre3DImage = encodeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs>
      <radialGradient id="a2-bg" cx="50%" cy="48%" r="65%">
        <stop offset="0%" stop-color="#1e2430"/>
        <stop offset="100%" stop-color="#090b10"/>
      </radialGradient>
      <linearGradient id="a2-plate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f1f5f9"/>
        <stop offset="35%" stop-color="#94a3b8"/>
        <stop offset="68%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </linearGradient>
      <linearGradient id="a2-bridge" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="50%" stop-color="#94a3b8"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
      <linearGradient id="a2-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef3c7"/>
        <stop offset="45%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>
      <radialGradient id="a2-ruby" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="55%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#881337"/>
      </radialGradient>
      <filter id="a2-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="a2-drop" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="4" dy="10" stdDeviation="8" flood-color="#000000" flood-opacity="0.6"/>
      </filter>
    </defs>

    <rect width="640" height="380" fill="url(#a2-bg)"/>

    <!-- Translucent Magnetic Flux Lines Deflected Around Calibre -->
    <g fill="none" stroke="#38bdf8" stroke-opacity="0.22" stroke-width="1.4" stroke-dasharray="6 4">
      <path d="M40 90 C180 90, 210 42, 320 42 C430 42, 460 90, 600 90"/>
      <path d="M40 290 C180 290, 210 338, 320 338 C430 338, 460 290, 600 290"/>
      <path d="M40 135 C150 135, 175 68, 320 68 C465 68, 490 135, 600 135"/>
      <path d="M40 245 C150 245, 175 312, 320 312 C465 312, 490 245, 600 245"/>
    </g>

    <!-- 3D Exhibition Calibre Mainplate -->
    <g filter="url(#a2-drop)">
      <ellipse cx="320" cy="196" rx="158" ry="126" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
      <ellipse cx="320" cy="186" rx="152" ry="118" fill="url(#a2-plate)" stroke="#334155" stroke-width="1.5"/>
      <ellipse cx="320" cy="186" rx="132" ry="102" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>

      <!-- Cotes de Geneve Brushed Rhodium Bridges -->
      <path d="M196 172 A124 96 0 0 1 384 102 L348 184 L208 206 Z" fill="url(#a2-bridge)" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="215" y1="158" x2="365" y2="122" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1"/>
      <line x1="212" y1="170" x2="358" y2="136" stroke="#ffffff" stroke-opacity="0.24" stroke-width="1"/>
      <line x1="210" y1="182" x2="352" y2="150" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1"/>

      <!-- 3D Gear Train Brass Wheels -->
      <circle cx="256" cy="218" r="34" fill="none" stroke="url(#a2-gold)" stroke-width="6"/>
      <circle cx="256" cy="218" r="24" fill="none" stroke="url(#a2-gold)" stroke-width="2"/>
      <line x1="226" y1="218" x2="286" y2="218" stroke="url(#a2-gold)" stroke-width="3"/>
      <line x1="256" y1="188" x2="256" y2="248" stroke="url(#a2-gold)" stroke-width="3"/>
      <circle cx="256" cy="218" r="7" fill="url(#a2-ruby)" stroke="#fef08a" stroke-width="1.5"/>

      <!-- Balance Wheel & Glowing Non-Magnetic Si14 / Parachrom Blue Hairspring -->
      <g filter="url(#a2-glow)">
        <ellipse cx="386" cy="196" rx="58" ry="44" fill="none" stroke="url(#a2-gold)" stroke-width="7"/>
        <line x1="330" y1="196" x2="442" y2="196" stroke="url(#a2-gold)" stroke-width="3.5"/>
        <line x1="386" y1="154" x2="386" y2="238" stroke="url(#a2-gold)" stroke-width="3.5"/>
        <!-- Glowing Blue Silicon Hairspring Spiral -->
        <path d="M386 196 C386 190, 396 190, 396 196 C396 204, 376 205, 376 195 C376 182, 405 180, 406 197 C406 213, 366 215, 366 195 C366 172, 415 170, 416 197" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
      </g>

      <!-- Ruby Jewel Chatons & Blued Screws -->
      <circle cx="386" cy="196" r="8" fill="url(#a2-ruby)" stroke="#fef08a" stroke-width="1.8"/>
      <circle cx="294" cy="144" r="6" fill="url(#a2-ruby)" stroke="#fef08a" stroke-width="1.4"/>
      <circle cx="332" cy="126" r="5" fill="#2563eb" stroke="#93c5fd" stroke-width="1"/>
      <circle cx="228" cy="186" r="5" fill="#2563eb" stroke="#93c5fd" stroke-width="1"/>
    </g>

    <rect x="190" y="328" width="260" height="24" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1"/>
    <text x="320" y="344" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700">SI14 / NIVACHRON · ANTI-MAGNET &gt;15.000 GAUSS</text>
  </svg>
`);

// 3. 3D Diver Screw-Down Crown & Viton Gasket Cross-Section
const gasket3DImage = encodeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs>
      <radialGradient id="a3-bg" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#f1f5f9"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </radialGradient>
      <linearGradient id="a3-steel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#cbd5e1"/>
        <stop offset="72%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <linearGradient id="a3-flank" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="30%" stop-color="#94a3b8"/>
        <stop offset="75%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#64748b"/>
      </linearGradient>
      <linearGradient id="a3-water" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0284c7" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#0f4c81" stop-opacity="0.06"/>
      </linearGradient>
      <filter id="a3-drop" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="6" dy="12" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.28"/>
      </filter>
    </defs>

    <rect width="640" height="380" fill="url(#a3-bg)"/>

    <!-- Hydrostatic Depth Pressure Contours -->
    <g fill="none" stroke="#0f4c81" stroke-opacity="0.2" stroke-width="1.5">
      <path d="M40 70 Q160 55 280 78 T580 68"/>
      <path d="M40 120 Q180 102 320 128 T600 118"/>
      <path d="M40 305 Q200 288 360 310 T600 300"/>
    </g>
    <rect x="400" y="38" width="210" height="300" rx="8" fill="url(#a3-water)"/>

    <!-- 3D Diver Case Flank & Exploded Screw-Down Crown Assembly -->
    <g filter="url(#a3-drop)">
      <!-- Main Brushed Oystersteel Case Side Wall -->
      <path d="M110 86 L310 86 L345 112 L345 268 L310 294 L110 294 Z" fill="url(#a3-flank)" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Ceramic Bezel Profile Top -->
      <rect x="118" y="64" width="196" height="24" rx="3" fill="#18181b" stroke="#475569" stroke-width="1.2"/>
      <!-- Domed Sapphire Top Slab -->
      <path d="M126 64 Q216 42 306 64 Z" fill="#e0f2fe" fill-opacity="0.72" stroke="#64748b" stroke-width="1.2"/>

      <!-- Crown Guards Sculpted 3D -->
      <path d="M312 118 L368 136 L368 158 L312 152 Z" fill="url(#a3-steel)" stroke="#1e293b" stroke-width="1.2"/>
      <path d="M312 228 L368 222 L368 244 L312 262 Z" fill="url(#a3-steel)" stroke="#1e293b" stroke-width="1.2"/>

      <!-- Threaded Case Tube Extending Outward -->
      <rect x="336" y="168" width="66" height="44" rx="4" fill="url(#a3-steel)" stroke="#1e293b" stroke-width="1.2"/>
      <!-- Screw Threads -->
      <line x1="354" y1="168" x2="358" y2="212" stroke="#334155" stroke-width="2"/>
      <line x1="364" y1="168" x2="368" y2="212" stroke="#334155" stroke-width="2"/>
      <line x1="374" y1="168" x2="378" y2="212" stroke="#334155" stroke-width="2"/>
      <line x1="384" y1="168" x2="388" y2="212" stroke="#334155" stroke-width="2"/>

      <!-- Triple Viton O-Ring Gaskets (Highlighted!) -->
      <ellipse cx="348" cy="190" rx="5.5" ry="25" fill="#111315" stroke="#38bdf8" stroke-width="2"/>
      <ellipse cx="394" cy="190" rx="5.5" ry="25" fill="#111315" stroke="#38bdf8" stroke-width="2"/>
      <ellipse cx="428" cy="190" rx="6" ry="27" fill="#111315" stroke="#38bdf8" stroke-width="2"/>

      <!-- 3D Knurled Screw-Down Crown Head -->
      <rect x="442" y="148" width="54" height="84" rx="7" fill="url(#a3-steel)" stroke="#1e293b" stroke-width="1.6"/>
      <ellipse cx="496" cy="190" rx="10" ry="42" fill="#94a3b8" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="446" y1="160" x2="488" y2="160" stroke="#334155" stroke-width="2.2"/>
      <line x1="446" y1="172" x2="488" y2="172" stroke="#334155" stroke-width="2.2"/>
      <line x1="446" y1="184" x2="488" y2="184" stroke="#334155" stroke-width="2.2"/>
      <line x1="446" y1="196" x2="488" y2="196" stroke="#334155" stroke-width="2.2"/>
      <line x1="446" y1="208" x2="488" y2="208" stroke="#334155" stroke-width="2.2"/>
      <line x1="446" y1="220" x2="488" y2="220" stroke="#334155" stroke-width="2.2"/>
    </g>

    <!-- Labels -->
    <g font-family="monospace" font-size="10.5" font-weight="700" fill="#0f172a">
      <line x1="394" y1="160" x2="416" y2="110" stroke="#0f4c81" stroke-width="1.5"/>
      <rect x="372" y="88" width="174" height="22" rx="2" fill="#ffffff" stroke="#0f4c81" stroke-width="1"/>
      <text x="459" y="103" text-anchor="middle" fill="#0f4c81">TRIPLE VITON O-RING GASKET</text>

      <rect x="190" y="328" width="260" height="24" rx="2" fill="#111315"/>
      <text x="320" y="344" text-anchor="middle" fill="#f8fafc">ISO 6425 · UJI TEKAN UDARA 20 BAR / 200M</text>
    </g>
  </svg>
`);

// 4. 3D Box-Form Sapphire vs Underside AR Crystal Macro Render
const sapphire3DImage = encodeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs>
      <radialGradient id="a4-bg" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#fafafa"/>
        <stop offset="100%" stop-color="#d4d4d8"/>
      </radialGradient>
      <linearGradient id="a4-steel" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="28%" stop-color="#f8fafc"/>
        <stop offset="68%" stop-color="#64748b"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="a4-crystal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.86"/>
        <stop offset="35%" stop-color="#bae6fd" stop-opacity="0.45"/>
        <stop offset="70%" stop-color="#0284c7" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#e0f2fe" stop-opacity="0.65"/>
      </linearGradient>
      <radialGradient id="a4-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#09090b" stop-opacity="0.42"/>
        <stop offset="70%" stop-color="#09090b" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
      </radialGradient>
      <filter id="a4-drop" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="14" stdDeviation="9" flood-color="#09090b" flood-opacity="0.3"/>
      </filter>
    </defs>

    <rect width="640" height="380" fill="url(#a4-bg)"/>
    <ellipse cx="320" cy="296" rx="220" ry="26" fill="url(#a4-shadow)"/>

    <g filter="url(#a4-drop)">
      <!-- Sculpted 3D Tachymeter Steel Case & Bezel -->
      <path d="M126 205 L146 268 L494 268 L514 205 Z" fill="url(#a4-steel)" stroke="#1e293b" stroke-width="1.6"/>
      <ellipse cx="320" cy="205" rx="194" ry="48" fill="#18181b" stroke="#475569" stroke-width="2"/>
      <ellipse cx="320" cy="201" rx="166" ry="38" fill="#090d16" stroke="#94a3b8" stroke-opacity="0.5" stroke-width="1"/>

      <!-- Dial Indices & 3D Hands Inside Case -->
      <ellipse cx="320" cy="204" rx="146" ry="30" fill="#111827"/>
      <line x1="320" y1="204" x2="240" y2="194" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <line x1="320" y1="204" x2="418" y2="196" stroke="#e2e8f0" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="320" y1="204" x2="352" y2="184" stroke="#ef4444" stroke-width="1.6"/>

      <!-- 3D Elevated Box-Form Sapphire Block with Beveled Chamfers -->
      <path d="M158 198 L158 134 C158 112, 482 112, 482 134 L482 198 C482 222, 158 222, 158 198 Z" fill="url(#a4-crystal)" stroke="#38bdf8" stroke-opacity="0.65" stroke-width="1.6"/>
      <!-- Top Sapphire Surface Ellipse + Underside AR Cyan Reflection -->
      <ellipse cx="320" cy="134" rx="162" ry="36" fill="#ffffff" fill-opacity="0.22" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.4"/>
      <path d="M174 134 C210 110, 430 110, 466 134" fill="none" stroke="#38bdf8" stroke-opacity="0.65" stroke-width="2.5"/>
      <!-- Specular Glare Diagonal Cut -->
      <polygon points="215,104 265,100 322,198 272,202" fill="#ffffff" fill-opacity="0.28"/>
    </g>

    <g font-family="monospace" font-size="10.5" font-weight="700">
      <line x1="452" y1="126" x2="478" y2="82" stroke="#0f4c81" stroke-width="1.4"/>
      <rect x="404" y="58" width="192" height="22" rx="2" fill="#ffffff" stroke="#0f4c81" stroke-width="1"/>
      <text x="500" y="73" text-anchor="middle" fill="#0f4c81">BOX-SAPPHIRE + UNDERSIDE AR</text>

      <rect x="196" y="328" width="248" height="24" rx="2" fill="#111315"/>
      <text x="320" y="344" text-anchor="middle" fill="#f8fafc">KORUNDUM SAFIR · 9 SKALA MOHS</text>
    </g>
  </svg>
`);

export const articles = [
  {
    slug: "proporsi-diameter-38-39mm-lug-to-lug",
    category: "Ergonomi & Desain",
    title: "Mengapa Ukuran 38–39 mm Kembali Menjadi Titik Ideal di Pergelangan",
    subtitle:
      "Bukan sekadar tren nostalgia: hitungan jarak lug-to-lug dan ketebalan casing menentukan apakah jam tangan benar-benar nyaman dipakai 12 jam sehari.",
    author: "Arif Rahman",
    authorRole: "Kepala Teknisi Horologi, Galeri Senopati",
    date: "18 November 2026",
    readTime: "4 menit baca",
    coverImage: ergonomy3DImage,
    imageAlt:
      "Render studio 3D jam tangan 39 mm di atas jangka sorong baja untuk pengukuran lug-to-lug",
    imageCaption:
      "Simulasi 3D penampang lug melengkung ke bawah (47,8 mm) pada jangka sorong pengukur di meja inspeksi.",
    relatedSkus: ["IC-BB58-01", "IC-KFM-38", "IC-ALP-121"],
    keySpecs: [
      { label: "Lingkar Pergelangan Rata-Rata", value: "16,0 – 17,2 cm" },
      { label: "Batas Aman Lug-to-Lug", value: "Maksimal 47,8 mm" },
      { label: "Tebal Ideal di Bawah Manset", value: "10,9 – 12,2 mm" },
    ],
    excerpt:
      "Banyak pembeli hanya melihat angka diameter casing di lembar spesifikasi, padahal jarak ujung lug atas ke bawah (lug-to-lug) jauh lebih menentukan bagaimana jam duduk di tulang pergelangan.",
    sections: [
      {
        heading: "Angka Diameter Sering Menipu di Atas Kertas",
        body: "Saat orang mencoba Tissot PRX 40 mm dan Seiko Alpinist 39,5 mm secara berdampingan di meja galeri kami, hampir semuanya terkejut karena PRX terasa jauh lebih lebar. Penyebabnya sederhana: rantai terintegrasi (integrated bracelet) membuat keping rantai pertama mengunci agak melebar sehingga jarak efektif lug-to-lug mencapai 51 mm, sementara Alpinist melengkung turun di angka 46,4 mm.",
      },
      {
        heading: "Aturan 80% Lebar Penampang Pergelangan",
        body: "Di bengkel servis, kami menggunakan patokan praktis: jika lebar datar pergelangan tangan Anda dari atas adalah 55 mm, maka total jarak lug-to-lug jam sebaiknya tidak melebihi 47,5 mm. Itulah alasan mengapa Tudor Black Bay 58 (diameter 39 mm, lug-to-lug 47,8 mm, tebal 11,9 mm) dan Hamilton Murph 38 (lug-to-lug 44,7 mm) langsung terasa pas begitu dikaitkan, tanpa menyisakan celah menganga di antara tali kulit dan kulit tangan.",
      },
      {
        heading: "Distribusi Bobot dan Titik Gravitasi Casing",
        body: "Jam selam yang terlalu tebal di atas 14,5 mm cenderung bergeser ke sisi luar tulang ulna setiap kali Anda mengetik di meja kerja. Casing di rentang 11–12 mm menjaga pusat gravitasi tetap rendah menempel di tengah pergelangan, bahkan ketika rantai baja diatur sedikit longgar untuk mengantisipasi pemuaian tangan saat cuaca siang Jakarta.",
      },
    ],
    pullQuote:
      "Jangan pernah membeli jam tangan hanya dari angka diameter. Tanyakan berapa milimeter jarak lug-to-lug dan seberapa tajam lengkungan lug-nya ke arah bawah.",
  },
  {
    slug: "magnetisasi-pegas-rambut-nivachron-coaxial",
    category: "Catatan Meja Servis",
    title: "Ketika Jam Otomatis Tiba-Tiba Berjalan Cepat 40 Detik Sehari",
    subtitle:
      "Hampir 60% jam mekanis yang masuk ke meja pengecekan akurasi kami bukan rusak karena benturan, melainkan terpapar medan magnet dari laptop dan pengisi daya nirkabel.",
    author: "Damar Prasetyo",
    authorRole: "Watchmaker Bersertifikat WOSTEP",
    date: "11 November 2026",
    readTime: "5 menit baca",
    coverImage: calibre3DImage,
    imageAlt:
      "Model 3D mesin mekanis kaliber dengan balance wheel emas dan pegas rambut silikon biru tahan medan magnet",
    imageCaption:
      "Visualisasi 3D rakitan balance wheel dan pegas rambut non-magnetik Si14 yang tetap stabil saat dilalui garis medan magnet.",
    relatedSkus: ["IC-SPD-310", "IC-PRX-80", "IC-SUB-126"],
    keySpecs: [
      { label: "Gejala Umum Magnetisasi", value: "Akurasi lari +25 s/d +120 detik/hari" },
      { label: "Ketahanan Co-Axial 3861", value: "> 15.000 Gauss (Si14 Silicon)" },
      { label: "Durasi Demagnetisasi Servis", value: "3 menit pada alat Elma" },
    ],
    excerpt:
      "Speaker palm-rest laptop, kancing magnet tas kulit, hingga ring MagSafe ponsel adalah musuh tersembunyi pegas rambut konvensional berbahan paduan Nivarox.",
    sections: [
      {
        heading: "Apa yang Sebenarnya Terjadi di Dalam Balance Wheel",
        body: "Pegas rambut (hairspring) di dalam mesin mekanis berayun 21.600 hingga 28.800 kali per jam. Ketebalannya lebih tipis dari sehelai rambut manusia. Saat terkena medan magnet kuat—misalnya ketika tangan kiri Anda bertumpu di dekat speaker MacBook atau menaruh jam di sebelah charger MagSafe semalaman—kumparan pegas rambut saling menempel. Akibatnya, panjang efektif pegas memendek dan ayunan balance wheel berdetak jauh lebih cepat.",
      },
      {
        heading: "Solusi Paduan Modern: Silikon, Parachrom, dan Nivachron",
        body: "Pabrikan modern mengatasi masalah ini dari hulu metalurgi. Omega menggunakan pegas silikon Si14 non-magnetik pada Calibre 3861 yang tahan hingga 15.000 Gauss tanpa perlu sangkar besi lunak (soft-iron inner case), sehingga caseback safir transparan tetap bisa dipasang. Rolex mengandalkan campuran niobium-zirkonium pada Parachrom biru di Calibre 3235, sedangkan Tissot menyematkan paduan berbasis titanium Nivachron pada Powermatic 80.",
      },
      {
        heading: "Cara Mengecek Sendiri Sebelum Membawa ke Bengkel",
        body: "Jika jam otomatis Anda mendadak terlalu cepat padahal tidak pernah terjatuh, dekatkan kompas analog kecil secara perlahan ke bodi jam. Bila jarum kompas bergerak menyimpang, casing atau pegas di dalamnya sudah termagnetisasi. Kabar baiknya: proses demagnetisasi di meja servis kami hanya memakan waktu kurang dari lima menit tanpa perlu membongkar mesin.",
      },
    ],
    pullQuote:
      "Kebiasaan meletakkan jam mekanis tepat di atas iPad berpenutup magnet atau di samping charger nirkabel di meja nakas adalah penyebab nomor satu jam lari terlalu cepat.",
  },
  {
    slug: "perawatan-gasket-diver-watch-sebelum-ke-laut",
    category: "Panduan Perawatan",
    title: "Arti Sebenarnya Water Resistant 200M dan Umur Seal Karet Gasket",
    subtitle:
      "Ketahanan air pada jam tangan bukan sifat permanen seumur hidup casing baja, melainkan bergantung pada cincin karet tipis di leher crown dan caseback.",
    author: "Arif Rahman",
    authorRole: "Kepala Teknisi Horologi, Galeri Senopati",
    date: "03 November 2026",
    readTime: "4 menit baca",
    coverImage: gasket3DImage,
    imageAlt:
      "Diagram 3D potongan samping crown ulir diver watch lengkap dengan tiga cincin gasket Viton O-ring",
    imageCaption:
      "Penampang 3D sistem ulir screw-down crown beserta tiga lapisan gasket Viton untuk menahan tekanan hidrostatis 20 BAR.",
    relatedSkus: ["IC-SUB-126", "IC-PRM-200", "IC-BB58-01"],
    keySpecs: [
      { label: "Standar Jam Selam Sejati", value: "ISO 6425 (Uji 125% Tekanan)" },
      { label: "Siklus Uji Tekan Udara", value: "Setiap 18 – 24 bulan" },
      { label: "Pantangan Utama Seal Karet", value: "Air hangat shower & uap sabun" },
    ],
    excerpt:
      "Banyak pemilik diver watch 200m atau 300m merasa aman berenang kapan saja, namun lupa bahwa gasket karet mengeras akibat keringat, parfum, dan perubahan suhu.",
    sections: [
      {
        heading: "Kesalahpahaman Umum Tentang Screw-Down Crown",
        body: "Fungsi drat ulir pada screw-down crown bukan untuk menahan air lewat rapatnya ulir logam, melainkan untuk menekan cincin gasket karet di dalam tabung crown agar menutup celah secara kedap. Jika Anda lupa mengunci kembali crown setelah mengatur tanggal, jam selam 300 meter sekalipun bisa kemasukan embun hanya karena mencuci tangan di bawah keran deras.",
      },
      {
        heading: "Mengapa Shower Air Hangat Lebih Berbahaya dari Kolam Renang",
        body: "Kami sering menemukan embun tipis di balik kristal safir jam pelanggan yang tidak pernah dibawa menyelam, tetapi dipakai mandi air hangat setiap hari. Uap panas memuaikan udara di dalam casing logam lebih cepat daripada karet gasket, sementara surfaktan pada sabun mempercepat hilangnya pelumas silikon pada cincin O-ring.",
      },
      {
        heading: "Ritual Tigapuluh Detik Setelah Terkena Air Laut",
        body: "Setelah berenang di laut menggunakan Rolex Submariner atau Citizen Promaster, pastikan crown terkunci rapat lalu bilas jam di bawah air tawar mengalir sambil memutar ring bezel beberapa klik. Langkah sederhana ini melarutkan kristal garam sebelum mengering dan mengganjal pegas klik bezel di bagian bawah.",
      },
    ],
    pullQuote:
      "Ketahanan air adalah status yang harus diuji ulang secara berkala, bukan fitur abadi. Uji tekan kering (dry pressure test) hanya butuh sepuluh menit sebelum Anda berangkat liburan.",
  },
  {
    slug: "memahami-kristal-safir-box-form-vs-domed-mineral",
    category: "Material & Optik",
    title: "Kristal Safir Box-Form, Kaca Mineral Cembung, dan Efek Pantulan Anti-Reflektif",
    subtitle:
      "Mengapa sebagian jam dress mempertahankan kaca cembung yang membiaskan tepi dial, sementara jam instrumen memilih safir datar berlapis AR bagian dalam.",
    author: "Nadia Kusuma",
    authorRole: "Kurator Koleksi & Arsip Horologi",
    date: "26 Oktober 2026",
    readTime: "4 menit baca",
    coverImage: sapphire3DImage,
    imageAlt:
      "Render makro 3D profil kristal safir box-form tinggi di atas bezel baja dengan pantulan anti-reflektif biru",
    imageCaption:
      "Profil 3D kristal safir box-form dengan sudut bevel miring dan lapisan anti-reflektif di sisi dalam kaca.",
    relatedSkus: ["IC-BAM-07", "IC-SPD-310", "IC-MON-11"],
    keySpecs: [
      { label: "Kekerasan Korundum Safir", value: "9 Skala Mohs (~2.000 Vickers)" },
      { label: "Lapisan AR Paling Awet", value: "Underside / Bagian Dalam Kaca" },
      { label: "Karakter Optik Box-Sapphire", value: "Distorsi tepi + tahan gores" },
    ],
    excerpt:
      "Kaca jam tangan bukan sekadar pelindung jarum dari debu—profil lengkungan dan posisi lapisan anti-reflektif menentukan seberapa pekat warna dial terlihat di bawah matahari.",
    sections: [
      {
        heading: "Mengapa Lapisan Anti-Reflective (AR) Sering Ditaruh di Sisi Dalam",
        body: "Kristal safir sintetis memang hampir mustahil tergores oleh benda selain berlian atau batu amplas silikon karbida. Namun safir memiliki indeks bias tinggi yang membuatnya mudah memantulkan bayangan lampu seperti cermin. Jika lapisan anti-reflektif dipasang di kedua sisi (double AR), lapisan mikroskopis di bagian luar justru bisa tergores halus oleh kancing jaket logam. Karena itu, banyak manufaktur seperti Rolex, Tudor, dan Hamilton hanya melapisi sisi bawah (underside AR) agar permukaan luarnya murni safir keras.",
      },
      {
        heading: "Kompromi Estetika: Box-Form Sapphire vs Domed Mineral",
        body: "Pada jam era 1960-an seperti Orient Bambino Version 7, kaca mineral yang dicembungkan mengikuti lengkungan dial krem menciptakan efek hangat tanpa cincin putih silau (milky ring) di pinggiran kaca. Sementara pada Omega Speedmaster Moonwatch Sapphire dan TAG Heuer Monaco, safir dipahat tegak menyerupai kotak (box-form) dengan sudut bevel miring—proses pemotongan yang membuang lebih dari 70% blok kristal mentah demi mendapatkan siluet klasik yang tetap tahan gores.",
      },
    ],
    pullQuote:
      "Kaca yang baik adalah kaca yang seolah menghilang saat Anda melirik jam dari sudut miring, membiarkan tekstur dial berbicara tanpa gangguan pantulan lampu.",
  },
];
