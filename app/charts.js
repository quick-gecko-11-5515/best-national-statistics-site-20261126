// Bespoke Zero-Dependency SVG Charting Engine for Statistik Indonesia
// Produces crisp, accessible, responsive vector charts readable even at thumbnail scale.

import { formatNum } from './data.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderLineChart({
  series,
  labels,
  width = 640,
  height = 212,
  unit = '',
  decimals = 2,
  highlightIndex = -1,
  minVal = null,
  maxVal = null,
}) {
  const pad = { top: 24, right: 32, bottom: 28, left: 60 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allValues = series.flatMap((s) => s.values);
  let yMin = minVal !== null ? minVal : Math.min(...allValues);
  let yMax = maxVal !== null ? maxVal : Math.max(...allValues);
  if (yMin === yMax) {
    yMin -= 1;
    yMax += 1;
  } else {
    const span = yMax - yMin;
    if (minVal === null) yMin = yMin - span * 0.16;
    if (maxVal === null) yMax = yMax + span * 0.16;
  }

  const xAt = (i) => pad.left + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);
  const yAt = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

  const ticks = 4;
  let gridSvg = '';
  for (let t = 0; t <= ticks; t++) {
    const val = yMin + ((yMax - yMin) * t) / ticks;
    const y = yAt(val);
    gridSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="#e3ddd1" stroke-width="1" stroke-dasharray="${t === 0 ? 'none' : '3 3'}"/>`;
    gridSvg += `<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5e6d7c">${esc(formatNum(val, decimals === 0 ? 0 : 1))}${esc(unit)}</text>`;
  }

  // Zero baseline when data spans negative and positive
  if (yMin < 0 && yMax > 0) {
    const y0 = yAt(0);
    gridSvg += `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#8d99a6" stroke-width="1.3"/>`;
  }

  let highlightSvg = '';
  if (highlightIndex >= 0 && highlightIndex < labels.length) {
    const hx = xAt(highlightIndex);
    highlightSvg = `<line x1="${hx.toFixed(1)}" y1="${pad.top - 6}" x2="${hx.toFixed(1)}" y2="${height - pad.bottom}" stroke="#b8332a" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="4 3"/>`;
  }

  const xLabelsSvg = labels
    .map((lbl, i) => {
      const isHi = i === highlightIndex;
      return `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" font-weight="${isHi ? '700' : '600'}" fill="${isHi ? '#b8332a' : '#4a5968'}">${esc(lbl)}</text>`;
    })
    .join('');

  let pathsSvg = '';
  series.forEach((s, sIdx) => {
    const pts = s.values.map((v, i) => [xAt(i), yAt(v)]);
    const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    if (series.length === 1) {
      const baseY = yMin < 0 && yMax > 0 ? yAt(0) : height - pad.bottom;
      const areaD = `${d} L${pts[pts.length - 1][0].toFixed(1)},${baseY.toFixed(1)} L${pts[0][0].toFixed(1)},${baseY.toFixed(1)} Z`;
      pathsSvg += `<path d="${areaD}" fill="${s.color}" fill-opacity="0.11"/>`;
    }
    pathsSvg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;

    pts.forEach(([x, y], i) => {
      const isHi = i === highlightIndex;
      const r = isHi ? 5.5 : 4;
      const isNeg = s.values[i] < 0;
      const labelY = isNeg ? y + 16 : sIdx === 0 ? y - 10 : y + 16;
      const anchor = i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle';
      const labelX = i === 0 ? (isNeg ? x + 8 : x + 6) : i === pts.length - 1 ? x - 4 : x;
      pathsSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${isHi ? s.color : '#ffffff'}" stroke="${s.color}" stroke-width="2.4"/>`;
      pathsSvg += `<text x="${labelX.toFixed(1)}" y="${Math.max(13, Math.min(height - pad.bottom - 5, labelY)).toFixed(1)}" text-anchor="${anchor}" font-size="${isHi ? '12' : '11'}" font-weight="700" fill="${s.color}">${esc(formatNum(s.values[i], decimals))}${esc(unit)}</text>`;
    });
  });

  const legendHtml = series.length > 1
    ? `<div class="chart-legend">${series.map((s) => `<span class="legend-item"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.name)}</span>`).join('')}</div>`
    : '';

  return `<div class="chart-wrap">
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(series.map((s) => s.name).join(', '))}">
      ${gridSvg}${highlightSvg}${pathsSvg}${xLabelsSvg}
    </svg>
    ${legendHtml}
  </div>`;
}

