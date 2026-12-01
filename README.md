# mark-academic-slide

A 16:9 slide template for academic talks in two formats: PowerPoint and HTML (reveal.js).

Version 1.2.0. MIT license.

Both formats share white pages, bold dark blue titles, the Okabe-Ito color palette, and the same positions and type sizes. Slides are numbered, and both print with lines for notes.

## Quick start

```bash
git clone https://github.com/oumarkme/slide_template.git
```

| Format | Start | Needs |
|---|---|---|
| PowerPoint | Double-click `pptx/template.potx`; PowerPoint opens a new copy, so the template stays unchanged. Or copy `pptx/template.pptx` and edit the copy. | PowerPoint |
| HTML | Open `html/index.html` in a browser. | A browser and a network connection |

## Contents

| Path | Content |
|---|---|
| `pptx/` | `template.potx` and `template.pptx`, the same design with six layouts: Title Slide, Title and Content, Section Header, Two Content, Title Only, and Blank. |
| `html/` | `index.html` (theme, script, and a 13-slide demo deck in one file) and its simulated demo figure. |
| `tools/` | A screenshot check for the HTML deck and the script that draws the demo figure. |

## Print for note-taking

| Format | Handout with lines | Full-page slides |
|---|---|---|
| PowerPoint | File > Print > Handouts, 3 Slides | File > Print > Full Page Slides |
| HTML | Add `?handout` to the address, then print on A4 or Letter | Add `?print-pdf` to the address, then print with margins set to none |

The HTML handout puts three slides on each page with eight note lines beside each one. Chrome keeps the fills and rules without the "Background graphics" option. Slide numbers are on by default; the title slide has none.

## PowerPoint deck

Add slides from the six layouts (Home > New Slide). Use Title Only for a slide built around one figure, with a title that states the finding in at most two lines. New slides carry a slide number, except the title slide. To show a date or a footer text, use Insert > Header & Footer.

## HTML deck

Copy `html/index.html` and put your images next to it. Each slide is one `<section>`. Leave the `<style>` and `<script>` blocks unchanged.

| Need | Write |
|---|---|
| Title page | `<section class="title" data-nonumber>` with `h1` and `div.subtitle` |
| Section page | `<section class="section">` with `h2` and `div.subtitle` |
| Normal slide | `<section>` with `h2` and `div.body` |
| Blank slide | `<section>` with your own content |
| Lists | `ul` or `ol`, up to three levels |
| Blocks | `div.block`, plus `alert-block` or `example-block`, with `strong` (title) and `p` |
| Two columns | `div.columns` with two children |
| Figure | `figure` with `img` and `figcaption.caption` |
| Table | `table` with `thead`; add `class="num"` to numeric cells |
| Math | `$...$` and `$$...$$` (KaTeX) |
| Code | `<pre><code class="language-python" data-trim data-noescape>` |
| Emphasis | `span.alert`, `em` |
| Speaker notes | `<aside class="notes">` |

Footer: `data-number` on `<div class="slides">` shows slide numbers; `data-date="..."` and `data-footer="..."` add a date and a footer text. `data-nonumber` on a slide hides its footer.

While presenting: arrow keys or Space change slides, `F` is fullscreen, `Esc` shows the overview, `S` opens the speaker view, and `?` lists all keys.

### Window size

The slide follows the shape of the window.

| Window | Slide (px) |
|---|---|
| 16:9 or wider | 720 high, up to 1728 wide |
| Between 4:3 and 16:9 | 1280 wide, taller than 720 |
| Narrower than 4:3, such as a phone held upright | 720 to 1280 wide, so text is relatively larger; columns stack when the slide is under 1000 wide |

If a slide's content does not fit, its text shrinks to as little as 55%. Split slides that need more. Printing uses 1280 x 720 slides.

## Design

Positions are px on the 1280 x 720 grid; 1 pt is 4/3 px.

* Left and right edge of text and footer: 97.6 px from the slide edge.
* Titles: bold, dark blue `#003959` (the theme blue, 50% darker); 40 pt on the title slide, 36 pt on section headers, and 28 pt elsewhere.
* Other type: 24, 20, and 18 pt for list levels 1 to 3; 12 pt footer. Body line spacing is single.
* Text is `#1F2328`; footer and section descriptions are `#4D5258`.
* Theme accents: blue `#0072B2`, vermillion `#D55E00`, bluish green `#009E73`, orange `#E69F00`, sky blue `#56B4E9`, and reddish purple `#CC79A7`.

## Fonts

| Format | Latin | Traditional Chinese | Code |
|---|---|---|---|
| PowerPoint | Aptos | Microsoft JhengHei | Not set by the template |
| HTML | Arial (fallback Helvetica, Liberation Sans) | Microsoft JhengHei, PingFang TC, or Noto Sans CJK TC | Consolas, Menlo, or DejaVu Sans Mono |

In the HTML deck, text and code use installed fonts, and math uses the KaTeX fonts. Line breaks differ between the formats because Arial is wider than Aptos. Aptos is a Microsoft cloud font; older or offline PowerPoint may substitute it. reveal.js 6.0.2 and KaTeX 0.19.1 load from jsDelivr.

## Test

`node tools/html_to_png.cjs html/index.html <out_dir> [WxH] [playwright_dir]` saves one PNG per slide at the given window size and reports slides that shrink or overflow. It needs Node.js 18 or later and Playwright with Chromium. `python tools/make_demo_figure.py html/demo-concordance.png` redraws the demo figure (matplotlib and NumPy).

## Credits

The palette is from Okabe and Ito (2008), *Color Universal Design*, https://jfly.uni-koeln.de/color/. reveal.js and KaTeX are MIT licensed.

Author: Jen-Hsiang Ou, Ph.D. Released under the MIT license (`LICENSE`).
