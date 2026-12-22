/* =========================================================================
 * 可愛 Q 版卡通 SVG 插圖模組
 * 包含：
 *   - 開始畫面與過關畫面的聖誕老人
 *   - 5 種馬卡龍聖誕屋（未亮燈 / 答對點燈 / 答錯滑倒）
 *   - 答對送禮進煙囪動畫場景
 *   - 2 種搞笑答錯動畫場景（屋頂滑倒滾雪堆 / 禮物彈飛與偷笑雪人）
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

(function (ns) {
  const HOUSE_THEMES = [
    { name: 'gingerbread', wall: '#d99a5b', wallDark: '#bc7d42', roof: '#8f5236', trim: '#fffaf2', door: '#e85d75', chimney: '#b84b59', accent: '#ffd166' },
    { name: 'mint',        wall: '#a7e8d2', wallDark: '#82d1b6', roof: '#f06b82', trim: '#fffdf8', door: '#ffd166', chimney: '#c45b6e', accent: '#ff8fa3' },
    { name: 'cream',       wall: '#ffefc2', wallDark: '#f2d994', roof: '#5ea89b', trim: '#ffffff', door: '#f06b74', chimney: '#a8655c', accent: '#74c6b5' },
    { name: 'rose',        wall: '#ffd1dc', wallDark: '#f5b2c2', roof: '#5a8fd6', trim: '#fffcff', door: '#57c5a5', chimney: '#8d657c', accent: '#ffe07d' },
    { name: 'sky',         wall: '#cde6ff', wallDark: '#a9d0f5', roof: '#f28482', trim: '#ffffff', door: '#9b8df2', chimney: '#c25e66', accent: '#ffd166' }
  ];

  // Reusable cute Q-version Santa character (centered around 0,0)
  function cuteSantaBody(expression) {
    const eyes = expression === 'happy'
      ? `<path d="M-11 -16 Q-7 -21 -3 -16" fill="none" stroke="#2f2a44" stroke-width="3" stroke-linecap="round"/>
         <path d="M3 -16 Q7 -21 11 -16" fill="none" stroke="#2f2a44" stroke-width="3" stroke-linecap="round"/>`
      : expression === 'oops'
      ? `<path d="M-12 -19 L-4 -13 M-4 -19 L-12 -13" stroke="#2f2a44" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M4 -19 L12 -13 M12 -19 L4 -13" stroke="#2f2a44" stroke-width="2.8" stroke-linecap="round"/>`
      : `<circle cx="-7" cy="-16" r="2.8" fill="#2f2a44"/>
         <circle cx="7" cy="-16" r="2.8" fill="#2f2a44"/>`;

    const mouth = expression === 'oops'
      ? `<circle cx="0" cy="-7" r="4" fill="#c93f50"/>`
      : `<path d="M-5 -8 Q0 -3 5 -8" fill="none" stroke="#c93f50" stroke-width="2.6" stroke-linecap="round"/>`;

    return `
      <!-- Gift Sack behind -->
      <ellipse cx="-24" cy="18" rx="18" ry="20" fill="#a97848"/>
      <path d="M-30 2 Q-24 -6 -16 2" fill="none" stroke="#ffd166" stroke-width="4"/>
      <!-- Body -->
      <ellipse cx="0" cy="20" rx="22" ry="20" fill="#ef5365"/>
      <rect x="-21" y="18" width="42" height="7" rx="3" fill="#3a334e"/>
      <rect x="-6" y="16" width="12" height="11" rx="2" fill="#ffd166"/>
      <rect x="-3" y="19" width="6" height="5" rx="1" fill="#3a334e"/>
      <!-- Boots -->
      <ellipse cx="-10" cy="39" rx="9" ry="6" fill="#3a334e"/>
      <ellipse cx="10" cy="39" rx="9" ry="6" fill="#3a334e"/>
      <!-- Arms -->
      <path d="M-19 11 Q-32 4 -30 -4" fill="none" stroke="#ef5365" stroke-width="11" stroke-linecap="round"/>
      <circle cx="-30" cy="-6" r="6" fill="#57c5a5"/>
      <g class="anim-santa-wave">
        <path d="M19 11 Q34 2 34 -10" fill="none" stroke="#ef5365" stroke-width="11" stroke-linecap="round"/>
        <circle cx="34" cy="-12" r="6" fill="#57c5a5"/>
      </g>
      <!-- Head -->
      <circle cx="0" cy="-15" r="19" fill="#ffe1cb"/>
      <!-- Blush -->
      <ellipse cx="-12" cy="-11" rx="4.2" ry="2.6" fill="#ff9eb5" opacity="0.8"/>
      <ellipse cx="12" cy="-11" rx="4.2" ry="2.6" fill="#ff9eb5" opacity="0.8"/>
      ${eyes}
      <circle cx="0" cy="-12" r="3.4" fill="#ff758f"/>
      <!-- Fluffy Beard -->
      <path d="M-19 -11 C-21 7, -10 15, 0 15 C10 15, 21 7, 19 -11 C13 -4, 7 -1, 0 -1 C-7 -1, -13 -4, -19 -11 Z" fill="#fffaf5"/>
      ${mouth}
      <!-- Hat -->
      <path d="M-20 -25 C-18 -49, 8 -54, 24 -34 L16 -24 Z" fill="#ef5365"/>
      <circle cx="26" cy="-32" r="6.5" fill="#fffaf5"/>
      <rect x="-22" y="-30" width="44" height="10" rx="5" fill="#fffaf5"/>
    `;
  }

  function cuteGiftBox(color, ribbon) {
    return `
      <rect x="-14" y="-12" width="28" height="24" rx="4" fill="${color}"/>
      <rect x="-16" y="-16" width="32" height="8" rx="3" fill="${color}" stroke="#fff" stroke-width="1.5"/>
      <rect x="-3" y="-16" width="6" height="28" fill="${ribbon}"/>
      <path d="M0 -16 C-8 -28 -18 -20 -6 -15 Z" fill="${ribbon}"/>
      <path d="M0 -16 C8 -28 18 -20 6 -15 Z" fill="${ribbon}"/>
    `;
  }

  function miniTree(x, y, scale) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <rect x="-4" y="18" width="8" height="12" rx="2" fill="#8d5b3e"/>
        <polygon points="0,-24 -18,4 18,4" fill="#57c5a5"/>
        <polygon points="0,-10 -22,20 22,20" fill="#46b092"/>
        <circle cx="-6" cy="-2" r="2.8" fill="#ff8fa3"/>
        <circle cx="8" cy="10" r="2.8" fill="#ffd166"/>
        <circle cx="-9" cy="13" r="2.5" fill="#fff"/>
        <polygon points="0,-31 2.2,-25 8,-25 3.2,-21 5,-15 0,-19 -5,-15 -3.2,-21 -8,-25 -2.2,-25" fill="#ffd166"/>
      </g>
    `;
  }

  // Start Screen hero illustration
  ns.getStartHeroSVG = function () {
    return `
      <svg viewBox="0 0 420 180" aria-hidden="true">
        <!-- Soft glowing moon -->
        <circle cx="348" cy="36" r="22" fill="#fff4bd" opacity="0.9"/>
        <circle cx="348" cy="36" r="30" fill="#fff4bd" opacity="0.22"/>
        <!-- Snow ground -->
        <path d="M0 156 Q105 130 210 152 Q315 170 420 142 L420 180 L0 180 Z" fill="#ffffff"/>
        <!-- Pine trees -->
        ${miniTree(62, 118, 1.0)}
        ${miniTree(355, 116, 0.92)}
        <!-- Cozy mini house on left -->
        <g transform="translate(106,120) scale(0.75)">
          <rect x="-26" y="-8" width="52" height="38" rx="6" fill="#ffd1dc"/>
          <polygon points="0,-36 -34,-6 34,-6" fill="#f06b82"/>
          <rect x="-8" y="8" width="16" height="22" rx="4" fill="#57c5a5"/>
          <rect x="11" y="2" width="10" height="10" rx="2" fill="#ffe07d"/>
        </g>
        <!-- Piles of cute presents -->
        <g transform="translate(278,139) scale(0.9)">${cuteGiftBox('#74b9ff', '#ffd166')}</g>
        <g transform="translate(308,144) scale(0.78)">${cuteGiftBox('#ff8fa3', '#fff')}</g>
        <!-- Hero Santa bouncing gently (outer group = fixed position, inner group = CSS animation) -->
        <g transform="translate(212,108) scale(1.22)">
          <g class="anim-santa-float">
            ${cuteSantaBody('happy')}
          </g>
        </g>
      </svg>
    `;
  };

  // Victory / Result Screen illustration
  ns.getResultHeroSVG = function () {
    return `
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <path d="M0 132 Q90 112 180 130 Q270 146 360 124 L360 150 L0 150 Z" fill="#eef5ff"/>
        ${miniTree(52, 98, 0.85)}
        ${miniTree(308, 98, 0.85)}
        <g transform="translate(115,112) scale(0.9)">${cuteGiftBox('#57c5a5', '#ffd166')}</g>
        <g transform="translate(245,114) scale(0.9)">${cuteGiftBox('#9b8df2', '#fff')}</g>
        <g transform="translate(180,86) scale(1.16)">
          <g class="anim-santa-float">
            ${cuteSantaBody('happy')}
          </g>
        </g>
        <text x="118" y="34" font-size="20">✨</text>
        <text x="234" y="30" font-size="22">🎉</text>
        <text x="176" y="18" font-size="16">⭐</text>
      </svg>
    `;
  };

  // Small village tile house SVG (30 houses use 5 rotating macaron themes!)
  ns.getVillageHouseSVG = function (index, status) {
    const t = HOUSE_THEMES[index % HOUSE_THEMES.length];
    const isLit = status === 'delivered';
    const isMissed = status === 'missed';
    const winFill = isLit ? '#ffe066' : isMissed ? '#8d92ab' : '#6b7aa8';
    const winGlow = isLit ? 'style="filter:drop-shadow(0 0 4px #ffd166)"' : '';

    return `
      <svg viewBox="0 0 110 88" aria-hidden="true">
        <!-- Smoke puffs on chimney -->
        <circle class="anim-smoke-1" cx="76" cy="14" r="4" fill="#fff" opacity="0.8"/>
        <circle class="anim-smoke-2" cx="80" cy="10" r="3" fill="#fff" opacity="0.6"/>
        <!-- Chimney -->
        <rect x="68" y="14" width="14" height="22" rx="2" fill="${t.chimney}"/>
        <rect x="65" y="12" width="20" height="6" rx="3" fill="#fff"/>
        <!-- House body -->
        <rect x="18" y="42" width="74" height="40" rx="7" fill="${t.wall}" stroke="${t.wallDark}" stroke-width="2"/>
        <!-- Roof triangle -->
        <path d="M8 46 L55 12 L102 46 Z" fill="${t.roof}" stroke="${t.trim}" stroke-width="3" stroke-linejoin="round"/>
        <!-- Cute snow icing scalloped along roof -->
        <path d="M12 45 Q22 52 32 45 Q42 52 55 45 Q68 52 78 45 Q88 52 98 45" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <!-- Door -->
        <rect x="46" y="55" width="18" height="27" rx="6" fill="${t.door}"/>
        <circle cx="59" cy="69" r="2.2" fill="#ffe07d"/>
        <!-- Little door wreath -->
        <circle cx="55" cy="62" r="4" fill="none" stroke="#3aa87d" stroke-width="2.4"/>
        <!-- Left & Right windows -->
        <rect x="25" y="53" width="14" height="14" rx="4" fill="${winFill}" stroke="#fff" stroke-width="2" ${winGlow}/>
        <rect x="71" y="53" width="14" height="14" rx="4" fill="${winFill}" stroke="#fff" stroke-width="2" ${winGlow}/>
        ${isLit ? `<text x="55" y="34" font-size="11" text-anchor="middle">✨</text>` : ''}
        <!-- Ground snow -->
        <ellipse cx="55" cy="83" rx="46" ry="5" fill="#eaf3ff"/>
      </svg>
    `;
  };

  // Close-up Delivery Success Animation Stage
  ns.getDeliverySuccessSVG = function (houseIndex) {
    const t = HOUSE_THEMES[houseIndex % HOUSE_THEMES.length];
    return `
      <svg viewBox="0 0 420 210" aria-hidden="true">
        <!-- Twinkling night sky stars -->
        <text x="48" y="34" font-size="16">⭐</text>
        <text x="360" y="42" font-size="18">✨</text>
        <text x="90" y="64" font-size="12">✨</text>

        <!-- Snow ground -->
        <ellipse cx="210" cy="204" rx="220" ry="26" fill="#fff"/>
        ${miniTree(52, 166, 0.9)}
        ${miniTree(372, 162, 0.85)}

        <!-- Big House -->
        <g transform="translate(210,126)">
          <!-- Chimney -->
          <rect x="34" y="-82" width="32" height="54" rx="4" fill="${t.chimney}"/>
          <rect x="28" y="-86" width="44" height="11" rx="5" fill="#fff"/>
          <!-- Gift dropping RIGHT into chimney! -->
          <g transform="translate(50,-138) scale(0.95)">
            <g class="anim-deliver-gift">
              ${cuteGiftBox('#ff7a89', '#ffd166')}
            </g>
          </g>
          <!-- Sparkles bursting after gift lands -->
          <g transform="translate(34,-94)"><text class="anim-burst-1" x="0" y="0" font-size="18">✨</text></g>
          <g transform="translate(50,-104)"><text class="anim-burst-2" x="0" y="0" font-size="20">💖</text></g>
          <g transform="translate(68,-92)"><text class="anim-burst-3" x="0" y="0" font-size="18">⭐</text></g>

          <!-- House Walls -->
          <rect x="-82" y="-10" width="164" height="84" rx="12" fill="${t.wall}" stroke="${t.wallDark}" stroke-width="4"/>
          <!-- Roof -->
          <path d="M-98 -4 L0 -70 L98 -4 Z" fill="${t.roof}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
          <!-- Snow icing -->
          <path d="M-94 -4 Q-70 10 -46 -4 Q-22 10 0 -4 Q22 10 46 -4 Q70 10 94 -4" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
          <!-- Lights on roof -->
          <circle cx="-55" cy="-24" r="4" fill="#ffe066"/>
          <circle cx="-28" cy="-42" r="4" fill="#ff8fa3"/>
          <circle cx="0" cy="-58" r="4" fill="#6ee7c0"/>
          <circle cx="28" cy="-42" r="4" fill="#ffe066"/>
          <circle cx="55" cy="-24" r="4" fill="#ff8fa3"/>
          <!-- Door -->
          <rect x="-18" y="20" width="36" height="54" rx="10" fill="${t.door}" stroke="#fff" stroke-width="3"/>
          <circle cx="9" cy="48" r="3.5" fill="#ffd166"/>
          <!-- Windows that LIGHT UP warmly -->
          <rect class="anim-win-light" x="-64" y="14" width="32" height="30" rx="6" fill="#5e6d9e" stroke="#fff" stroke-width="3"/>
          <rect class="anim-win-light" x="32" y="14" width="32" height="30" rx="6" fill="#5e6d9e" stroke="#fff" stroke-width="3"/>
        </g>

        <!-- Santa happily swooping over the chimney -->
        <g transform="translate(216,38) scale(0.70)">
          <g class="anim-deliver-santa">
            ${cuteSantaBody('happy')}
          </g>
        </g>
      </svg>
    `;
  };

  // Close-up Funny Wrong Animation Stage (2 hilarious variants!)
  ns.getDeliveryWrongSVG = function (houseIndex, variant) {
    const t = HOUSE_THEMES[houseIndex % HOUSE_THEMES.length];
    if (variant === 1) {
      // Variant 1: Santa slips comically off the snowy roof into a snowdrift!
      return `
        <svg viewBox="0 0 420 210" aria-hidden="true">
          <ellipse cx="210" cy="204" rx="220" ry="26" fill="#fff"/>
          ${miniTree(48, 166, 0.85)}

          <!-- House -->
          <g transform="translate(178,128)">
            <rect x="28" y="-76" width="28" height="48" rx="4" fill="${t.chimney}"/>
            <rect x="24" y="-80" width="36" height="10" rx="4" fill="#fff"/>
            <rect x="-72" y="-8" width="144" height="78" rx="12" fill="${t.wall}" stroke="${t.wallDark}" stroke-width="4"/>
            <path d="M-86 -4 L0 -64 L86 -4 Z" fill="${t.roof}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
            <path d="M-82 -4 Q-58 9 -34 -4 Q0 9 34 -4 Q58 9 82 -4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
            <rect x="-15" y="20" width="30" height="50" rx="8" fill="${t.door}" stroke="#fff" stroke-width="2.5"/>
            <rect x="-56" y="14" width="26" height="26" rx="5" fill="#707ca8" stroke="#fff" stroke-width="2.5"/>
            <rect x="30" y="14" width="26" height="26" rx="5" fill="#707ca8" stroke="#fff" stroke-width="2.5"/>
          </g>

          <!-- Funny slipping Santa tumbling into snow puff -->
          <g transform="translate(218,52) scale(0.70)">
            <g class="anim-slip-santa">
              ${cuteSantaBody('oops')}
              <g transform="translate(0,-58)">
                <g class="anim-dizzy">
                  <text x="-16" y="0" font-size="14">💫</text>
                  <text x="6" y="0" font-size="14">⭐</text>
                </g>
              </g>
            </g>
          </g>

          <!-- Snow splash puff where Santa lands -->
          <g transform="translate(322,162)">
            <g class="anim-snow-puff">
              <circle cx="-18" cy="4" r="14" fill="#ffffff"/>
              <circle cx="0" cy="-6" r="18" fill="#eaf3ff"/>
              <circle cx="18" cy="6" r="14" fill="#ffffff"/>
            </g>
          </g>

          <!-- Cheeky gift flying away -->
          <g transform="translate(226,42) scale(0.78)">
            <g class="anim-bounce-gift">
              ${cuteGiftBox('#9b8df2', '#ffd166')}
            </g>
          </g>
        </svg>
      `;
    }

    // Variant 2: Gift BOINGS right off the chimney & little snowman giggles!
    return `
      <svg viewBox="0 0 420 210" aria-hidden="true">
        <ellipse cx="210" cy="204" rx="220" ry="26" fill="#fff"/>
        ${miniTree(46, 166, 0.86)}

        <!-- House -->
        <g transform="translate(178,128)">
          <rect x="28" y="-76" width="28" height="48" rx="4" fill="${t.chimney}"/>
          <rect x="24" y="-80" width="36" height="10" rx="4" fill="#fff"/>
          <rect x="-72" y="-8" width="144" height="78" rx="12" fill="${t.wall}" stroke="${t.wallDark}" stroke-width="4"/>
          <path d="M-86 -4 L0 -64 L86 -4 Z" fill="${t.roof}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
          <path d="M-82 -4 Q-58 9 -34 -4 Q0 9 34 -4 Q58 9 82 -4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
          <rect x="-15" y="20" width="30" height="50" rx="8" fill="${t.door}" stroke="#fff" stroke-width="2.5"/>
          <rect x="-56" y="14" width="26" height="26" rx="5" fill="#707ca8" stroke="#fff" stroke-width="2.5"/>
          <rect x="30" y="14" width="26" height="26" rx="5" fill="#707ca8" stroke="#fff" stroke-width="2.5"/>
        </g>

        <!-- Silly Santa shrugging/oops -->
        <g transform="translate(216,38) scale(0.72)">
          ${cuteSantaBody('oops')}
          <text x="26" y="-40" font-size="22">💦</text>
        </g>

        <!-- Bouncing wrong gift box -->
        <g transform="translate(218,38) scale(0.88)">
          <g class="anim-bounce-gift">
            ${cuteGiftBox('#ffd166', '#ef5365')}
          </g>
        </g>

        <!-- Giggling Snowman on right watching! -->
        <g transform="translate(344,162)">
          <circle cx="0" cy="10" r="22" fill="#fff" stroke="#d5e5ff" stroke-width="2.5"/>
          <circle cx="0" cy="-16" r="15" fill="#fff" stroke="#d5e5ff" stroke-width="2.5"/>
          <polygon points="2,-16 18,-13 2,-10" fill="#ff9f43"/>
          <circle cx="-5" cy="-20" r="2.2" fill="#2f2a44"/>
          <circle cx="5" cy="-20" r="2.2" fill="#2f2a44"/>
          <path d="M-5 -10 Q0 -4 5 -10" fill="none" stroke="#ef5365" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="-12" y="-32" width="24" height="5" rx="2.5" fill="#ef5365"/>
          <rect x="-8" y="-44" width="16" height="13" rx="2.5" fill="#ef5365"/>
          <text x="-20" y="-44" font-size="15">😂</text>
        </g>

        <g transform="translate(318,162)">
          <g class="anim-snow-puff">
            <circle cx="-12" cy="4" r="12" fill="#ffffff"/>
            <circle cx="8" cy="2" r="14" fill="#eaf3ff"/>
          </g>
        </g>
      </svg>
    `;
  };
})(window.SantaGame);
