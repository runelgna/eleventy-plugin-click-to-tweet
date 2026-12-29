const test = require('node:test');
const assert = require('node:assert/strict');
const plugin = require('..');

function shortcode(defaults) {
  let fn;
  plugin({ addPairedShortcode: (name, f) => { fn = f; } }, defaults);
  return (content, options, url = '/post/') => fn.call({ page: { url, inputPath: './post.md' } }, content, options);
}

test('posts the plain text of the box and links the page', () => {
  const html = shortcode({ baseUrl: 'https://example.com' })('Fish &amp; <em>chips</em>\n');
  assert.match(html, /text=Fish%20%26%20chips&amp;url=https%3A%2F%2Fexample.com%2Fpost%2F"/);
  assert.match(html, /<blockquote>Fish &amp; <em>chips<\/em><\/blockquote>/);
});

test('options', () => {
  const run = shortcode({ via: 'site' });
  assert.match(run('Hi', { hashtags: '#a, b', url: false }), /text=Hi&amp;via=site&amp;hashtags=a%2Cb"/);
  assert.match(run('Hi', '@other'), /via=other/);
  assert.match(run('Hi', { label: '<b>' }), /&lt;b&gt;/);
  assert.throws(() => run('  '), /empty in \.\/post\.md/);
});
