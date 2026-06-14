export function CatRig({ state = "trot", onPet }) {
  return (
    <button className={`cat-rig cat-${state}`} onClick={onPet} type="button" aria-label="Pet the shop cat">
      <svg viewBox="0 0 310 190" className="cat-svg" aria-hidden="true">
        <defs>
          <linearGradient id="catFur" x1="0" x2="1">
            <stop offset="0" stopColor="#f38b28" />
            <stop offset=".5" stopColor="#ffb45b" />
            <stop offset="1" stopColor="#d65f19" />
          </linearGradient>
          <filter id="catShadow" x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#07020d" floodOpacity=".45" />
          </filter>
        </defs>
        <ellipse className="cat-ground" cx="154" cy="166" rx="111" ry="14" />
        <g className="cat-body-g" filter="url(#catShadow)">
          <path className="cat-tail" d="M74 104 C22 80 23 21 74 28 C114 34 106 73 81 67 C63 63 58 50 72 45" />
          <ellipse className="cat-body" cx="156" cy="111" rx="76" ry="43" />
          <g className="cat-leg leg-a"><path d="M114 139 C103 151 101 163 111 170 L135 170 C125 159 126 150 134 141 Z" /></g>
          <g className="cat-leg leg-b"><path d="M159 144 C146 154 143 164 154 171 L180 171 C169 160 172 151 184 143 Z" /></g>
          <g className="cat-leg leg-c"><path d="M194 139 C205 151 207 163 197 170 L173 170 C183 159 182 150 174 141 Z" /></g>
          <g className="cat-head">
            <path className="cat-ear" d="M201 57 L214 15 L232 62 Z" />
            <path className="cat-ear" d="M254 62 L281 25 L283 80 Z" />
            <ellipse className="cat-face" cx="241" cy="83" rx="52" ry="42" />
            <ellipse className="cat-muzzle" cx="254" cy="97" rx="24" ry="15" />
            <circle className="cat-eye" cx="224" cy="77" r="6" />
            <circle className="cat-eye" cx="262" cy="77" r="6" />
            <circle className="cat-pupil" cx="225" cy="79" r="2" />
            <circle className="cat-pupil" cx="263" cy="79" r="2" />
            <path className="cat-nose" d="M244 91 L253 87 L258 94 L250 100 Z" />
            <path className="cat-mouth" d="M251 101 C247 108 239 109 234 104 M252 101 C257 109 266 108 270 102" />
            <path className="cat-whiskers" d="M223 96 L185 89 M223 103 L184 106 M274 95 L303 86 M275 102 L304 105" />
          </g>
          <path className="cat-bandana" d="M193 91 C213 116 246 119 265 101 L246 143 C231 128 209 121 188 120 Z" />
          <path className="cat-stripe s1" d="M112 91 C130 82 146 81 163 91" />
          <path className="cat-stripe s2" d="M124 121 C144 130 165 129 184 120" />
          <path className="cat-stripe s3" d="M232 56 C224 68 221 76 222 88" />
          <path className="cat-stripe s4" d="M260 57 C266 70 268 80 266 91" />
        </g>
      </svg>
      <span className="purr-note">prrrr ♥</span>
    </button>
  );
}
