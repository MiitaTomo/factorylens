# FactoryLens

架空の工場「第1工場」の設備状態・生産実績・異常を可視化する、運用支援ダッシュボードです。
（データはすべてダミーです）

<!-- TODO: 完成したらスクリーンショットとデプロイ先URLを載せる -->

## 作った背景

<!-- TODO: 業務で感じた課題と、このアプリで何を解決したかったかを書く（面接で一番聞かれる部分） -->

## 主な機能

- ダッシュボード: 生産数・稼働率・不良率などのKPI、推移グラフ
- 設備一覧: 状態・ラインで絞り込み、検索、並び替え
- 設備詳細: 温度・振動の時系列グラフ（しきい値表示）、アラート履歴
- アラート: 重要度で絞り込み、対応済みの管理

## 技術スタック

| 分類 | 使用技術 |
| --- | --- |
| フレームワーク | React 19 / TypeScript / Vite |
| ルーティング | React Router |
| スタイル | Tailwind CSS |
| グラフ | Recharts |
| テスト | Vitest / Testing Library |
| 品質管理 | oxlint / Prettier / GitHub Actions |

## 起動方法

```bash
npm install
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | 本番ビルド |
| `npm run lint` | コードのチェック |
| `npm test` | テスト（変更を監視して再実行） |
| `npm run format` | コード整形 |

## ディレクトリ構成

```
src/
  app/          ルーティング定義
  components/   共通部品（layout: レイアウト, ui: ボタン・カード等）
  pages/        各ページ
  features/     機能ごとの部品・カスタムフック
  api/          データ取得（現在はダミーデータ）
  mocks/        ダミーデータ生成
  types/        型定義
  utils/        フォーマット等の関数
```

## 工夫した点

<!-- TODO: 実装しながら書き足す -->
