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