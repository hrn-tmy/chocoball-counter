# フェーズ1 フロントエンド実装タスク

## 概要

コア記録機能に必要なフロントエンドの実装タスク一覧。
技術スタック: React / TypeScript / TanStack Query / Tailwind CSS

---

## セットアップ

- [x] Vite + React + TypeScript でプロジェクト初期化（`front/`）
- [x] TanStack Query (`@tanstack/react-query`) インストール
- [x] パスエイリアス設定（`@/` → `src/`）
- [x] Tailwind CSS v4 インストール・設定（`@tailwindcss/vite` プラグイン使用）
- [x] `src/index.css` に Tailwind ディレクティブ追加・`@theme` ブロックでカラートークン定義
  - ベーストーン: 茶色背景・白文字（チョコボールパッケージイメージ）
- [x] `.env.example` 作成（`VITE_API_BASE_URL`）

---

## 型定義（src/types/）

- [x] `record.ts` — Record / RecordListResponse / RecordSummary / FilterState / RecordFormValues
- [x] `nickname.ts` — Nickname / NicknameListResponse
- [x] `flavor.ts` — Flavor / FlavorListResponse
- [x] `angel.ts` — Angel 型（`'なし' | '銀' | '金'`）

> **注記**: `filter.ts` は作成せず、FilterState / RecordFormValues を `record.ts` に統合。

---

## API クライアント（src/lib/）

- [x] `api.ts` — fetch ラッパー（ベースURL設定・エラーハンドリング）
- [x] `records.ts` — fetchRecords / createRecord / updateRecord / deleteRecord / fetchSummary
- [x] `nicknames.ts` — fetchNicknames
- [x] `flavors.ts` — fetchFlavors
- [x] `constants.ts` — PER_PAGE・Angel選択肢定数等

---

## カスタムフック（src/hooks/）

- [x] `useRecords.ts` — TanStack Query で GET /records（フィルター・ページネーション対応）
- [x] `useRecordMutations.ts` — create / update / delete ミューテーション（成功時に invalidate）
- [x] `useSummary.ts` — TanStack Query で GET /records/summary
- [x] `useNicknames.ts` — TanStack Query で GET /nicknames
- [x] `useFlavors.ts` — TanStack Query で GET /flavors

---

## Atoms（src/components/atoms/）

- [x] `Button/Button.tsx` — variant: primary / danger / cancel / ghost
- [x] `Badge/Badge.tsx` — エンゼル結果バッジ（gold / silver / none）
- [x] `Input/Input.tsx` — テキスト・日付入力
- [x] `Select/Select.tsx` — プルダウン（▼付きラッパー）
- [x] `Checkbox/Checkbox.tsx` — チェックボックス単体
- [x] `Radio/Radio.tsx` — ラジオボタン単体
- [x] `ProgressBar/ProgressBar.tsx` — 銀エンゼル進捗バー（current / target props）
- [x] `Toast/Toast.tsx` — トースト1件分（success / error）。枠線ベースのデザイン（緑枠/赤枠）に変更済み
- [x] `FormAlert/FormAlert.tsx` — フォーム内インライン通知（当初計画外・追加実装）

---

## Molecules（src/components/molecules/）

- [x] `FormField/FormField.tsx` — label + Input または Select のセット
- [x] `RadioGroup/RadioGroup.tsx` — label + Radio 複数（エンゼル選択）
- [x] `CheckboxGroup/CheckboxGroup.tsx` — label + Checkbox 複数（絞り込み用）
- [x] `DateRangeField/DateRangeField.tsx` — label + Input×2（from〜to）
- [x] `RecordRow/RecordRow.tsx` — 日付・だれが・フレーバー・Badge・編集ボタン・削除ボタン
- [x] `StatItem/StatItem.tsx` — ラベル＋値のセット
- [x] `PageInfo/PageInfo.tsx` — 「1–20 / 25件」テキスト表示
- [x] `FilterButton/FilterButton.tsx` — 絞り込みボタン＋適用中の件数バッジ

---

## Organisms（src/components/organisms/）

- [x] `Header/Header.tsx` — タイトル＋「＋ 記録する」ボタン
- [x] `SummaryCard/SummaryCard.tsx` — StatItem×3（累計・金・銀）＋ProgressBar
- [x] `RecordList/RecordList.tsx` — RecordRow 一覧＋空状態表示
- [x] `Pagination/Pagination.tsx` — ページボタン群
- [x] `RecordForm/RecordForm.tsx` — 記録登録・編集共用フォーム（FormField・RadioGroup・Button）
- [x] `FilterForm/FilterForm.tsx` — 絞り込みフォーム（DateRangeField・CheckboxGroup 複数・Button）
- [x] `ConfirmDialog/ConfirmDialog.tsx` — 削除確認ダイアログ本体

---

## Templates（src/components/templates/）

- [x] `MainLayout/MainLayout.tsx` — Header＋main コンテンツエリア枠
- [x] `ModalShell/ModalShell.tsx` — オーバーレイ＋モーダル外枠（タイトル・✕ボタン・子要素スロット）

---

## Pages（src/pages/）

- [x] `MainPage/MainPage.tsx`
  - SummaryCard・RecordList・Pagination を配置
  - 記録モーダル・編集モーダル・絞り込みモーダル・削除確認ダイアログの開閉管理（useState）
  - フィルター状態・現在ページ状態の管理
  - Toast 表示管理

---

## App / エントリーポイント

- [x] `src/App.tsx` — QueryClient 設定・アプリマウント（フェーズ1はメイン画面のみ）
- [x] `src/main.tsx` — QueryClient 設定・アプリマウント

---

## 動作確認

- [x] 記録一覧の取得・表示
- [x] 記録の登録・編集・削除（各操作後にトースト表示）
- [x] 絞り込みモーダルで複数条件を選択して一覧が更新される
- [x] ページネーション（20件超で次ページへ移動できる）
- [x] サマリーカードが正しい数値を表示する
- [x] `any` 禁止・named export の規約に準拠していること
