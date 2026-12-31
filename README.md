# HORIZON（ホライズン）

留学アドバイザーと、留学を考える人をつなぐメディアサイト（Next.js App Router / Tailwind CSS v4）。
トラックドライバー版（`../driver_interview`）のコードを土台に、画像生成したデザインカンプ（`design/*.png`）を見本にして組んだもの。

メディア名の由来は「水平線」。留学を考える人にとって海外は「まだ見えない向こう側」で、アドバイザーはそこを知っている人、という意味を重ねている
（施工管理版 TRUSS・トラックドライバー版 AXLE と並ぶシリーズ）。由来の説明は TOP の「HORIZONとは」にある。
カンプ（`design/*.png`）は改名前の仮称「Study Abroad Advisors」のまま。

## 起動

```bash
npm install
npm run dev -- -p 3459   # http://localhost:3459
npm run build            # 本番ビルド
```

## ページ

| URL | 内容 | ファイル | カンプ |
| --- | --- | --- | --- |
| `/` | TOP | `src/app/page.tsx` | `design/TOP.png` |
| `/advisors` | アドバイザーを探す（絞り込み・並び替え） | `src/app/advisors/page.tsx` / `src/components/SearchPanel.tsx` | `design/探すページ.png` |
| `/advisors/[id]` | 個人ページ | `src/app/advisors/[id]/page.tsx` | `design/個人ページ.png` |

## 色

色は `src/app/globals.css` の `@theme` にまとめてある（`ocean` = 濃い青、`accent` = 明るい青 など）。
ヒーローに重ねている青空のグラデーションは各ページの「ヒーロー」部分に直接書いてある。

## 人物データの追加・編集

`src/lib/advisors.ts` の `advisors` 配列に追記する。**新しい人のページを作るときは `docs/個人ページ作成指示書.md` の手順に沿って進める。**`make()` が共通文面を補うので、
名前・留学の種類・得意な国・キャッチコピーなど最小限の項目だけで1ページできる。
架空のモック人物（藤井・岡田・西村・林・森田・木村）は削除済み。いま載っているのは取材した人だけ。
`hidden: true` を付けた人はサイトに出ない（データは残る）。**いまサイトに出ているのは、たむらけんじさんだけ。**石田さんは `hidden: true` で非表示にしている。
- 石田 二郎さん（株式会社WLP）: 原稿 `HORIZON_WLP_石田さんインタビュー記事_修正版.docx` と WLP 公式サイト・八洲学園のプレスリリースをもとに作成。
  写真はご本人提供のもの（`design/photos-original/ishida-hero.png`＝ヒーロー、`ishida-gym.png`＝01とカード、`ishida-fair.png`＝02）。
- たむらけんじさん（TAMU-LA）: 原稿 `HORIZON_田村様インタビュー記事.docx` の構成・文言をそのまま掲載（ご本人の修正1か所を反映）。名前と窓口は TAMU-LA 公式サイトと Instagram で確認。
  写真はご本人提供のもの（`design/photos-original/tamura-*.png`。元の写真は `source/`）。一覧カードのカバーは `design/covers/tamura.html`。筆文字はまだ作っていない。
  個人ページの 02 の写真は `passionPhoto` で人ごとに差し替えられる（ないときは共通の `counseling.webp`）。
  筆文字の画像がない人は、キャッチが明朝体の文字で出る（`lettering.json` に入れば自動で画像に切り替わる）。

## 写真・書き文字

- サイトが読むのは `public/images/*.webp`。
- 元画像（PNG）は `design/photos-original/` と `design/lettering/`、デザインカンプは `design/`。
- 元画像を足したり差し替えたりしたら `python3 scripts/build-images.py` を実行する。
  - `hero-<id>.png`（16:9・人物は右寄せ・左は余白）から、カード用の `portrait-<id>.webp` も自動で切り出す。
  - `lettering/top.png`・`search.png`・`hero-<id>.png`（黒地に白の筆ペン文字・2行）は背景を透明にし、
    行の分割位置を `src/lib/lettering.json` に書き出す。

## 未対応（仮のもの）

- 「お問い合わせに進む」の宛先は仮の `mailto:contact@example.com`。
- 特集・インタビューの独立ページは未作成（TOP内のセクションへリンク）。
- 汎用の写真（キャンパス・相談の様子など）は画像生成したもの。
