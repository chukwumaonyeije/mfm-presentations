/** @jest-environment node */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const root = path.join(__dirname, '..');
const { presentations } = require('../landing-page/data/presentations.json');
const library = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

describe('OpenMFM companion guides', () => {
  let dom, doc, cards, pairs;
  beforeAll(async () => {
    // jsdom's CSS parser predates container queries. These tests cover the DOM and filter logic.
    const markup = library.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
    dom = new JSDOM(markup, {
      url: 'https://openmfm.org/library?tag=Paired+guides',
      runScripts: 'dangerously'
    });
    doc = dom.window.document;
    await new Promise(resolve => dom.window.addEventListener('load', resolve));
    cards = [...doc.querySelectorAll('.presentations:not(#microsites-container) .card')];
    pairs = [...doc.querySelectorAll('.guide-set')];
  });
  afterAll(() => dom.window.close());

  test('the library and homepage feed agree on order, audiences and destinations', () => {
    expect(cards.map(c => c.querySelector('a').getAttribute('href')))
      .toEqual(presentations.map(p => p.href));
    expect(pairs.length).toBeGreaterThan(1);
    expect(presentations.filter(p => p.patientHref || p.physicianHref)).toHaveLength(2 * pairs.length);
    for (const pair of pairs) {
      const guides = [...pair.querySelectorAll('.guide-pair')];
      expect(guides).toHaveLength(2);
      const index = cards.indexOf(guides[0]);
      const entries = presentations.slice(index, index + 2);
      expect(entries[0].href).not.toBe(entries[1].href);
      expect(entries.filter(p => p.patientHref)).toHaveLength(1);
      expect(entries.filter(p => p.physicianHref)).toHaveLength(1);
      guides.forEach((card, i) => {
        const entry = entries[i];
        const other = entries[1 - i].href;
        const labels = ['Physician guide', 'Patient guide'];
        if (entry.physicianHref) labels.reverse();
        const links = [...card.querySelectorAll('.button-group > a')].slice(0, 2);
        expect(links.map(a => a.textContent.trim())).toEqual(labels);
        expect(links.map(a => a.getAttribute('href'))).toEqual([entry.href, other]);
        expect(entry.patientHref || entry.physicianHref).toBe(other);
        expect(fs.existsSync(path.resolve(root, entry.href))).toBe(true);
      });
    }
  });

  test('the paired filter shows both companions, while ordinary tags match individual cards', () => {
    const visible = () => cards.filter(c => !c.classList.contains('hidden'));
    expect(visible()).toHaveLength(2 * pairs.length);
    expect(visible().every(c => c.classList.contains('guide-pair'))).toBe(true);
    const filter = doc.querySelector('#tag-filter');
    doc.querySelector('#searchBox').value = 'Previable PPROM';
    filter.dispatchEvent(new dom.window.Event('change'));
    expect(visible()).toHaveLength(2);
    doc.querySelector('#searchBox').value = '';
    filter.value = 'Patient Education';
    filter.dispatchEvent(new dom.window.Event('change'));
    expect(visible().length).toBeGreaterThan(0);
    expect(visible().every(c => [...c.querySelectorAll('.tag')].some(t => t.textContent.trim() === filter.value))).toBe(true);
    doc.querySelector('#tab-interactive').click();
    expect([...filter.options].some(option => option.value === 'Paired guides')).toBe(false);
    doc.querySelector('#tab-presentations').click();
    expect(visible()).toHaveLength(presentations.length);
  });
});
