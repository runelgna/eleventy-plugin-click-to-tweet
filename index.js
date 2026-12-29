const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const plain = (html) => html
  .replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, dec, hex, name) => (
    dec ? String.fromCodePoint(+dec) : hex ? String.fromCodePoint(parseInt(hex, 16)) : entities[name] ?? all))
  .replace(/\s+/g, ' ')
  .trim();

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function render(content, options, page) {
  const { text, url, via, hashtags = [], label, className, baseUrl } = options;
  const quote = text || plain(content);
  if (!quote) throw new Error(`clicktotweet is empty in ${page?.inputPath ?? 'a template'}`);

  const link = url === false ? '' : url || (baseUrl && page?.url ? new URL(page.url, baseUrl).href : '');
  const tags = (Array.isArray(hashtags) ? hashtags : String(hashtags).split(','))
    .map((t) => t.trim().replace(/^#/, '')).filter(Boolean);
  const query = [['text', quote], ['url', link], ['via', via && via.replace(/^@/, '')], ['hashtags', tags.join(',')]]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&');

  // One line, no blank lines, so Markdown leaves the markup alone.
  return `<figure class="${escapeHtml(className)}"><blockquote>${content.trim().replace(/\s*\n\s*/g, ' ')}</blockquote>`
    + `<a href="${escapeHtml(`https://x.com/intent/tweet?${query}`)}" target="_blank" rel="noopener nofollow">${escapeHtml(label)}</a></figure>`;
}

module.exports = function clickToTweet(eleventyConfig, defaults = {}) {
  const base = { shortcode: 'clicktotweet', label: 'Post this on X', className: 'ctt', ...defaults };
  eleventyConfig.addPairedShortcode(base.shortcode, function (content, options) {
    // Liquid passes positional strings only, so a plain string is read as "via".
    const own = typeof options === 'string' ? { via: options } : options || {};
    return render(content, { ...base, ...own }, this.page);
  });
};
