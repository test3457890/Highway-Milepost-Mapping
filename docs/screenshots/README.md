# Screenshots

Version 0.4.2 requires new application captures. The old synthetic corridor screenshot predates the redesign and should not be used to represent the national interface.

Run `python -m pip install playwright`, `python -m playwright install chromium`, then `python scripts/capture-ui.py` from the repository. It captures Graphite, Paper, Essential, Technical, offline overview and mobile views, using the actual local application with remote network requests blocked. It verifies 51 state paths, state selection, fallback and offline demonstration behavior. It does not validate live GIS or street tiles. No screenshots from this revision have been captured by this commit.
