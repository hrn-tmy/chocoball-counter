# フェーズ1 バックエンド実装タスク

## 概要

コア記録機能に必要なバックエンドの実装タスク一覧。
技術スタック: Go / PostgreSQL / sqlc / golang-migrate

---

## セットアップ

- [x] `go mod init` でモジュール初期化
- [x] `.env.example` 作成（DB接続情報・ポート番号）
- [x] `pkg/response` に JSON レスポンスヘルパー・エラーレスポンスヘルパー実装
- [x] `cmd/api/main.go` にサーバー起動処理実装（ポート: 8080）
- [x] `log/slog` でアプリケーションロガー初期化（JSON形式・起動時にポート・DB接続情報をログ出力）
- [x] CORS ミドルウェア実装（localhost:3000 を許可）
- [x] リクエストログミドルウェア実装（メソッド・パス・ステータスコード・レイテンシを `slog` で出力）

---

## DB マイグレーション（db/migrations/）

- [x] `000001_create_nicknames.up.sql` / `.down.sql`
- [x] `000002_create_flavors.up.sql` / `.down.sql`
- [x] `000003_create_angel_type.up.sql` / `.down.sql`（ENUM型定義）
- [x] `000004_create_records.up.sql` / `.down.sql`
- [x] インデックス: `records(nickname_id)`, `records(eaten_at)`

---

## sqlc クエリ（db/query/）

- [x] `nicknames.sql` — GetAll
- [x] `flavors.sql` — GetAll
- [x] `records.sql` — Insert / Update / Delete / GetByID / ListWithFilters / Summary
- [ ] `sqlc.yaml` 設定ファイル作成
- [ ] `sqlc generate` 実行・生成コードを `internal/infrastructure/persistence/` に配置

> **注記**: SQLクエリファイルは作成済み。ただし `sqlc generate` は未実行。リポジトリ層は pgx を直接使用して実装したため、現状は sqlc 生成コードに依存していない。

---

## ドメイン層（internal/domain/）

- [x] `entity/record.go` — Record エンティティ定義
- [x] `entity/nickname.go` — Nickname エンティティ定義
- [x] `entity/flavor.go` — Flavor エンティティ定義
- [x] `entity/summary.go` — Summary エンティティ定義
- [x] `repository/record_repository.go` — RecordRepository インターフェース定義
- [x] `repository/nickname_repository.go` — NicknameRepository インターフェース定義
- [x] `repository/flavor_repository.go` — FlavorRepository インターフェース定義

---

## リポジトリ層（internal/infrastructure/persistence/）

- [x] `record_repository.go` — RecordRepository 実装（pgx 直接使用）
  - ListWithFilters（page / per_page / date_from / date_to / nickname_ids / flavor_ids / angels）
  - Create / Update / Delete / GetByID
  - GetSummary（total / goldCount / silverCount）
- [x] `nickname_repository.go` — NicknameRepository 実装（GetAll）
- [x] `flavor_repository.go` — FlavorRepository 実装（GetAll）

---

## ユースケース層（internal/usecase/）

- [x] `record_usecase.go`
  - ListRecords（フィルター・ページネーション）
  - CreateRecord
  - UpdateRecord
  - DeleteRecord
  - GetSummary
- [x] `nickname_usecase.go` — ListNicknames
- [x] `flavor_usecase.go` — ListFlavors

---

## ハンドラー層（internal/handler/）

- [x] `record_handler.go`
  - `GET /records` — クエリパラメータのバリデーション・パース、ユースケース呼び出し
  - `POST /records` — リクエストボディバリデーション・ユースケース呼び出し・201返却
  - `PUT /records/:id` — バリデーション・ユースケース呼び出し
  - `DELETE /records/:id` — ユースケース呼び出し・204返却
  - `GET /records/summary` — ユースケース呼び出し
- [x] `nickname_handler.go` — `GET /nicknames`
- [x] `flavor_handler.go` — `GET /flavors`
- [x] `router.go` — 全ルーティング登録
- [x] ハンドラー内で 500 エラー返却時は `slog.Error` でログ出力（400/404 は出力不要）

---

## レスポンス形式確認

- JSON キーは `camelCase`
- ページネーション: `{ "data": [...], "total": 25, "page": 1, "perPage": 20 }`
- エラー: `{ "message": "..." }`
- エラーは `fmt.Errorf("...: %w", err)` でラップして伝搬
- `panic` は使用しない
