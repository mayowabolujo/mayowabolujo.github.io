# Mayowa Bolujo

[Portfolio](https://mayowabolujo.github.io/) · [Technical inventory](PROJECTS.md) · [Python baseline and tests](revalue/README.md)

I’m a software engineering student at Seneca Polytechnic in Toronto, working toward a career in machine learning after servicing electronics in Lagos. This portfolio includes three engineering notes.

- [The missing first sample](https://mayowabolujo.github.io/work/circuit/) compares a C++ simulation with an ideal circuit.
- [What is a repair worth?](https://mayowabolujo.github.io/work/repair/) separates a collaborative proposal, an interactive calculation and a synthetic model.
- [What did the model get right?](https://mayowabolujo.github.io/work/evaluation/) examines test data and cluster assignments in Azure Machine Learning.

## Updating the portfolio

1. Edit the corresponding field in `editor/content.json`. Project panels and timeline entries are HTML fragments. For a new case study or article, copy a notes entry and set a unique lowercase slug. Use a 1200 × 630 project graphic with an accurate alt description or omit image and alt. Omit demo and source if unavailable. Only include public information. The notes list, pages, metadata and sitemap are generated together.
2. Use `editor/home.tmpl` for page structure. For a new simulation, add a labelled button and matching panel in the same order, then add its behaviour in `main.js`. Keep the current three location markers in sync with the timeline. Keep the public PDF at `Mayowa-Bolujo.pdf` so saved links stay valid.
3. Run `python editor/build.py` then `python -m http.server 8000`. Review the [local preview](http://localhost:8000/editor/preview.html) and run its checks. Test keyboard focus, reduced motion, links and the résumé. Check the new page at phone width. After publishing, run both checks at /editor/preview.html on the live site. Keep any ownership verification file or home template tag intact. Remove obsolete output folders when retiring a slug.
4. Commit the edited files together with generated HTML and sitemap. GitHub Pages serves the root of main directly. No server runtime, database, API key or paid service is needed. For a rollback, revert the change in a new commit.

The chart reads 1,000 recorded samples. Repair breaks even at $220. A $15 receipt with both items taxable totals $16.95. See [project notes](PROJECTS.md) for limits and authorship. Original coursework stays private. Self-hosted font licences are in assets.
