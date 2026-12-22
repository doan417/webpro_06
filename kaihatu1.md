# 開発者向け仕様書：男子バレーボール日本代表

## 1. 概要
男子バレーボール日本代表の一覧表示、詳細表示、追加、変更、削除を行う。サーバは `app5.js`である。
データは変数 `volleyball` に記録するため、サーバを再起動すると初期状態に戻る。

## 2. データ構造
`volleyball` はオブジェクトの配列で、1要素が1件を表す。

| プロパティ | 内容 | 型 | 入力 |
|---|---|---|---|
| id | 識別番号（追加時に最大値+1を付与） | 数値 | 不可 |
| number | 背番号 | 数値 | 必須 |
| name | 選手名 | 文字列 | 必須 |
| team | 所属 | 文字列 | 必須 |
| height | 身長(cm) | 数値 | 必須 |
| position | ポジション | 文字列 | 必須 |

## 3. ページ遷移

```mermaid
flowchart LR
  L["一覧 /volleyboll"] -->|選手名をクリック| D["詳細 /volleyboll/:number"]
  L -->|新規登録| C["新規登録 /volleyboll/create"]
  C -->|登録| P["POST /volleyboll"]
  P --> L
  D -->|編集| E["編集 /volleyboll/edit/:number"]
  E -->|更新| U["POST /volleyboll/update/:number"]
  U --> L
  L -->|削除・確認でOK| X["/volleyboll/delete/:number"]
  D -->|削除・確認でOK| X
  X --> L
  D -->|選手一覧に戻る| L
  C -->|選手一覧に戻る| L
  E -->|選手一覧に戻る| L
```

## 4. HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理後の表示 |
|---|---|---|---|
| 一覧表示 | GET | /volleyboll | `views/volleyboll.ejs` |
| 詳細表示 | GET | /volleyboll/:number | `views/volleyboll_detail.ejs` |
| 追加フォーム | GET | /volleyboll/create | `public/volleyboll_new.html` へリダイレクト |
| 追加 | POST | /volleyboll | 一覧へリダイレクト |
| 編集フォーム | GET | /volleyboll/edit/:number | `views/volleyboll_edit.ejs` |
| 変更 | POST | /volleyboll/update/:number | 一覧へリダイレクト |
| 削除 | GET | /volleyboll/delete/:number | 一覧へリダイレクト |

- `:number` はidではなく配列の添字（0始まり）である。削除すると後ろのデータの添字が1つずつ前にずれる。
- `/volleyboll/create` は `/volleyboll/:number` より前に定義する。
- リソース名とページ遷移は、バレーボール、メジャーリーガー、アイドルの3システムで統一している。

## 5. 機能の詳細
- **一覧表示**：全件を表形式で表示する（ID、背番号、選手名、削除の操作）。
- **詳細表示**：全項目を表示し、編集と削除のリンクを置く。
- **追加**：フォームの値を新しいidとともに配列の末尾に追加する。
- **変更**：指定した添字のデータをフォームの値で上書きする。idは変わらない。
- **削除**：ブラウザの確認画面（`confirm`）でOKを押すと、`splice` で配列から取り除く。
- **存在しない番号**：詳細表示と編集は一覧へリダイレクトする。変更と削除は何もせず一覧へリダイレクトする。

## 6. 制限事項
- 入力の検査はブラウザ側（`required` と `type`）だけで、サーバ側では行っていない。
- 削除をGETで行っているため、URLを直接開くと確認なしで削除される。
- 添字で指定するため、複数人が同時に操作すると意図しないデータを変更・削除する可能性がある。