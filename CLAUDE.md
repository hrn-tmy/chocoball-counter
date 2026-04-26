# CLAUDE.md

このファイルはリポジトリ内でClaude Code (claude.ai/code) が作業する際のガイダンスを提供します。

## プロジェクト概要

チョコボールの食べた記録（フレーバー・エンゼル結果・日付・だれが食べたか）を管理し、仲間とグループで銀エンゼルを集めて景品交換を目指すアプリケーション。

詳細は `docs/idea.md` を参照。

## 技術スタック

| レイヤー       | 技術               |
| -------------- | ------------------ |
| フロントエンド | React / TypeScript |
| バックエンド   | Go                 |
| データベース   | PostgreSQL         |
| APIスタイル    | RESTful API        |

## ドキュメント

設計ドキュメントはすべて `docs/` に置く。

| ファイル              | 内容                                                |
| --------------------- | --------------------------------------------------- |
| `docs/idea.md`        | アプリ概要と機能アイデア                            |
| `docs/phases.md`      | 実装フェーズ定義                                    |
| `docs/screens.md`     | 画面設計（メイン画面・各モーダル）                  |
| `docs/components.md`  | Atomic Design に基づくコンポーネント設計            |
| `docs/directory.md`   | フロントエンド・バックエンドのディレクトリ構成      |
| `docs/database.md`    | テーブル定義書・ER図                                |
| `docs/api.md`         | API定義書（エンドポイント・リクエスト・レスポンス） |
| `docs/conventions.md` | コーディング規約                                    |

## 実装フェーズ

詳細は `docs/phases.md` を参照。

- **フェーズ1**：コア記録機能（記録・編集・削除・一覧・絞り込み・サマリー）
- **フェーズ2**：ニックネーム管理
- **フェーズ3**：グループでの銀エンゼル収集進捗

## デザイン方針

- ベーストーン：茶色背景・白文字（チョコボールのパッケージをイメージ）
- 画面は基本1枚構成。各操作はモーダルで行う
- 画面設計の詳細は `docs/screens.md`、モックは `mock/index.html` を参照

## コンポーネント設計

Atomic Design（Atoms / Molecules / Organisms / Templates / Pages）をベースにする。詳細は `docs/components.md` を参照。

## API

エンドポイント・リクエスト・レスポンス形式の詳細は `docs/api.md` を参照。

- JSONキーは `camelCase`
- ページネーションのレスポンス形式: `{ data, total, page, perPage }`
- エラーレスポンス形式: `{ message }`

## コーディング規約

詳細は `docs/conventions.md` を参照。主なルール：

- **フロントエンド**: `any` 禁止・named export・TanStack Query でサーバー状態管理・fetch API 使用
- **バックエンド**: `handler → usecase → repository` の3層構成・sqlc で型安全なDB アクセス・フレームワーク不使用
- **共通**: コミットメッセージは `feature:` / `fix:` / `chore:` プレフィックスを付ける

## ローカル開発

- フロントエンド: `localhost:3000`
- バックエンド API: `localhost:8080`
