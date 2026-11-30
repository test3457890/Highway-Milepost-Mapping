# Application screenshots

The six images were captured from the running application with Chromium in [verification run 46326855473](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46326855473), tested commit `a8222998b9875750a4d341ca45ee70c2ae9ae5c3`. Browser network access to external providers was blocked during testing. Actual national Census-derived boundaries are shown; live road and sign records were not loaded for these captures. The synthetic offline corridor is not depicted as real highway data.

- [National overview, Graphite](01-national-graphite.png)
- [National overview, Paper](02-national-paper.png)
- [Essential workspace, Paper](03-essential-paper.png)
- [Technical workspace, Graphite](04-technical-graphite.png)
- [Offline national overview](05-offline-national.png)
- [Mobile view](06-mobile.png)

The publication workflow copies the original captures without editing them. Reproduce using `python scripts/capture-ui.py`.