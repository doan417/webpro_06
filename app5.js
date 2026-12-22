"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( Number.isInteger(number) && number >= 0 && number < station2.length ) {
    station2.splice( number, 1 );
  }
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 削除でIDが欠番になっても重複しないよう，最大ID+1を採番する
  const id = station2.reduce( (max, st) => Math.max(max, st.id), 0 ) + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.redirect('/keiyo2' );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

let volleyball = [
  { id:1, number:1, name:"西田有志", team:"大阪ブルテオン", height:186, position:"OP" },
  { id:2, number:2, name:"小野寺太志", team:"サントリーサンバーズ大阪", height:202, position:"MB" },
  { id:3, number:3, name:"深津英臣", team:"ウルフドッグス名古屋", height:181, position:"S" },
  { id:4, number:4, name:"宮浦健人", team:"ウルフドッグス名古屋", height:190, position:"OP" },
  { id:5, number:5, name:"大塚達宣", team:"パワーバレー・ミラノ（イタリア）", height:195, position:"OH" },
  { id:6, number:6, name:"山内晶大", team:"大阪ブルテオン", height:204, position:"MB" },
  { id:7, number:10, name:"髙橋健太郎", team:"ジェイテクトSTINGS愛知", height:201, position:"MB" },
  { id:8, number:11, name:"富田将馬", team:"大阪ブルテオン", height:190, position:"OH" },
  { id:9, number:12, name:"髙橋 藍", team:"ボクダンカ・LUV・ルブリン（ポーランド）", height:188, position:"OH" },
  { id:10, number:13, name:"小川智大", team:"ボクダンカ・LUV・ルブリン（ポーランド）", height:176, position:"L" },
  { id:11, number:14, name:"石川祐希", team:"ジラート・バンク・アンカラ（トルコ）", height:192, position:"OH" },
  { id:12, number:15, name:"甲斐優斗", team:"大阪ブルテオン", height:200, position:"OH" },
  { id:13, number:17, name:"西本圭吾", team:"広島サンダーズ", height:188, position:"MB" },
  { id:14, number:20, name:"山本智大", team:"大阪ブルテオン", height:171, position:"L" },
  { id:15, number:21, name:"永露元稀", team:"広島サンダーズ", height:192, position:"S" },
  { id:16, number:23, name:"エバデダン ラリー", team:"大阪ブルテオン", height:195, position:"MB" },
];

// ===== バレーボール日本代表:CRUD =====
// 一覧
app.get("/volleyboll", (req, res) => {
  res.render('volleyboll', { data: volleyball });
});

// 新規登録フォーム（/volleyboll/:number より前に書くこと）
app.get("/volleyboll/create", (req, res) => {
  res.redirect('/public/volleyboll_new.html');
});

// 詳細表示
app.get("/volleyboll/:number", (req, res) => {
  const number = req.params.number;
  const detail = volleyball[number];
  if (!detail) return res.redirect('/volleyboll');
  res.render('volleyboll_detail', { id: number, data: detail });
});

// 削除処理
app.get("/volleyboll/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (Number.isInteger(number) && number >= 0 && number < volleyball.length) {
    volleyball.splice(number, 1);
  }
  res.redirect('/volleyboll');
});

// 新規登録処理
app.post("/volleyboll", (req, res) => {
  const id = Math.max(0, ...volleyball.map(p => p.id)) + 1;
  volleyball.push({
    id: id,
    number: Number(req.body.number),
    name: req.body.name,
    team: req.body.team,
    height: Number(req.body.height),
    position: req.body.position,
  });
  res.redirect('/volleyboll');
});

// 編集フォーム
app.get("/volleyboll/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = volleyball[number];
  if (!detail) return res.redirect('/volleyboll');
  res.render('volleyboll_edit', { id: number, data: detail });
});

// 更新処理
app.post("/volleyboll/update/:number", (req, res) => {
  const p = volleyball[req.params.number];
  if (p) {
    p.number = Number(req.body.number);
    p.name = req.body.name;
    p.team = req.body.team;
    p.height = Number(req.body.height);
    p.position = req.body.position;
  }
  res.redirect('/volleyboll');
});


let major = [
  { id:1, number:"17", name:"大谷翔平", team:"ロサンゼルス・ドジャース", league:"ナ・リーグ", position:"投手/DH", note:"" },
  { id:2, number:"18", name:"山本由伸", team:"ロサンゼルス・ドジャース", league:"ナ・リーグ", position:"投手", note:"" },
  { id:3, number:"11", name:"佐々木朗希", team:"ロサンゼルス・ドジャース", league:"ナ・リーグ", position:"投手", note:"" },
  { id:4, number:"27", name:"鈴木誠也", team:"シカゴ・カブス", league:"ナ・リーグ", position:"外野手", note:"2026年オフにFA．パドレスと5年契約で合意" },
  { id:5, number:"18", name:"今永昇太", team:"シカゴ・カブス", league:"ナ・リーグ", position:"投手", note:"2026年オフにFA．レンジャーズと3年契約で合意" },
  { id:6, number:"1", name:"松井裕樹", team:"サンディエゴ・パドレス", league:"ナ・リーグ", position:"投手", note:"2026年オフも残留" },
  { id:7, number:"11", name:"ダルビッシュ有", team:"サンディエゴ・パドレス", league:"ナ・リーグ", position:"投手", note:"右肘手術のため2026年は全休．去就未定" },
  { id:8, number:"34", name:"千賀滉大", team:"ニューヨーク・メッツ", league:"ナ・リーグ", position:"投手", note:"" },
  { id:9, number:"21", name:"ラーズ・ヌートバー", team:"アリゾナ・ダイヤモンドバックス", league:"ナ・リーグ", position:"外野手", note:"日系アメリカ人（侍ジャパン経験者）" },
  { id:10, number:"7", name:"吉田正尚", team:"ボストン・レッドソックス", league:"ア・リーグ", position:"外野手", note:"" },
  { id:11, number:"16", name:"菊池雄星", team:"ロサンゼルス・エンゼルス", league:"ア・リーグ", position:"投手", note:"" },
  { id:12, number:"5", name:"村上宗隆", team:"シカゴ・ホワイトソックス", league:"ア・リーグ", position:"内野手", note:"2026年からメジャー" },
  { id:13, number:"51", name:"西田陸浮", team:"シカゴ・ホワイトソックス", league:"ア・リーグ", position:"外野手", note:"" },
  { id:14, number:"7", name:"岡本和真", team:"トロント・ブルージェイズ", league:"ア・リーグ", position:"内野手", note:"2026年からメジャー" },
  { id:15, number:"45", name:"今井達也", team:"ヒューストン・アストロズ", league:"ア・リーグ", position:"投手", note:"2026年からメジャー" },
  { id:16, number:"11", name:"菅野智之", team:"コロラド・ロッキーズ", league:"ナ・リーグ", position:"投手", note:"2026年オフにFA．所属未定" },
];

