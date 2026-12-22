/** @jest-environment node */
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

/** Load the two local resources without fetching external assets. */
function openResource(file, hash = '') {
  return new JSDOM(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
    url: 'https://openmfm.org/' + file + hash,
    runScripts: 'dangerously',
    beforeParse(window) {
      // FGRManager draws a decorative background that jsdom cannot render.
      window.HTMLCanvasElement.prototype.getContext = () => ({ fillRect() {}, fillText() {} });
    },
  });
}

describe('FGR delivery timing (SMFM Consult #52, recommendations 15–18)', () => {
  const deck = openResource('decks/fetal-growth-restriction-patients/index.html', '#delivery-planning');
  const manager = openResource('microsites/FGRManager/index.html');
  const slide = deck.window.document.querySelector('#delivery-planning');
  afterAll(() => {
    manager.window.close();
    deck.window.close();
  });

  test('the article link opens the delivery table with the source visible', () => {
    expect(slide.classList.contains('active')).toBe(true);
    expect(slide.querySelector('a').href).toBe('https://pubmed.ncbi.nlm.nih.gov/32407785/');
  });

  // Check each resource against the guideline as well as against the other.
  test.each([
    [/between the 3rd and 10th.*normal umbilical artery Doppler/i, 7, 'normal', '38–39 weeks'],
    [/below the 3rd.*normal umbilical artery Doppler/i, 2, 'normal', '37 weeks'],
    [/decreased end-diastolic flow/i, 7, 'decreased', '37 weeks'],
    [/absent end-diastolic flow/i, 7, 'aedf', '33–34 weeks'],
    [/reversed end-diastolic flow/i, 7, 'redf', '30–32 weeks'],
  ])('patient and clinician guidance agree for %s', (finding, percentile, doppler, weeks) => {
    const rows = Array.from(slide.querySelectorAll('tbody tr'))
      .filter(row => finding.test(row.cells[0].textContent));
    expect(rows).toHaveLength(1);
    expect(rows[0].cells[1].textContent.trim()).toBe(weeks);
    const plan = manager.window.classify(percentile, doppler);
    expect(plan.delivery.replace(/^~/, '')).toBe(weeks);
  });
});
