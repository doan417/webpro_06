# 開発者向け仕様書：日本人メジャーリーガー

## 概要

### 目的
日本人メジャーリーガーの情報を一覧で表示し、詳細表示、追加、編集、削除ができるWebアプリケーションである。本書は、改良・保守する開発者向けに、データ構造、ページ遷移、各リソースの機能を説明する。

### 使用技術

| 項目 | 内容 |
|---|---|
| 実行環境 | Node.js |
| Webフレームワーク | Express |
| テンプレートエンジン | EJS |
| データの保存先 | 変数 `major`（配列）。データベースは使わない |
| ポート番号 | 8080 |

JavaScriptファイル（`app5.js`）の先頭には `"use strict";` を記述している。

### 起動方法
```bash
node app5.js
```
起動後、http://localhost:8080/major を開くと一覧が表示される。

### ファイル構成

| ファイル | 内容 |
|---|---|
| `app5.js` | データとルーティング（先頭に `"use strict";`） |
| `views/major.ejs` | 一覧画面 |
| `views/major_detail.ejs` | 詳細画面 |
| `views/major_edit.ejs` | 編集画面 |
| `public/major_new.html` | 新規登録フォーム |

## データ構造

### 変数
`major` はオブジェクトの配列で、1要素が1件を表す。初期データは16件である。データは変数内にあるため、サーバを再起動すると初期状態に戻る。

### 項目
| 項目名 | 内容 | 型 | 入力 |
|---|---|---|---|
| id | 識別番号（追加時に `majorNextId` の値を付与） | 数値 | 追加時に自動で付与。変更不可 |
| number | 背番号 | 文字列 | 任意 |
| name | 選手名 | 文字列 | 必須 |
| team | 所属 | 文字列 | 必須 |
| league | リーグ | 文字列 | 任意 |
| position | ポジション | 文字列 | 必須 |
| note | 備考 | 文字列 | 任意 |

### データの例
```javascript
{ id:1, number:"17", name:"大谷翔平", team:"ロサンゼルス・ドジャース", league:"ナ・リーグ", position:"投手/DH", note:"" }
```

### idと添字
`id` は画面に表示する番号で、追加時は `majorNextId` の値が付き（付けた後に1増やす）、変更はできない。一方、リソース名の `:number` は配列の添字（0始まり）である。削除すると後ろのデータの添字が1つずつ前にずれるが、`id` は変わらない。

## リソース名と機能

### リソース名の一覧

| 機能 | メソッド | リソース名 | 使用するファイル・処理後の表示 |
|---|---|---|---|
| 一覧 | GET | /major | `major.ejs` |
| 新規登録 | GET | /major/create | `major_new.html` へリダイレクト |
| 詳細表示 | GET | /major/:number | `major_detail.ejs` |
| 削除 | GET | /major/delete/:number | 一覧へリダイレクト |
| 新規登録処理 | POST | /major | 一覧へリダイレクト |
| 編集 | GET | /major/edit/:number | `major_edit.ejs` |
| 更新処理 | POST | /major/update/:number | 一覧へリダイレクト |

`/major/create` は `/major/:number` より先に定義する。

### keiyo2との対応
リソース名の形とページ遷移は京葉線システム（keiyo2）に合わせ、3システムで統一している。

### keiyo2と異なる点

keiyo2と異なる点とその理由を以下に示す。

1. 削除のリンクは、詳細表示に加えて一覧にも置いている。詳細を開かずに削除できるようにするためである。
2. 追加画面へのリンクは「新規登録」という名前で、一覧の表の上に置いている。データが多くても、すぐに見つけられるようにするためである。
3. 新規登録処理の後は、画面を直接表示せず一覧へリダイレクトする。再読み込みで同じデータが重複して登録されるのを防ぐためである。
4. `id` は「配列の長さ + 1」ではなく `majorNextId` で付ける。削除の後に追加しても `id` が重複しないようにするためである。

## ページ遷移