export function renderBarChart({
  values,
  labels,
  color = '#1a6b6a',
  negativeColor = '#b8332a',
  highlightIndex = -1,
  highlightColor = '#b8332a',
  width = 640,
  height = 212,
  unit = '',
  decimals = 2,
  ariaLabel = 'Grafik batang',
}) {
  const pad = { top: 28, right: 20, bottom: 34, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  let yMin = Math.min(0, ...values);
  let yMax = Math.max(0, ...values);
  const span = yMax - yMin || 1;
  yMax += span * 0.18;
  if (yMin < 0) yMin -= span * 0.18;

  const yAt = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;
  const y0 = yAt(0);

  let gridSvg = '';
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const val = yMin + ((yMax - yMin) * t) / ticks;
    const y = yAt(val);
    gridSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="#e3ddd1" stroke-width="1" stroke-dasharray="${t === 0 ? 'none' : '3 3'}"/>`;
    gridSvg += `<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5e6d7c">${esc(formatNum(val, decimals === 0 ? 0 : 1))}${esc(unit)}</text>`;
  }
  gridSvg += `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#8d99a6" stroke-width="1.3"/>`;

  const slotW = plotW / values.length;
  const barW = Math.min(62, slotW * 0.56);

  const barsSvg = values
    .map((v, i) => {
      const cx = pad.left + slotW * i + slotW / 2;
      const x = cx - barW / 2;
      const yVal = yAt(v);
      const yTop = Math.min(y0, yVal);
      const barH = Math.max(2, Math.abs(yVal - y0));
      const isHi = i === highlightIndex;
      const fill = v < 0 ? negativeColor : isHi ? highlightColor : color;
      const textY = v >= 0 ? yTop - 7 : yTop + barH + 13;
      return `
        <rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${fill}" fill-opacity="${isHi ? '1' : '0.88'}"/>
        <text x="${cx.toFixed(1)}" y="${textY.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isHi ? '#12212e' : '#324252'}">${esc(formatNum(v, decimals))}${esc(unit)}</text>
        <text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" font-weight="${isHi ? '700' : '600'}" fill="${isHi ? '#b8332a' : '#4a5968'}">${esc(labels[i])}</text>
      `;
    })
    .join('');

  return `<div class="chart-wrap">
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}">
      ${gridSvg}${barsSvg}
    </svg>
  </div>`;
}

export function renderHorizontalBarChart({
  items,
  width = 560,
  rowHeight = 32,
  labelWidth = 178,
  unit = '%',
  decimals = 2,
  defaultColor = '#1a6b6a',
  referenceValue = null,
  referenceLabel = '',
  ariaLabel = 'Grafik batang horizontal',
}) {
  const padRight = 72;
  const padTop = referenceValue !== null ? 24 : 8;
  const padBottom = 10;
  const height = padTop + items.length * rowHeight + padBottom;
  const maxAbs = Math.max(...items.map((d) => Math.abs(d.value)), referenceValue || 0, 1);
  const trackW = width - labelWidth - padRight;

  let refSvg = '';
  if (referenceValue !== null) {
    const rx = labelWidth + (referenceValue / maxAbs) * trackW;
    refSvg = `
      <line x1="${rx.toFixed(1)}" y1="${padTop - 4}" x2="${rx.toFixed(1)}" y2="${height - padBottom}" stroke="#12212e" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="${rx.toFixed(1)}" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#12212e">${esc(referenceLabel)} (${esc(formatNum(referenceValue, decimals))}${esc(unit)})</text>
    `;
  }

  const rowsSvg = items
    .map((item, i) => {
      const y = padTop + i * rowHeight;
      const barY = y + 6;
      const barH = rowHeight - 13;
      const barW = Math.max(3, (Math.abs(item.value) / maxAbs) * trackW);
      const fill = item.color || defaultColor;
      const valText = `${formatNum(item.value, decimals)}${unit}`;
      return `
        <text x="${labelWidth - 10}" y="${(y + rowHeight / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="${item.bold ? '700' : '600'}" fill="#1e2f3d">${esc(item.label)}</text>
        <rect x="${labelWidth}" y="${barY}" width="${trackW}" height="${barH}" rx="4" fill="#ece7dc"/>
        <rect x="${labelWidth}" y="${barY}" width="${barW.toFixed(1)}" height="${barH}" rx="4" fill="${fill}"/>
        <text x="${(labelWidth + barW + 7).toFixed(1)}" y="${(y + rowHeight / 2 + 4).toFixed(1)}" font-size="11.5" font-weight="700" fill="#14222f">${esc(valText)}</text>
      `;
    })
    .join('');

  return `<div class="chart-wrap">
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}">
      ${rowsSvg}${refSvg}
    </svg>
  </div>`;
}

