# 043 — Tennis and YouTube sentiment analysis project

December 14, 2026. User confirmed the missing IS 310 project and requested a Projects entry, relevant Skills connections, and a standalone copy on their GitHub account. They explicitly require the class repository remain untouched. In the follow-up choice they selected a standalone repository containing their tennis project, rather than a full group-repository fork.

## Source and scope

Source: [Colin's finalized dataset folder](https://github.com/CultureAsData-UIUC/is310-spring-2026-group-1/tree/main/Finalized_Datasets/Colin_Finalized_Dataset), at source main revision `d680a22e50d9810bc740d77dec562b2bd919d498`.

The README, May 15 final essay, and notebook support Python, pandas, Requests, YouTube Data API integration, derived match features, data integration, VADER sentiment scoring, Matplotlib visualization, and discussion of sampling and interpretation limits. The completed dataset contains 882 comments across 39 matches/videos focused on five players. VADER is applied as a sentiment tool; no new ML model is trained. No database, geospatial, AI-agent, or HTML-scraping claims were added for this project.

## Portfolio implementation

- Added an eleventh orbit card and matching project-directory link, preserving the existing IS 310 coursework collection as a separate entry.
- New route: `projects/tennis-youtube/`. Primary project and essay links point to the standalone repository, with a separate link crediting the original class source.
- `assets/art/tennis-youtube-card-v01.svg` is an original code-native UI graphic: tennis court, highlight player, comments, and sentiment bar. No generated bitmap, official logo asset, or source-repository image was modified. Existing card styles were followed without adopting catalog component code.
- The card appears in the Machine Learning drawer as “NLP · sentiment analysis”; the detail page explicitly describes the method as VADER scoring rather than training.
- Skills evidence added under Python, Data preparation, Data pipelines, Statistical analysis, Data visualization, and REST APIs. VADER/sentiment analysis and YouTube API/Requests appear in supporting technique lists.
- Projects CSS/JS cache versions advanced to `20261214-1`; Skills data advanced to `20261214-2`.

## Standalone repository

Created [cbertrand451/Tennis-YouTube-Sentiment-Analysis](https://github.com/cbertrand451/Tennis-YouTube-Sentiment-Analysis), public, with only Colin's finalized project folder. All ten original project files were carried over. Added a standalone README, requirements, ignore rules, and SOURCE provenance; original dataset documentation is preserved as DATA_DOCUMENTATION.md. The notebook input path now resolves to the included Data directory, and saved code-cell outputs/execution counts were cleared. CSVs, figures, and final essay remain unchanged.

The source was accessed through GET-only connector calls and a ZIP download. No class-repository write action was performed. A separate new local Git repository was initialized with only one remote: the newly created repository under cbertrand451. The prepared copy was scanned for recognizable API keys, GitHub tokens, and private-key markers before uploading; no matching credentials were found. No YouTube requests were executed.

The GitHub connector cannot create repositories. GitHub's new-repository form was used in the user's already authenticated Chrome session; creation used the personal cbertrand451 owner. No source repository settings were changed. Git CLI pushed only to the new repository. Initial standalone commit: `59ba717`.

## Verification

Browser verified the eleventh card, category filtering, card viewer, navigation to the new detail route, and all six skill-to-project links. No browser console errors or warnings were observed in the project detail view. JavaScript syntax and public static export passed. Additional final checks are recorded in the session. The portfolio itself has not been deployed by this task.
