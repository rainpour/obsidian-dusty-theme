# Dusty

An Obsidian theme of old paper and specks of dust where what you reach for comes clean.

![Dusty in light and dark](docs/screenshot.png)

- **Old paper by day and an attic by lamplight at night.** Warm light and dark modes with an ochre accent.
- **Specks of dust settle on every pane.**
- **What you don't reach for fades.** Ribbon icons and tabs and the status bar fade a little and come clean when you hover or use them.
- **Headings set like an old book's** in a serif.

Want the window's edges browned like an old book's too? Try [Dirty](https://github.com/rainpour/obsidian-dirty-theme).

Dusty is made for [Dusty](https://github.com/rainpour/obsidian-dusty), the plugin where notes and tasks and buttons you've neglected gather dust. Its dust shares the theme's ochre. Each works without the other.

## Settings

With the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin you can turn off:

- **Clean pages:** the specks of dust.
- **Crisp interface:** the fading of icons and tabs.
- **Plain headings:** the serif headings.

## Development

The dust is an SVG data URI in `theme.css`. Change them in `bin/textures.mjs` then write them in with:

```sh
node bin/textures.mjs
```

Link this folder into a vault's `.obsidian/themes/Dusty` to try it.

## License

[MPL 2.0](LICENSE.txt)
