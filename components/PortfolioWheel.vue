<template>
  <svg viewBox="-155 -155 310 310" aria-hidden="true">
    <defs>
      <linearGradient id="metal" x2=".85" y2="1">
        <stop stop-color="#fafafa"/><stop offset=".35" stop-color="#898d94"/><stop offset=".55" stop-color="#343639"/><stop offset=".8" stop-color="#c7c9ce"/><stop offset="1" stop-color="#757880"/>
      </linearGradient>
      <radialGradient id="rubber" cx=".27" cy=".18" r=".8">
        <stop stop-color="#686868"/><stop offset=".52" stop-color="#292a2d"/><stop offset="1" stop-color="#08090a"/>
      </radialGradient>
    </defs>
    <circle r="149" fill="url(#rubber)" stroke="#161617" stroke-width="6" stroke-dasharray="7 2"/>
    <circle r="141" fill="none" stroke="#111" stroke-width="7" stroke-dasharray="2 3"/>
    <circle r="133" fill="none" stroke="#555"/>
    <text v-for="angle in [0,180]" :key="angle" :transform="'rotate('+angle+')'" y="-114" fill="#858585" font-size="13" font-weight="900" letter-spacing="3" text-anchor="middle">VETOR</text>
    <circle r="104" fill="#101112" stroke="url(#metal)" stroke-width="6"/>
    <circle r="73" fill="#25262a" stroke="#454649" stroke-width="23"/>
    <circle r="74" fill="none" stroke="#191919" stroke-width="7" stroke-dasharray="2 7"/>
    <path d="M-79 -24 Q-94 0 -79 32 L-57 25 V-20Z" fill="#ff4315"/>
    <g v-for="n in 5" :key="n" :transform="'rotate('+72*n+')'">
      <path d="M-14 -18 L-32 -97 L-16 -100 L0 -45 L17 -100 L32 -97 L14 -18Z" fill="url(#metal)" stroke="#888"/>
      <path d="M-14 -18 L-31 -97 L-23 -97 L0 -31 L23 -97 L31 -97 L14 -18Z" fill="#141516"/>
    </g>
    <circle r="30" fill="#292b2e" stroke="url(#metal)" stroke-width="4"/>
    <circle v-for="n in 5" :key="n" :transform="'rotate('+72*n+')'" cy="-22" r="4" fill="url(#metal)"/>
    <path d="M-12 -8 H-4 L0 2 L5 -8 H13 L2 12 H-2Z" fill="#ff521c"/>
  </svg>
</template>
