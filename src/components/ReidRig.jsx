export function ReidRig({ mode = "idle" }) {
  return (
    <div className={`reid-rig reid-${mode}`} aria-hidden="true">
      <svg viewBox="0 0 330 500" role="img" className="reid-svg">
        <defs>
          <radialGradient id="tieDye" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#ffef74" />
            <stop offset="25%" stopColor="#ff8b2a" />
            <stop offset="48%" stopColor="#e84a8a" />
            <stop offset="70%" stopColor="#4ca3ff" />
            <stop offset="100%" stopColor="#f4862b" />
          </radialGradient>
          <linearGradient id="vestGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#7c4a1f" />
            <stop offset="0.45" stopColor="#a7652c" />
            <stop offset="1" stopColor="#5c3518" />
          </linearGradient>
          <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#090313" floodOpacity=".55" />
          </filter>
        </defs>

        <ellipse className="reid-ground-shadow" cx="165" cy="472" rx="118" ry="18" />
        <g className="reid-body" filter="url(#softShadow)">
          <path className="reid-torso-base" d="M88 222 C88 172 122 137 167 137 C216 137 246 176 247 224 L260 420 C218 444 116 444 72 420 Z" />
          <path className="reid-shirt" d="M103 221 C103 176 127 151 166 150 C205 151 231 179 232 221 L239 416 C206 431 126 431 92 416 Z" />
          <circle cx="166" cy="279" r="77" fill="url(#tieDye)" opacity=".96" />
          <circle cx="166" cy="279" r="55" fill="none" stroke="#612472" strokeWidth="13" opacity=".18" />
          <circle cx="166" cy="279" r="32" fill="none" stroke="#ffea80" strokeWidth="10" opacity=".18" />
          <path className="reid-vest-left" d="M88 222 C90 179 115 149 145 140 L150 426 C121 426 94 421 72 411 Z" />
          <path className="reid-vest-right" d="M246 222 C243 179 216 149 187 140 L181 426 C211 426 238 421 260 411 Z" />
          <path className="reid-bandana" d="M116 153 C135 183 197 184 218 153 C207 201 130 203 116 153 Z" />
          <circle className="pin pin-a" cx="113" cy="222" r="7" />
          <circle className="pin pin-b" cx="221" cy="212" r="7" />
          <circle className="pin pin-c" cx="231" cy="244" r="6" />
          <g className="peace-necklace">
            <path d="M166 184 L166 256" />
            <circle cx="166" cy="276" r="26" />
            <path d="M166 250 L166 302 M166 278 L149 294 M166 278 L183 294" />
          </g>
        </g>

        <g className="reid-arm reid-arm-left">
          <path className="skin" d="M94 226 C52 240 37 286 45 332 C52 371 80 394 109 381 C128 372 122 345 105 340 C89 335 83 317 85 300 C89 273 102 260 119 252 Z" />
          <circle className="skin" cx="102" cy="371" r="20" />
        </g>

        <g className="reid-arm reid-arm-right">
          <path className="skin" d="M236 226 C278 239 294 284 286 330 C279 369 252 394 223 381 C204 372 210 345 227 340 C244 335 249 318 246 300 C242 273 229 260 211 252 Z" />
          <circle className="skin" cx="228" cy="371" r="20" />
        </g>

        <g className="reid-head">
          <path className="hair-back" d="M94 99 C94 44 132 24 167 25 C207 26 239 51 238 101 C237 145 207 171 166 171 C124 171 95 143 94 99 Z" />
          <ellipse className="skin face" cx="166" cy="101" rx="67" ry="73" />
          <path className="hair-front" d="M99 82 C118 38 160 26 197 39 C178 34 151 45 134 59 C161 43 196 48 224 74 C213 39 186 21 152 23 C118 25 96 48 99 82 Z" />
          <circle className="ear skin" cx="95" cy="104" r="14" />
          <circle className="ear skin" cx="237" cy="104" r="14" />
          <g className="glasses">
            <circle cx="140" cy="103" r="23" />
            <circle cx="193" cy="103" r="23" />
            <path d="M163 102 C170 97 177 97 184 102" />
          </g>
          <circle className="eye" cx="140" cy="102" r="3" />
          <circle className="eye" cx="193" cy="102" r="3" />
          <path className="brow" d="M120 83 C132 76 145 76 155 83 M179 83 C190 76 204 77 214 84" />
          <path className="nose" d="M168 106 C166 121 160 130 173 134" />
          <path className="smile" d="M135 140 C151 159 184 160 201 140" />
          <path className="cheek" d="M115 129 C122 135 130 136 136 133 M196 134 C207 138 217 134 222 127" />
        </g>

        <g className="reid-record-prop">
          <rect x="68" y="288" width="190" height="132" rx="8" />
          <circle cx="163" cy="354" r="44" />
          <text x="163" y="357" textAnchor="middle">handmade</text>
        </g>

        <g className="reid-place-record">
          <ellipse cx="168" cy="366" rx="82" ry="26" />
          <circle cx="168" cy="366" r="9" />
        </g>
      </svg>
    </div>
  );
}
