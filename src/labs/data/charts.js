import { groupNames } from './dataset.js';
import { normalize } from './metrics.js';
import { categories } from './generative.js';

const NS = 'http://www.w3.org/2000/svg';
function node(tag, attrs = {}, text) {
  const element = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  if (text !== undefined) element.textContent = text;
  return element;
}
function svg(width, height, label) {
  const element = node('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label });
  element.append(node('title', {}, label));
  return element;
}
const colors = { negative: '#536777', common: '#146b61', rare: '#985923' };

export function scatter(container, points, predictions = null, selectedId = null, neighborIds = []) {
  const chart = svg(460, 340, predictions ? 'Test fisso: forme per gruppo reale, anelli per predizione; errori segnati con una croce. Dati completi nella tabella dei campioni.' : 'Training set sintetico: negativi, positivi comuni e positivi rari. Dati completi nella tabella dei campioni.');
  chart.append(node('rect', { x: 45, y: 18, width: 390, height: 270, rx: 4, fill: '#f5f8f7' }));
  const x = value => 45 + value * 390, y = value => 288 - value * 270;
  for (const tick of [0, .25, .5, .75, 1]) {
    chart.append(node('line', { x1: x(tick), x2: x(tick), y1: 18, y2: 288, stroke: '#dce5e1', 'stroke-width': .8 }));
    chart.append(node('line', { x1: 45, x2: 435, y1: y(tick), y2: y(tick), stroke: '#dce5e1', 'stroke-width': .8 }));
  }
  for (const tick of [0, .5, 1]) {
    chart.append(node('text', { x: x(tick), y: 308, 'text-anchor': 'middle', class: 'data-axis' }, String(tick).replace('.', ',')));
    chart.append(node('text', { x: 32, y: y(tick) + 4, 'text-anchor': 'end', class: 'data-axis' }, String(tick).replace('.', ',')));
  }
  chart.append(node('text', { x: 240, y: 331, 'text-anchor': 'middle', class: 'data-axis' }, 'Caratteristica X · unità astratte'));
  chart.append(node('text', { x: 14, y: 155, transform: 'rotate(-90 14 155)', 'text-anchor': 'middle', class: 'data-axis' }, 'Caratteristica Y · unità astratte'));
  const highlighted = new Set(neighborIds);
  points.forEach((point, index) => {
    const cx = x(point.x), cy = y(point.y), color = colors[point.group];
    const group = node('g');
    group.append(node('title', {}, `${point.id}: ${groupNames[point.group]}; X ${point.x.toFixed(3)}, Y ${point.y.toFixed(3)}${predictions ? `; predetto ${predictions[index].label === 1 ? 'positivo' : 'negativo'}` : ''}`));
    if (predictions) group.append(node('circle', { cx, cy, r: 6, fill: 'none', stroke: predictions[index].label === 1 ? '#146b61' : '#263b4e', 'stroke-width': 1.4 }));
    if (point.group === 'negative') group.append(node('circle', { cx, cy, r: 2.8, fill: color }));
    else group.append(node('path', { d: point.group === 'common' ? `M${cx},${cy - 4}l4,7h-8Z` : `M${cx},${cy - 4}l4,4-4,4-4,-4Z`, fill: color }));
    if (predictions && predictions[index].label !== point.label) group.append(node('path', { d: `M${cx - 3},${cy - 3}l6,6m0,-6-6,6`, stroke: '#a03233', 'stroke-width': 1.8 }));
    if (point.id === selectedId || highlighted.has(point.id)) group.append(node('circle', { cx, cy, r: 9, fill: 'none', stroke: '#142a36', 'stroke-width': 1.8, 'stroke-dasharray': point.id === selectedId ? 'none' : '2 2' }));
    chart.append(group);
  });
  container.replaceChildren(chart);
}

export function distributions(container, reference, pure, mixed, {rareOnly=false}={}) {
  const chart = svg(840, rareOnly?210:458, rareOnly?'Focus sulle due categorie rare, con scala percentuale esplicita. Le otto categorie complete restano nella tabella.':'Frequenze delle otto categorie nel riferimento iniziale, nello scenario A e nello scenario B. Tutti i conteggi sono nella tabella sottostante.');
  const values = [normalize(reference), normalize(pure), normalize(mixed)];
  const indices=rareOnly?[6,7]:categories.map((_,i)=>i);
  const maximum=rareOnly?Math.ceil(Math.max(.05,...values.flatMap(series=>indices.map(i=>series[i])))*20)/20:1;
  const defs = node('defs'), pattern = node('pattern', { id: 'data-bar-stripe', width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
  pattern.append(node('rect', { width: 5, height: 5, fill: '#e3eaf0' }), node('line', { x1: 0, x2: 0, y1: 0, y2: 5, stroke: '#526b80', 'stroke-width': 3 }));
  defs.append(pattern); chart.append(defs);
  const left = 95, width = 660;
  for (const tick of [0, .25, .5, .75, 1]) {
    chart.append(node('line', { x1: left + width * tick, x2: left + width * tick, y1: 25, y2: rareOnly?170:423, stroke: '#e3e9e6' }));
    chart.append(node('text', { x: left + width * tick, y: rareOnly?200:448, 'text-anchor': 'middle', class: 'data-axis',...(rareOnly?{style:'font-size:16px'}:{}) }, `${Number((tick * maximum * 100).toFixed(2))}%`));
  }
  indices.forEach((i,row) => {
    const category=categories[i],top = 30 + row * (rareOnly?80:49),stride=rareOnly?18:12,labelOffset=rareOnly?12:8;
    chart.append(node('text', { x: 12, y: top + 18, class: 'data-category-label' }, category));
    if (i >= 6) chart.append(node('text', { x: 12, y: top + 33, class: 'data-axis' }, 'rara'));
    values.forEach((series, j) => {
      chart.append(node('text', { x: 82, y: top + j * stride + labelOffset, 'text-anchor': 'end', class: 'data-axis',...(rareOnly?{style:'font-size:16px'}:{}) }, ['Rif.', 'A', 'B'][j]));
      chart.append(node('rect', { x: left, y: top + j * stride, width: width * series[i]/maximum, height: rareOnly?12:8, fill: ['#dbe2e4', 'url(#data-bar-stripe)', '#146b61'][j] }));
      chart.append(node('text', { x: left + width * series[i]/maximum + 6, y: top + j * stride + labelOffset, class: 'data-axis',...(rareOnly?{style:'font-size:16px'}:{}) }, `${(series[i] * 100).toFixed(1).replace('.', ',')}%`));
    });
  });
  container.replaceChildren(chart);
}
