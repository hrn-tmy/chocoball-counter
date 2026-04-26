# API定義書

## 共通仕様

### エラーレスポンス

全エンドポイント共通のエラーレスポンス形式。

```json
{
  "message": "エラーの説明"
}
```

| HTTPステータス              | 用途                                   |
| --------------------------- | -------------------------------------- |
| `400 Bad Request`           | バリデーションエラー・不正なパラメータ |
| `404 Not Found`             | 対象リソースが存在しない               |
| `500 Internal Server Error` | サーバー内部エラー                     |

---

## フェーズ1：コア記録機能

### 記録

| メソッド | パス               | 概要                                                     | 呼び出し元                           |
| -------- | ------------------ | -------------------------------------------------------- | ------------------------------------ |
| GET      | `/records`         | 記録一覧取得（ページネーション・絞り込みパラメータ対応） | メイン画面 表示時                    |
| POST     | `/records`         | 記録登録                                                 | 記録モーダル「記録する」ボタン押下時 |
| PUT      | `/records/:id`     | 記録更新                                                 | 編集モーダル「更新する」ボタン押下時 |
| DELETE   | `/records/:id`     | 記録削除                                                 | メイン画面 削除ボタン押下時          |
| GET      | `/records/summary` | サマリー取得（累計・金銀エンゼル数）                     | メイン画面 表示時                    |

#### GET /records クエリパラメータ

| パラメータ     | 型        | 概要                                       |
| -------------- | --------- | ------------------------------------------ |
| `page`         | integer   | ページ番号（デフォルト: 1）                |
| `per_page`     | integer   | 取得件数（デフォルト: 20、最大: 20）       |
| `date_from`    | date      | 日付の絞り込み開始                         |
| `date_to`      | date      | 日付の絞り込み終了                         |
| `nickname_ids` | integer[] | ユーザーの絞り込み                         |
| `flavor_ids`   | integer[] | フレーバーの絞り込み                       |
| `angels`       | string[]  | エンゼルの絞り込み（`なし` / `銀` / `金`） |

#### GET /records レスポンス

```json
{
  "data": [
    {
      "id": 1,
      "nickname": { "id": 1, "name": "トモヤ" },
      "flavor": { "id": 1, "name": "ピーナッツ" },
      "angel": "銀",
      "eatenAt": "2026-04-27"
    }
  ],
  "total": 25,
  "page": 1,
  "perPage": 20
}
```

#### POST /records リクエスト

```json
{
  "nicknameId": 1,
  "flavorId": 1,
  "angel": "銀",
  "eatenAt": "2026-04-27"
}
```

#### POST /records レスポンス `201 Created`

```json
{
  "id": 1,
  "nickname": { "id": 1, "name": "トモヤ" },
  "flavor": { "id": 1, "name": "ピーナッツ" },
  "angel": "銀",
  "eatenAt": "2026-04-27"
}
```

#### PUT /records/:id リクエスト

```json
{
  "nicknameId": 1,
  "flavorId": 1,
  "angel": "銀",
  "eatenAt": "2026-04-27"
}
```

#### PUT /records/:id レスポンス `200 OK`

POST と同じ構造。

#### DELETE /records/:id レスポンス `204 No Content`

#### GET /records/summary レスポンス

```json
{
  "total": 42,
  "goldCount": 0,
  "silverCount": 3,
  "silverTarget": 5
}
```

---

### フレーバー

| メソッド | パス       | 概要               | 呼び出し元                            |
| -------- | ---------- | ------------------ | ------------------------------------- |
| GET      | `/flavors` | フレーバー一覧取得 | 記録モーダル・絞り込みモーダル 表示時 |

#### GET /flavors レスポンス

```json
{
  "data": [
    { "id": 1, "name": "ピーナッツ" },
    { "id": 2, "name": "いちご" }
  ]
}
```

---

### ニックネーム

| メソッド | パス         | 概要                 | 呼び出し元                            |
| -------- | ------------ | -------------------- | ------------------------------------- |
| GET      | `/nicknames` | ニックネーム一覧取得 | 記録モーダル・絞り込みモーダル 表示時 |

#### GET /nicknames レスポンス

```json
{
  "data": [
    { "id": 1, "name": "トモヤ" },
    { "id": 2, "name": "ユウ" }
  ]
}
```

---

## フェーズ2：ニックネーム管理

| メソッド | パス             | 概要             | 呼び出し元           |
| -------- | ---------------- | ---------------- | -------------------- |
| POST     | `/nicknames`     | ニックネーム登録 | ニックネーム管理画面 |
| PUT      | `/nicknames/:id` | ニックネーム更新 | ニックネーム管理画面 |
| DELETE   | `/nicknames/:id` | ニックネーム削除 | ニックネーム管理画面 |

#### POST /nicknames リクエスト

```json
{ "name": "サキ" }
```

#### POST /nicknames レスポンス `201 Created`

```json
{ "id": 3, "name": "サキ" }
```

#### PUT /nicknames/:id リクエスト・レスポンス

POST と同じ構造。レスポンスは `200 OK`。

#### DELETE /nicknames/:id レスポンス `204 No Content`

---

## フェーズ3：グループ機能

| メソッド | パス                               | 概要                               | 呼び出し元              |
| -------- | ---------------------------------- | ---------------------------------- | ----------------------- |
| POST     | `/groups`                          | グループ作成                       | グループ管理画面        |
| GET      | `/groups/:id`                      | グループ詳細・メンバー取得         | グループ管理画面 表示時 |
| POST     | `/groups/:id/members`              | メンバー追加                       | グループ管理画面        |
| DELETE   | `/groups/:id/members/:nickname_id` | メンバー削除                       | グループ管理画面        |
| GET      | `/groups/:id/progress`             | 銀エンゼル進捗取得（合計・貢献度） | メイン画面 表示時       |

#### POST /groups リクエスト

```json
{ "name": "チョコ部", "target": 5 }
```

#### POST /groups レスポンス `201 Created`

```json
{ "id": 1, "name": "チョコ部", "target": 5 }
```

#### GET /groups/:id レスポンス

```json
{
  "id": 1,
  "name": "チョコ部",
  "target": 5,
  "members": [
    { "id": 1, "name": "トモヤ" },
    { "id": 2, "name": "ユウ" }
  ]
}
```

#### POST /groups/:id/members リクエスト

```json
{ "nicknameId": 3 }
```

#### POST /groups/:id/members レスポンス `201 Created`

GET /groups/:id と同じ構造。

#### DELETE /groups/:id/members/:nickname_id レスポンス `204 No Content`

#### GET /groups/:id/progress レスポンス

```json
{
  "groupId": 1,
  "silverTotal": 3,
  "target": 5,
  "contributions": [
    { "nickname": { "id": 1, "name": "トモヤ" }, "silverCount": 2 },
    { "nickname": { "id": 2, "name": "ユウ" }, "silverCount": 1 }
  ]
}
```
