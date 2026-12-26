# AIトリビア

研究論文から集めたAIのトリビアを、ゲームのロード画面風に見せるSPA。SvelteKit＋TypeScript製。

## 使い方

```bash
npm install
```

```bash
npm run dev
```

http://localhost:42567 で開く。

| コマンド | 内容 |
|---|---|
| `npm run check` | 型チェック |
| `npm run build` | `build/` に静的ファイルを出力 |
| `npm run preview` | 出力した本番版を http://localhost:42568 で確認 |
| `npm run data` | トリビアを点検し、`docs/trivia/trivia.md` を作り直す |

## 操作
- 「次のトリビア」または `→`：次へ（「なぜ？」は一拍おいて自動で出る）
- `←`：前へ
- `Space`：一時停止・再生
- 題名の横のしおり：お気に入りの付け外し。このブラウザに保存され、「一覧」の先頭に並ぶ
- 「資料の数」：件数、論文数、発表年などの内訳
- 「一覧」：題名、本文、論文名、著者、年で絞り込める
- 「−」「＋」ボタン、または `-` `+` キー：切り替わる速さを0.5〜3倍で変える（次回も同じ速さで始まる）
- OSで「動きを減らす」を設定している場合は、一時停止した状態で始まる

## 構成
- `data/trivia.json`：トリビアの元データ。画面も一覧ドキュメントもここから作る。出典の論文名・著者・年は必須（年はarXivでの初公開年）
- `src/routes/+page.svelte`：ロード画面
- `src/lib/`：挿絵、歩く動物、詳細パネル、表示時間の計算
- `docs/sources/`：出典と確認状況

## ライセンス
- コード、文書、データ：[MIT](LICENSE)。データは画面の「資料の数」からJSONでダウンロードできる（許諾文は[data/LICENSE](data/LICENSE)から同梱）
- 論文の題名・著者・年・URLは、arXivのメタデータ（[CC0 1.0](https://info.arxiv.org/help/api/tou.html)）による。論文の本文や要旨はデータに含めない
- フォント（Dela Gothic One、Zen Maru Gothic）：MITの対象外で、SIL OFL 1.1。許諾文は `static/licenses/` にあり、サイトと一緒に配信する

## 公開するとき
`npm run deploy` で、点検、型チェック、ビルドをしてからCloudflare Workersに公開する。設定は `wrangler.jsonc`。初回は `npx wrangler login` でログインする。
