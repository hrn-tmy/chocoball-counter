# コンポーネント設計

Atomic Designをベースにした React / TypeScript のコンポーネント構成。

## Atoms

| コンポーネント | 概要                                                             |
| -------------- | ---------------------------------------------------------------- |
| `Button`       | variant（primary / danger / cancel / ghost）でスタイルを切り替え |
| `Badge`        | エンゼル結果の色付きバッジ（gold / silver / none）               |
| `Input`        | テキスト・日付入力                                               |
| `Select`       | プルダウン（▼付きラッパー込み）                                  |
| `Checkbox`     | チェックボックス単体                                             |
| `Radio`        | ラジオボタン単体                                                 |
| `ProgressBar`  | 銀エンゼル進捗バー                                               |
| `Toast`        | トースト1件分（success / error）                                 |

## Molecules

| コンポーネント   | 概要                                                         |
| ---------------- | ------------------------------------------------------------ |
| `FormField`      | label + Input または Select のセット                         |
| `RadioGroup`     | label + Radio 複数のセット（エンゼル選択）                   |
| `CheckboxGroup`  | label + Checkbox 複数のセット（絞り込み用）                  |
| `DateRangeField` | label + Input×2（from〜to）                                  |
| `RecordRow`      | 日付・だれが・フレーバー・Badge・編集ボタン・削除ボタンの1行 |
| `StatItem`       | ラベル＋値のセット（累計・金・銀の各stat）                   |
| `PageInfo`       | 「1–20 / 25件」テキスト表示                                  |
| `FilterButton`   | 絞り込みボタン＋適用中の件数バッジ                           |

## Organisms

| コンポーネント  | 概要                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `Header`        | タイトル＋「＋ 記録する」ボタン                                          |
| `SummaryCard`   | StatItem×3＋ProgressBar                                                  |
| `RecordList`    | RecordRow 一覧＋空状態表示                                               |
| `Pagination`    | ページボタン群                                                           |
| `RecordForm`    | 記録登録・編集で共用するフォーム（FormField・RadioGroup・Button を含む） |
| `FilterForm`    | 絞り込みフォーム（DateRangeField・CheckboxGroup 複数・Button を含む）    |
| `ConfirmDialog` | 削除確認ダイアログ本体                                                   |

## Templates

| コンポーネント | 概要                                                            |
| -------------- | --------------------------------------------------------------- |
| `ModalShell`   | オーバーレイ＋モーダル外枠（タイトル・✕ボタン・子要素スロット） |
| `MainLayout`   | Header＋main コンテンツエリアのレイアウト枠                     |

## Pages

| コンポーネント | 概要                                                                |
| -------------- | ------------------------------------------------------------------- |
| `MainPage`     | SummaryCard・RecordList・Pagination・各モーダルを束ねる唯一のページ |

## 設計メモ

- `RecordForm` を登録・編集で共用し、モーダルタイトルと送信ボタンのラベルだけ props で切り替える
- `ModalShell` を Template として抽出し、記録・編集・絞り込み・確認ダイアログすべてで再利用する
- `FilterButton` はフィルター適用中の状態を持つため Molecule として独立させる
