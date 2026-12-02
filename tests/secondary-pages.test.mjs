import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = relativePath => readFileSync(join(root, relativePath), 'utf8');

const indexHtml = read('index.html');
const publicationsHtml = read('publications.html');
const contactHtml = read('contact.html');

for (const [pageName, html] of [
  ['publications', publicationsHtml],
  ['contact', contactHtml],
]) {
  assert.match(
    html,
    /<link rel="icon" type="image\/png" href="assets\/images\/favicon-haokai-line\.png" \/>/,
    `expected ${pageName} to use the local Haokai line-art asset as its favicon`,
  );
  assert.doesNotMatch(html, /data:image\/svg\+xml[\s\S]*%3EHD%3C/);
}

assert.match(
  publicationsHtml,
  /<link rel="canonical" href="https:\/\/haokaiding\.com\/publications\.html" \/>/,
  'expected publications page to define a canonical URL',
);
assert.match(
  publicationsHtml,
  /<meta property="og:title" content="Publications · Haokai Ding" \/>/,
  'expected publications page to define Open Graph metadata',
);
assert.match(
  publicationsHtml,
  /<meta name="twitter:card" content="summary" \/>/,
  'expected publications page to define a Twitter card',
);
assert.match(
  publicationsHtml,
  /<time id="lastUpdated" datetime="\d{4}-\d{2}-\d{2}">\d{4}-\d{2}-\d{2}<\/time>/,
  'expected publications page to expose an explicit content update date',
);
assert.match(
  publicationsHtml,
  /<h2>overview<\/h2>/,
  'expected publications page to include a compact overview section before the paper list',
);
assert.match(
  publicationsHtml,
  /2025(?:–202[67])? snapshot/i,
  'expected publications page to include a snapshot summary',
);
assert.match(
  publicationsHtml,
  /Calibrate Before Correcting: Test-Time Adaptation for Spatial-Spectral Fusion[\s\S]*AAAI 2027/,
  'expected publications page to include the accepted AAAI 2027 paper',
);
assert.match(
  publicationsHtml,
  /Google Scholar<\/a>[\s\S]*ORCID<\/a>[\s\S]*CV<\/a>/,
  'expected publications page to include quick links for scholar, ORCID, and CV',
);
assert.match(
  publicationsHtml,
  /<strong>Haokai Ding<\/strong>, Wenzeng Zhang\*[\s\S]*IROS 2025 Oral/,
  'expected the corrected IROS authorship and oral designation',
);
assert.match(
  publicationsHtml,
  /<strong>Haokai Ding<\/strong>, Zhaohan Chen, Tao Yang\*, Wenzeng Zhang\*[\s\S]*CASE 2025 Oral/,
  'expected the corrected CASE authorship and oral designation',
);
assert.match(
  publicationsHtml,
  /<strong>Haokai Ding<\/strong>, Jiaqi Fan, Zixuan Zhu, Yongzhu Zhao, Kai Chen\*, Wenzeng Zhang\*[\s\S]*ICARM 2025/,
  'expected the corrected ICARM authorship without an obsolete co-first marker',
);

assert.match(
  contactHtml,
  /<link rel="canonical" href="https:\/\/haokaiding\.com\/contact\.html" \/>/,
  'expected contact page to define a canonical URL',
);
assert.match(
  contactHtml,
  /<meta property="og:title" content="Contact · Haokai Ding" \/>/,
  'expected contact page to define Open Graph metadata',
);
assert.match(
  contactHtml,
  /<meta name="twitter:card" content="summary" \/>/,
  'expected contact page to define a Twitter card',
);
assert.match(
  contactHtml,
  /<h1>contact<\/h1>/i,
  'expected contact page to expose a real h1 title',
);
assert.match(
  contactHtml,
  /<time id="lastUpdated" datetime="\d{4}-\d{2}-\d{2}">\d{4}-\d{2}-\d{2}<\/time>/,
  'expected contact page to expose an explicit content update date',
);
assert.match(
  contactHtml,
  /<h2>research contact<\/h2>/i,
  'expected contact page to include a research-contact guidance section',
);
assert.match(
  contactHtml,
  /When (?:emailing:|reaching out by email,)[\s\S]*include your affiliation/i,
  'expected contact page to explain what context to include in outreach emails',
);
assert.doesNotMatch(
  contactHtml,
  /Best for:/i,
  'expected the research-contact section to remove the extra collaboration guidance line',
);
assert.doesNotMatch(
  contactHtml,
  /primary inbox/i,
  'expected the research-contact section to remove the inbox preference line',
);
assert.match(
  contactHtml,
  /assets\/images\/ditang-wechat-qr\.jpg/,
  'expected contact page to include the WeChat QR image asset',
);
assert.match(
  contactHtml,
  /data-image="assets\/images\/ditang-rednote-qr\.jpg"[\s\S]*>RedNote<\/button>/,
  'expected the contact page to preserve the RedNote QR link',
);
assert.match(
  contactHtml,
  />Wechat</i,
  'expected contact page to provide a Wechat trigger in the contact links line',
);
assert.match(
  contactHtml,
  /class="inline-link image-link"[\s\S]*data-image="assets\/images\/ditang-wechat-qr\.jpg"[\s\S]*>Wechat</i,
  'expected the Wechat trigger to point at the QR image via modal data attributes',
);
assert.match(
  contactHtml,
  /id="contact"[\s\S]*assets\/images\/ditang-wechat-qr\.jpg[\s\S]*id="research-contact"/,
  'expected the WeChat QR to appear in the main contact block before the research-contact section',
);
assert.match(
  contactHtml,
  /id="imageModal"[\s\S]*id="imageViewer"/i,
  'expected contact page to include an in-page image modal for the WeChat QR',
);
assert.doesNotMatch(
  contactHtml,
  /<img[\s\S]*ditang-wechat-qr\.jpg/i,
  'expected the WeChat QR image to stop rendering inline on the page',
);

assert.doesNotMatch(
  indexHtml,
  /http:\/\/www\.moe\.gov\.cn/,
  'expected the remaining Ministry of Education link to use https',
);

console.log('secondary-page checks passed');
