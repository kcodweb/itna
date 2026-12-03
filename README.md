# ITNA: Integrated Temporal Network Analysis

**How long, when, and what came next, in one figure.**

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24771437.svg)](https://doi.org/10.5281/zenodo.24771437)

**Website:** https://kcodweb.github.io/itna/

**Cite:** Bansal, K., & Rajendran, R. (2026). *ITNA: Integrated Temporal Network Analysis* [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24771437

Load a coded log of what learners did and when, and get one network that shows:

- **how long** learners spent in each behaviour (the size of each disc),
- **when** in the session each behaviour happened (a clock ring of bars around each disc),
- **what came next** (arrows from one behaviour to the next),
- **when each link happened** (arrows swell where the link happened, coloured from early to late).

It works with self-regulated learning codes, collaboration moves, clickstream events and other coded episodes, over minutes, hours or days. Everything runs in your browser: your file is never uploaded.

![Example figure](preview.png)

## Start here

| | |
|---|---|
| **Open the tool** | [kcodweb.github.io/itna/app/](https://kcodweb.github.io/itna/app/), or open `app/index.html` from this folder |
| **Try the sample** | [kcodweb.github.io/itna/app/?sample](https://kcodweb.github.io/itna/app/?sample) loads 30 synthetic learners |
| **Manual** | [`manual/index.html`](manual/index.html): prepare your data, build the figure, read it, change the settings, export |
| **Insights guide** | [`manual/insights.html`](manual/insights.html): what to look for, how to check it, and how to write it up |

## Quick start

1. **Upload.** Drop a CSV or TSV file onto the page, or paste rows from a spreadsheet.
2. **Check.** See how each column was read. Rename, merge or leave out codes if you need to.
3. **Explore.** Step through the session, click a disc to see its links, compare groups, and save the figure as PNG or SVG.

## What your file needs

One row per coded episode, with the column names in the first row.

| Column | What it holds | Needed? |
|---|---|---|
| `learner` | A pseudonymous ID, such as `S01` | Yes |
| `behaviour` | The code, such as `Planning` | Yes |
| `start` | When the episode began | Yes |
| `end` | When it ended. Without it, an episode lasts until the learner's next one | No |
| `group` | A condition, class or cohort | No |

```csv
learner,behaviour,start,end
S01,Planning,09:00:00,09:02:40
S01,Monitoring,09:02:40,09:03:30
S01,Debugging,09:03:45,09:07:10
```

Times can be plain numbers (read as minutes), `12:30` (minutes and seconds), `09:12:30` (clock time) or a date and time such as `2026-03-01T09:12:30`. Write `09:12:00`, not `09:12`, for a clock time. Other column names, such as `student_id`, `activity` or `timestamp`, are recognised too.

## Use it offline

In the tool, open **About** and click **Download the tool (HTML)** to save it as one file. Open that file in Chrome, Edge, Firefox or Safari. It needs no installation and no internet connection.

## Privacy

Your file is read in the browser and never uploaded. The page loads only its font from Google Fonts and uses no analytics. It remembers your last log in your browser so it opens on your figure next time; **About → Clear saved data** removes it. The optional AI reading sends only the numbers behind the current figure, never your rows or learner IDs, and only when you press **Read this figure**. Use pseudonymous IDs with real student data.

## What it is, and what it is not

The links follow the ground-to-response logic of ordered network analysis (ONA) over a moving window. The figure is **descriptive**: it does not normalise, reduce dimensions or test differences between groups. Differences between time frames or groups are exploratory; for statistical comparisons, use ONA or transition network analysis.

## The project website

The site has no build step and no server code. Serve this folder with any static host, such as GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `app/index.html` | The tool: one self-contained file |
| `manual/` | Manual and insights guide |
| `assets/` | Site styles, script and example figures |

## For developers

```
npm install
npm test               # smoke tests against the real tool
npm run site-figures   # re-export the example figures in assets/img/ from the built-in sample
```


## Cite

If you use ITNA in your work, please cite it:

> Bansal, K., & Rajendran, R. (2026). *ITNA: Integrated Temporal Network Analysis* [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24771437

```bibtex
@software{bansal_itna_2026,
  author    = {Bansal, Karan and Rajendran, Ramkumar},
  title     = {{ITNA}: Integrated Temporal Network Analysis},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24771437},
  url       = {https://doi.org/10.5281/zenodo.24771437}
}
```

This DOI always points to the latest version. To cite a specific version, use the DOI on its [Zenodo record](https://doi.org/10.5281/zenodo.24771437) (v1.0.0: [10.5281/zenodo.24771438](https://doi.org/10.5281/zenodo.24771438)). GitHub's **Cite this repository** button gives the same citation in other formats.

## Licence

The code is released under the [MIT licence](LICENSE).
