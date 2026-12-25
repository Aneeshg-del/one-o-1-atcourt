/**
 * Organic asymmetrical SVG liquid wave path generators.
 * Used for both horizontal hero flavour transitions and full-width chocolate drip dividers.
 */

// Viscous ease matching thick coffee / syrup / fruit purée acceleration and settle
export function viscousEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Generates an organic multi-peak vertical wave edge sweeping horizontally across a 100×100 viewBox.
 * direction = 1  -> sweeps right-to-left (incoming flavour enters from right edge)
 * direction = -1 -> sweeps left-to-right (incoming flavour enters from left edge)
 */
export function buildLiquidClipPath(progress, direction = 1, seed = 0) {
  const p = Math.max(0, Math.min(1, progress));
  // Amplitude peaks strongly mid-transition and flattens smoothly at both ends (0 and 1)
  const amp = Math.sin(p * Math.PI) * 18;
  // Slightly overshoot edge at t=0 and t=1 so no sliver remains
  const base =
    direction === 1 ? 116 - p * 132 : -16 + p * 132;

  const points = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const y = (i / steps) * 100;
    // Asymmetrical multi-harmonic organic lobe pattern (avoids obvious uniform sine waves)
    const wave =
      Math.sin(i * 1.15 + seed * 1.7 + p * 4.2) * 0.55 +
      Math.cos(i * 2.35 - seed * 0.9 - p * 3.1) * 0.32 +
      Math.sin(i * 0.58 + 1.2 + p * 2.0) * 0.28;
    const x = base + wave * amp * (direction === 1 ? -1 : 1);
    points.push([x, y]);
  }

  let edgeD = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const mx = ((x0 + x1) / 2).toFixed(2);
    const my = ((y0 + y1) / 2).toFixed(2);
    edgeD += ` Q ${x0.toFixed(2)} ${y0.toFixed(2)} ${mx} ${my}`;
  }
  const last = points[points.length - 1];
  edgeD += ` L ${last[0].toFixed(2)} ${last[1].toFixed(2)}`;

  // Closed polygon for clip-path reveal
  const fillD =
    direction === 1
      ? `${edgeD} L 122 100 L 122 0 Z`
      : `${edgeD} L -22 100 L -22 0 Z`;

  return { fillD, edgeD };
}

// Irregular organic chocolate-drip SVG paths (1440×140 viewBox)
export const DRIP_PATHS = {
  // Hero bottom dripping down onto warm cream menu
  top: {
    fill:
      "M0,0 L1440,0 L1440,56 C1390,56 1372,102 1344,102 C1312,102 1304,48 1264,48 C1226,48 1208,124 1172,124 C1134,124 1126,64 1084,64 C1044,64 1020,94 988,94 C950,94 940,42 894,42 C846,42 830,132 786,132 C740,132 730,68 688,68 C646,68 632,104 590,104 C548,104 532,46 488,46 C444,46 426,118 386,118 C346,118 332,58 292,58 C248,58 232,96 196,96 C158,96 144,44 98,44 C56,44 38,88 0,88 Z",
    highlight:
      "M1370,66 C1362,88 1352,96 1344,96 M1204,76 C1194,104 1184,116 1172,116 M826,80 C816,112 802,124 786,124 M424,72 C414,98 400,110 386,110 M228,68 C218,82 208,90 196,90",
  },
  // Warm cream menu bottom dipping into dark chocolate canopy above the Café Interior
  bottom: {
    fill:
      "M0,140 L1440,140 L1440,68 C1396,68 1378,24 1338,24 C1298,24 1284,82 1244,82 C1202,82 1180,14 1138,14 C1094,14 1076,76 1030,76 C986,76 968,36 924,36 C878,36 862,92 816,92 C768,92 746,18 700,18 C652,18 634,74 590,74 C544,74 522,30 478,30 C434,30 416,88 372,88 C326,88 308,22 264,22 C218,22 198,80 156,80 C112,80 94,38 52,38 C24,38 12,56 0,60 Z",
    highlight:
      "M1364,42 C1352,32 1344,30 1338,30 M1168,34 C1156,22 1146,20 1138,20 M732,36 C718,24 708,24 700,24 M296,40 C282,28 272,28 264,28",
  },
};