export function renderGroupedBarChart({
  groups,
  seriesNames,
  colors = ['#8b9aa8', '#1a6b6a'],
  width = 560,
  height = 235,
  unit = '%',
  decimals = 2,
  ariaLabel = 'Grafik batang berkelompok',
}) {
  const pad = { top: 26, right: 16, bottom: 34, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const allVals = groups.flatMap((g) => g.values);
  const yMax = Math.max(100, Math.ceil(Math.max(...allVals) / 10) * 10);
  const yAt = (v) => pad.top + ((yMax - v) / yMax) * plotH;

  let gridSvg = '';
  for (let t = 0; t <= 4; t++) {
    const val = (yMax * t) / 4;
    const y = yAt(val);
    gridSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="#e3ddd1" stroke-width="1" stroke-dasharray="${t === 0 ? 'none' : '3 3'}"/>`;
    gridSvg += `<text x="${pad.left - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5e6d7c">${esc(formatNum(val, 0))}${esc(unit)}</text>`;
  }

  const slotW = plotW / groups.length;
  const barW = Math.min(34, (slotW * 0.64) / seriesNames.length);
  const gap = 5;

  const barsSvg = groups
    .map((g, gi) => {
      const groupCenter = pad.left + slotW * gi + slotW / 2;
      const totalGroupW = seriesNames.length * barW + (seriesNames.length - 1) * gap;
      const startX = groupCenter - totalGroupW / 2;
      const rects = g.values
        .map((v, si) => {
          const x = startX + si * (barW + gap);
          const y = yAt(v);
          const h = height - pad.bottom - y;
          return `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3.5" fill="${colors[si]}"/>
            <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${colors[si]}">${esc(formatNum(v, decimals))}</text>
          `;
        })
        .join('');
      return `${rects}<text x="${groupCenter.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#2c3d4c">${esc(g.label)}</text>`;
    })
    .join('');

  const legend = seriesNames
    .map((n, i) => `<span class="legend-item"><span class="legend-swatch" style="background:${colors[i]}"></span>${esc(n)}</span>`)
    .join('');

  return `<div class="chart-wrap">
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}">
      ${gridSvg}${barsSvg}
    </svg>
    <div class="chart-legend">${legend}</div>
  </div>`;
}

export function renderDonutChart({
  slices,
  centerValue,
  centerLabel,
  size = 196,
  ariaLabel = 'Grafik donat komposisi',
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const strokeW = 28;
  const circ = 2 * Math.PI * r;

  let offset = 0;
  const arcs = slices
    .map((s) => {
      const len = (s.value / total) * circ;
      const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${strokeW}" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return seg;
    })
    .join('');

  const legend = slices
    .map(
      (s) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.24rem 0;border-bottom:1px solid #f0ece3;font-size:0.8rem;">
        <span class="legend-item"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.label)}</span>
        <strong style="font-variant-numeric:tabular-nums;">${esc(formatNum(s.value, 2))}%</strong>
      </div>`,
    )
    .join('');

  return `
    <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex-shrink:0;" role="img" aria-label="${esc(ariaLabel)}">
        ${arcs}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#12212e">${esc(centerValue)}</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10.5" fill="#5e6d7c">${esc(centerLabel)}</text>
      </svg>
      <div style="flex:1;min-width:175px;">${legend}</div>
    </div>
  `;
}