### 遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 新規登録画面: 新規登録リンク
    新規登録画面 --> 新規登録処理: 登録ボタン
    新規登録処理 --> 一覧表示: リダイレクト
    新規登録画面 --> 一覧表示: 一覧に戻るリンク
    一覧表示 --> 詳細表示: 選手名からリンク
    詳細表示 --> 一覧表示: 一覧に戻るリンク
    詳細表示 --> 編集画面: 編集リンク
    編集画面 --> 更新処理: 更新ボタン
    更新処理 --> 一覧表示: リダイレクト
    編集画面 --> 一覧表示: 一覧に戻るリンク
    一覧表示 --> 削除処理: 削除リンク
    詳細表示 --> 削除処理: 削除リンク
    削除処理 --> 一覧表示: リダイレクト
```

### 遷移の一覧

| 遷移元 | 遷移先 | 操作 | メソッドとリソース名 |
|---|---|---|---|
| 一覧表示 | 詳細表示 | 選手名のリンク | GET /major/:number |
| 一覧表示 | 新規登録画面 | 新規登録リンク | GET /major/create |
| 新規登録画面 | 新規登録処理 | 登録ボタン | POST /major |
| 詳細表示 | 編集画面 | 編集リンク | GET /major/edit/:number |
| 編集画面 | 更新処理 | 更新ボタン | POST /major/update/:number |
| 一覧表示、詳細表示 | 削除処理 | 削除リンク | GET /major/delete/:number |
| 各処理 | 一覧表示 | （自動） | リダイレクト /major |
| 詳細表示、編集画面、新規登録画面 | 一覧表示 | 選手一覧に戻るリンク | GET /major |

## リソースごとの機能の詳細

### 一覧（GET /major）
全件を表で表示する（ID、背番号、選手名、所属、削除の操作）。選手名は詳細表示へのリンクで、上部に新規登録リンクがある。

### 新規登録（GET /major/create）
`/public/major_new.html` へリダイレクトする。入力項目は `number`, `name`, `team`, `league`, `position`, `note` で、送信先は `POST /major` である。

### 詳細表示（GET /major/:number）
添字で指定したデータの全項目と、編集、削除、選手一覧に戻るのリンクを表示する。存在しない番号を指定するとエラーになる。

### 削除（GET /major/delete/:number）
削除リンクを押すとすぐに実行される。`splice` で1件削除し、一覧へリダイレクトする。番号が正しいかのチェックはしていない。

### 新規登録処理（POST /major）
`majorNextId` をidにして配列の末尾に追加し、`majorNextId` を1増やして、一覧へリダイレクトする。

### 編集（GET /major/edit/:number）
現在の値が入ったフォームを表示する。存在しない番号を指定するとエラーになる。

### 更新処理（POST /major/update/:number）
id以外の各項目を上書きして一覧へリダイレクトする。指定した番号のデータがない場合はエラーになる。

## 動作確認
`curl` で確認できる。
```bash
curl http://localhost:8080/major
curl http://localhost:8080/major/0
curl -i -d "number=99&name=test&team=test&league=test&position=test&note=" http://localhost:8080/major
curl -i http://localhost:8080/major/delete/0
curl -i -d "number=99&name=test&team=test&league=test&position=test&note=" http://localhost:8080/major/update/0
```

## 既知の制約
- 入力の検査はブラウザ側の `required` だけで、サーバ側では行っていない。
- 削除をGETで行うため、リンクを押したりURLを開いたりすると、確認なしで削除される。
- 添字で指定するため、複数人が同時に操作すると意図しないデータを変更・削除する可能性がある。

## 関連情報
- 開発者向け仕様書：[バレーボール](kaihatu1.md)、[アイドル](kaihatu3.md)
- 管理者向け仕様書：[kanrisya.md](kanrisya.md)
- 利用者向け仕様書：[riyousya.md](riyousya.md)
- ソースコード：<https://github.com/doan417/webpro_06>