// ===== 日本人メジャーリーガー:CRUD =====
// 一覧
app.get("/major", (req, res) => {
  res.render('major', { data: major });
});

// 新規登録フォーム（/major/:number より前に書くこと）
app.get("/major/create", (req, res) => {
  res.redirect('/public/major_new.html');
});

// 詳細表示
app.get("/major/:number", (req, res) => {
  const number = req.params.number;
  const detail = major[number];
  if (!detail) return res.redirect('/major');
  res.render('major_detail', { id: number, data: detail });
});

// 削除処理
app.get("/major/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (Number.isInteger(number) && number >= 0 && number < major.length) {
    major.splice(number, 1);
  }
  res.redirect('/major');
});

// 新規登録処理
app.post("/major", (req, res) => {
  const id = Math.max(0, ...major.map(p => p.id)) + 1;
  major.push({
    id: id,
    number: req.body.number,
    name: req.body.name,
    team: req.body.team,
    league: req.body.league,
    position: req.body.position,
    note: req.body.note,
  });
  res.redirect('/major');
});

// 編集フォーム
app.get("/major/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = major[number];
  if (!detail) return res.redirect('/major');
  res.render('major_edit', { id: number, data: detail });
});

// 更新処理
app.post("/major/update/:number", (req, res) => {
  const p = major[req.params.number];
  if (p) {
    p.number = req.body.number;
    p.name = req.body.name;
    p.team = req.body.team;
    p.league = req.body.league;
    p.position = req.body.position;
    p.note = req.body.note;
  }
  res.redirect('/major');
});

// ===== 私の好きなアイドル:CRUD =====
let idol = [
  { id:1, name:"ウォンヒ", yomi:"ウォンヒ", group:"ILLIT", birthday:"2007/6/26", birthplace:"韓国・釜山広域市" },
  { id:2, name:"イロハ", yomi:"イロハ", group:"ILLIT", birthday:"2008/2/4", birthplace:"東京都" },
  { id:3, name:"川本笑瑠", yomi:"かわもと えみる", group:"CUTIE STREET", birthday:"2002/4/22", birthplace:"神奈川県" },
  { id:4, name:"月足天音", yomi:"つきあし あまね", group:"FRUITS ZIPPER", birthday:"1999/10/26", birthplace:"福岡県" },
  { id:5, name:"大場花菜", yomi:"おおば はな", group:"=LOVE", birthday:"2000/2/4", birthplace:"埼玉県" },
  { id:6, name:"桐原美月", yomi:"きりはら みづき", group:"CANDY TUNE", birthday:"2003/2/21", birthplace:"茨城県" },
];

// 一覧
app.get("/idol", (req, res) => {
  res.render('idol', { data: idol });
});

// 新規登録フォーム(/idol/:number より前に書くこと)
app.get("/idol/create", (req, res) => {
  res.redirect('/public/idol_new.html');
});

// 詳細表示
app.get("/idol/:number", (req, res) => {
  const number = req.params.number;
  const detail = idol[number];
  if (!detail) return res.redirect('/idol');
  res.render('idol_detail', { id: number, data: detail });
});

// 削除処理
app.get("/idol/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (Number.isInteger(number) && number >= 0 && number < idol.length) {
    idol.splice(number, 1);
  }
  res.redirect('/idol');
});

// 新規登録処理
app.post("/idol", (req, res) => {
  const id = Math.max(0, ...idol.map(m => m.id)) + 1;
  idol.push({
    id: id,
    name: req.body.name,
    yomi: req.body.yomi,
    group: req.body.group,
    birthday: req.body.birthday,
    birthplace: req.body.birthplace,
  });
  res.redirect('/idol');
});

// 編集フォーム
app.get("/idol/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = idol[number];
  if (!detail) return res.redirect('/idol');
  res.render('idol_edit', { id: number, data: detail });
});

// 更新処理
app.post("/idol/update/:number", (req, res) => {
  const m = idol[req.params.number];
  if (m) {
    m.name = req.body.name;
    m.yomi = req.body.yomi;
    m.group = req.body.group;
    m.birthday = req.body.birthday;
    m.birthplace = req.body.birthplace;
  }
  res.redirect('/idol');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));