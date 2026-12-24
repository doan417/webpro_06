# 管理者向け仕様書（男子バレーボール日本代表，日本人メジャーリーガー，私の好きなアイドル）

## このシステムについて
本書は，システムを立ち上げて運用する管理者向けの仕様書である．3つのシステムは1つのプログラム（`app5.js`）で動くため，管理者向け仕様書は1つにまとめる．
`app5.js` には授業の演習用のページ（`/keiyo2` など）も含まれるが，本書の対象外とする．

## インストール方法

### 動作環境
仕様書作成時に，次の環境で動作を確認した．

| 項目 | 内容 |
|---|---|
| Node.js | 22.24.0（Linux） |
| Express | 4.22.3 |
| EJS | 3.1.10 |
| Webブラウザ | Google Chrome，Safari など |

データベースは使わない．

### 手順
1. 公式サイト（https://nodejs.org）から Node.js のLTS版を入れる．`npm` も一緒に入る．
2. ターミナルを開き，バージョンが表示されることを確認する．
   ```bash
   node -v
   npm -v
   ```
3. ソースコードを取得し，フォルダに移動する．
   ```bash
   git clone https://github.com/doan417/webpro_06.git
   cd webpro_06
   ```
4. 必要なパッケージをインストールする．
   ```bash
   npm install
   ```
5. 次のファイルがそろっていることを確認する．

| ファイル | 内容 |
|---|---|
| `app5.js` | サーバ本体 |
| `views/volleyboll.ejs`，`volleyboll_detail.ejs`，`volleyboll_edit.ejs` | バレーボールの一覧，詳細，編集画面 |
| `views/major.ejs`，`major_detail.ejs`，`major_edit.ejs` | メジャーリーガーの一覧，詳細，編集画面 |
| `views/idol.ejs`，`idol_detail.ejs`，`idol_edit.ejs` | アイドルの一覧，詳細，編集画面 |
| `public/volleyboll_new.html`，`major_new.html`，`idol_new.html` | 新規登録フォーム |

## 起動方法
1. `app5.js` があるフォルダに移動する．
2. 次のコマンドを実行する．
   ```bash
   node app5.js
   ```
3. `Example app listening on port 8080!` と表示されることを確認する．
4. Webブラウザで次のアドレスを開き，一覧が表示されれば起動は成功である．

| システム | アドレス |
|---|---|
| バレーボール | http://localhost:8080/volleyboll |
| メジャーリーガー | http://localhost:8080/major |
| アイドル | http://localhost:8080/idol |

起動中はターミナルを閉じないこと．`npm start` は別のプログラムを起動するため使わない．

### ポート番号の変更
`app5.js` の次の行の `8080` を書き換える．
```javascript
app.listen(8080, () => console.log("Example app listening on port 8080!"));
```

### 他のパソコンから利用する場合
アドレスの `localhost` をサーバのIPアドレスに変え，ファイアウォールでポート8080の通信を許可する．

## 起動できない場合

| 症状 | 原因 | 対処 |
|---|---|---|
| `Cannot find module 'express'`（または `'ejs'`） | パッケージが未インストール | `npm install` を実行する |
| `Cannot find module '…/app5.js'` | 別のフォルダで実行している | `webpro_06` に移動して実行する |
| `command not found: node` | Node.js が未インストール | インストールし，ターミナルを開き直す |
| `EADDRINUSE` | ポート8080が使用中 | 下の手順で対処する |
| `Failed to lookup view` | 別のフォルダで起動した，またはファイルがない | 正しいフォルダで起動し直し，`views` を確認する |

### ポート8080が使用中の場合
前に起動したサーバが残っていないか確認し，残っていれば `Ctrl`+`C` で止める．見つからない場合は次で探して終了する．

| OS | 探すコマンド | 終了するコマンド |
|---|---|---|
| Mac，Linux | `lsof -i :8080` | `kill 番号` |
| Windows | `netstat -ano \| findstr :8080` | `taskkill /PID 番号 /F` |

`番号` は探したときに表示されるPIDである．

## 終了方法
1. サーバを起動しているターミナルを選ぶ．
2. `Ctrl`+`C` を押す．
3. コマンドを入力できる状態に戻れば終了である．

注意：終了すると，追加，編集，削除した内容は消え，初期データ（バレーボール16件，メジャーリーガー16件，アイドル6件）に戻る．

## 分かっている不具合

### 3つのシステムの不具合

| 不具合 | 内容 | 対処 |
|---|---|---|
| IDが再び使われる | 最大のIDを削除した後に追加すると，同じIDが付く | 操作には影響しない |
| 入力の検査が不十分 | 検査はブラウザ側だけで，サーバ側では行わない | 画面のフォームから入力する |
| 誰でも変更できる | ログインがなく，削除のURLを直接開くと確認なしで削除される | インターネットには公開しない |
| 対象がずれる | 複数人が同時に削除すると，別のデータを操作する場合がある | 操作の前に一覧を読み込み直す |
| データが保存されない | 終了すると初期状態に戻る | 必要な内容は控えておく |

## 関連情報
- 開発者向け仕様書：[バレーボール](kaihatu1.md)、[メジャーリーガー](kaihatu2.md)、[アイドル](kaihatu3.md)
- 利用者向け仕様書：[riyousya.md](riyousya.md)
- ソースコード：<https://github.com/doan417/webpro_06>