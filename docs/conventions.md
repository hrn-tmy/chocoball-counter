# コーディング規約

## React / TypeScript

### 型

- `any` は原則禁止。API レスポンスには必ず型定義を用意する
- Props の型は `interface` で定義し、コンポーネントと同ファイルに置く
- `null` と `undefined` を混在させない。`undefined` に統一する

### コンポーネント

- 関数コンポーネントのみ使用（クラスコンポーネントは使わない）
- `export default` ではなく named export を使う
- コンポーネントファイルはコンポーネント名と同名（例: `RecordRow.tsx`）
- `React.FC` は使わず、引数に Props 型を直接付ける

### 状態管理

- サーバー状態（API データ）は TanStack Query で管理
- UI 状態（モーダル開閉など）は `useState` で局所管理
- グローバルな状態管理ライブラリはフェーズ1では導入しない

### スタイル

- Tailwind CSS を使用する
- インラインスタイルは原則使わない
- デザイントークン（カラー等）は CSS 変数で管理する

### その他

- パスエイリアス（`@/components/...`）を設定して相対パスの深さを避ける
- axiosは脆弱性問題が多いので、fetch APIを使用すること

---

## Go（バックエンド）

### 構成

- レイヤー構成は `handler → usecase → repository` の3層
- DB アクセスは `sqlc` で型安全に行う
- フレームワークは用いないこと

### 型・エラー

- エラーは `fmt.Errorf("...: %w", err)` でラップして呼び出し元に伝搬させる
- `panic` は使用しない。ハンドラー内では使わない
- ログは `log/slog` を使用する。500 エラー時は `slog.Error`、起動情報は `slog.Info` で出力する
- API レスポンスの JSON は `camelCase`（フロントと合わせる）

### 命名

- ファイル名はスネークケース（例: `record_handler.go`）
- インターフェースは実装が1つなら `Repository` のように用途名のみ（`IRepository` にしない）

### API

- エラーレスポンスは `{ "message": "..." }` の形式に統一
- バリデーションは handler 層で行い、usecase には正常値のみ渡す
- ページネーションのレスポンス形式:

  ```json
  {
    "data": [...],
    "total": 25,
    "page": 1,
    "per_page": 20
  }
  ```

---

## 共通

- コミットメッセージは `feature:` / `fix:` / `chore:` 等のプレフィックスを付ける
- 環境変数は `.env` ファイルで管理し、`.env.example` をリポジトリに含める
- ローカル開発のポート構成:
  - フロントエンド: `localhost:3000`
  - バックエンド API: `localhost:8080`
