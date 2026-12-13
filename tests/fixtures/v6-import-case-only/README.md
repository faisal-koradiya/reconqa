# Fixture: case-only wording conflict (benchmark v6)

A copy of ReconQA's own import report from benchmark v6, run 1 (Gitea, a public open-source app),
with its work file, atlas and knowledge base. The report lists T008 under "Matches the app" although
the old case quotes 'The Webhook has been removed.' and the app says "The webhook has been removed.".
`tests/import.test.mjs` checks that `check-import` now reports exactly that, and nothing else.
