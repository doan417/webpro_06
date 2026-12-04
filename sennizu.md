```mermaid
flowchart LR
  list["一覧<br/>/keiyo2"]
  detail["詳細表示<br/>/keiyo2/:number"]
  edit["編集<br/>/keiyo2/edit/:number"]
  update["更新処理<br/>/keiyo2/update/:number"]
  create["新規登録<br/>/keiyo2/create"]
  createp["新規登録処理<br/>post /keiyo2"]
  del["削除処理<br/>/keiyo2/delete/:number"]

  list --> detail
  detail --> list
  detail --> edit
  edit --> list
  edit --> update
  update --> list

  list --> create
  create --> list
  create --> createp
  createp --> list

  detail --> del
  del --> list
```
# ページ遷移図

## バレーボール日本代表(volleyboll)

```mermaid
flowchart LR
  VL["一覧<br>/volleyboll"] -->|選手名| VD["詳細表示<br>/volleyboll/:number"]
  VD -->|編集| VE["編集<br>/volleyboll/edit/:number"]
  VE -->|POST| VU["更新処理<br>/volleyboll/update/:number"]
  VU --> VL
  VD -->|一覧へ戻る| VL
  VL -->|新規登録| VC["新規登録<br>/volleyboll/create"]
  VC -->|POST| VP["新規登録処理<br>POST /volleyboll"]
  VP --> VL
  VL -->|削除| VX["削除処理<br>/volleyboll/delete/:number"]
  VD -->|削除| VX
  VX --> VL
```

## ドジャース(dodgers)

```mermaid
flowchart LR
  DL["一覧<br>/dodgers"] -->|選手名| DD["詳細表示<br>/dodgers/:number"]
  DD -->|編集| DE["編集<br>/dodgers/edit/:number"]
  DE -->|POST| DU["更新処理<br>/dodgers/update/:number"]
  DU --> DL
  DD -->|一覧へ戻る| DL
  DL -->|新規登録| DC["新規登録<br>/dodgers/create"]
  DC -->|POST| DP["新規登録処理<br>POST /dodgers"]
  DP --> DL
  DL -->|削除| DX["削除処理<br>/dodgers/delete/:number"]
  DD -->|削除| DX
  DX --> DL
```