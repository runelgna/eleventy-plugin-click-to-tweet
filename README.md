# eleventy-plugin-click-to-tweet

A quote box your readers can post to X in one click, as an Eleventy shortcode. It renders plain HTML: no client JavaScript, no tracking, no embeds.

```sh
npm install eleventy-plugin-click-to-tweet
```

```js
// eleventy.config.js
import clickToTweet from 'eleventy-plugin-click-to-tweet';

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(clickToTweet, {
    baseUrl: 'https://example.com', // adds the page link to the post
    via: 'yourname',
  });
}
```

With a CommonJS config, use `require('eleventy-plugin-click-to-tweet')`.

```njk
{% clicktotweet %}The best post you wrote this year is still in your drafts.{% endclicktotweet %}

{% clicktotweet { hashtags: "11ty,webdev", url: false } %}No link on this one.{% endclicktotweet %}
```

Markdown files use Liquid by default, where a shortcode takes plain values only: `{% clicktotweet "yourname" %}` sets `via`. For the full options in Markdown, set `markdownTemplateEngine: "njk"`.

| Option | Default | |
|---|---|---|
| `baseUrl` | | Your site address, plugin setting only |
| `text` | content of the box | Use it when the posted text should differ from the quote |
| `url` | current page | Pass `false` for no link |
| `via`, `hashtags` | | Added to the post |
| `label` | `Post this on X` | Link text |
| `className` | `ctt` | Class on the box |
| `shortcode` | `clicktotweet` | Shortcode name, plugin setting only |

## Styling

Copy `click-to-tweet.css` from the package, or write your own rules for `.ctt`. The file reads `--ctt-background`, `--ctt-border`, `--ctt-color`, `--ctt-link` and `--ctt-radius`.

The link uses X's official [web intent](https://docs.x.com/x-for-websites/post-button/guides/web-intent) URL. X [counts any link as 23 characters](https://docs.x.com/fundamentals/counting-characters), so keep the quote under about 250. For a one-off box without a plugin, use the [Click to Tweet Generator](https://twigor.com/tools/click-to-tweet-generator/) by Twigor, who maintains this plugin.

MIT license. Not affiliated with X Corp.
