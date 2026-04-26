# ディレクトリ構成

## フロントエンド（front/）

```text
front/
├── public/                          # ビルド時にそのまま配置される静的ファイル
└── src/
    ├── assets/                      # 画像・フォント等の静的ファイル
    ├── components/
    │   ├── atoms/                   # 最小単位のUIコンポーネント
    │   │   ├── Badge/               # エンゼル結果の色付きバッジ（gold / silver / none）
    │   │   ├── Button/              # ボタン（variant: primary / danger / cancel / ghost）
    │   │   ├── Checkbox/            # チェックボックス単体
    │   │   ├── Input/               # テキスト・日付入力
    │   │   ├── ProgressBar/         # 銀エンゼル進捗バー
    │   │   ├── Radio/               # ラジオボタン単体
    │   │   ├── Select/              # プルダウン（▼付きラッパー込み）
    │   │   └── Toast/               # トースト1件分（success / error）
    │   ├── molecules/               # Atomsを組み合わせた単機能コンポーネント
    │   │   ├── CheckboxGroup/       # label + Checkbox 複数（絞り込み用）
    │   │   ├── DateRangeField/      # label + Input×2（from〜to）
    │   │   ├── FilterButton/        # 絞り込みボタン＋適用中の件数バッジ
    │   │   ├── FormField/           # label + Input または Select のセット
    │   │   ├── PageInfo/            # 「1–20 / 25件」テキスト表示
    │   │   ├── RadioGroup/          # label + Radio 複数（エンゼル選択）
    │   │   ├── RecordRow/           # 記録一覧の1行（日付・だれが・フレーバー・Badge・編集・削除）
    │   │   └── StatItem/            # ラベル＋値のセット（累計・金・銀の各stat）
    │   ├── organisms/               # 画面の意味ある塊を構成するコンポーネント
    │   │   ├── ConfirmDialog/       # 削除確認ダイアログ本体
    │   │   ├── FilterForm/          # 絞り込みフォーム（DateRangeField・CheckboxGroup 複数）
    │   │   ├── Header/              # タイトル＋「＋ 記録する」ボタン
    │   │   ├── Pagination/          # ページボタン群
    │   │   ├── RecordForm/          # 記録登録・編集で共用するフォーム
    │   │   ├── RecordList/          # RecordRow 一覧＋空状態表示
    │   │   └── SummaryCard/         # StatItem×3＋ProgressBar
    │   └── templates/               # ページレイアウトの枠組み
    │       ├── MainLayout/          # Header＋main コンテンツエリアのレイアウト枠
    │       └── ModalShell/          # オーバーレイ＋モーダル外枠（タイトル・✕ボタン・子要素スロット）
    ├── hooks/                       # カスタムフック（API取得・状態管理ロジックを切り出し）
    ├── pages/
    │   └── MainPage/                # SummaryCard・RecordList・Pagination・各モーダルを束ねるページ
    ├── types/                       # 型定義（APIレスポンス型・ドメイン型等）
    ├── lib/                         # fetch ラッパー・定数・ユーティリティ
    ├── App.tsx                      # ルーティング定義
    ├── main.tsx                     # アプリケーションエントリーポイント
    └── index.css                    # グローバルスタイル・CSS変数（カラートークン等）
```

## バックエンド（backend/）

```text
backend/
├── cmd/
│   └── api/                         # エントリーポイント（main.go・サーバー起動）
├── internal/
│   ├── domain/
│   │   ├── entity/                  # ドメインエンティティ（Record, Nickname, Flavor 等）
│   │   └── repository/              # リポジトリのインターフェース定義（実装はpersistenceに置く）
│   ├── usecase/                     # ビジネスロジック（handler から呼ばれる）
│   ├── handler/                     # HTTPハンドラー（リクエスト受付・バリデーション・レスポンス変換）
│   └── infrastructure/
│       └── persistence/             # リポジトリの PostgreSQL 実装（sqlc 生成コード置き場）
├── db/
│   ├── migrations/                  # マイグレーション SQL（golang-migrate で管理）
│   └── query/                       # sqlc 用クエリ SQL（sqlc generate の入力ファイル）
└── pkg/
    └── response/                    # 共通レスポンスヘルパー（JSON 出力・エラーレスポンス等）
```
