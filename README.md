# リハ総論 解説動画（全5本）
`index.html` を開くと一覧が出ます。各動画は `1.html`〜`5.html`（スペース=再生/停止、←→=場面、C=字幕、F=全画面）。

- 直すとき：せりふ=`_tools/script.py`、絵=`scenes1.js`〜`scenes5.js`、共通の絵=`parts.js`、見た目=`app.css`
- 声の作り直し：`python3 _tools/script.py` → `python3 _tools/tts_batch.py submit 1/s3_02`（本/場面_行）→ `… fetch` → `_tools/assemble.py` → `_tools/build.py`
- 登場人物Aさんと経過は架空です。過去問の番号は画面に表示しています。
