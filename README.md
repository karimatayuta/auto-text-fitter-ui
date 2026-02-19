# AutoSlide Text Fitter

Markdownテキストをスライドサイズでプレビュー・調整できるReact + TypeScriptアプリです。  
主な機能は以下です。

- Markdown入力とリアルタイムプレビュー
- テーマ変更
- 幅・高さの直感調整（スライダー + 数値入力 + プリセット）
- プレビュー領域のJPGダウンロード

## 技術スタック

- `React 19`
- `TypeScript`
- `Vite`
- `Playwright`（E2E）

## 開発環境導入手順（他エンジニア向け）

1. 前提ツールをインストール
- `bun` 1.3 以上
- 任意: `nvm` や `mise` でNode系ツールを統一

2. リポジトリを取得
```bash
git clone <repo-url>
cd autoslide-text-fitter
```

3. 依存関係をインストール
```bash
bun install
```

4. 開発サーバー起動
```bash
bun run dev
```

5. 動作確認（最低限）
```bash
bunx tsc --noEmit
bun run build
bun run test:e2e
```

## 初回セットアップ後の標準フロー

1. `bun run dev` で開発
2. 変更後に `bunx tsc --noEmit` で型エラー確認
3. `bun run test:e2e` で主要フローの回帰確認
4. `bun run build` で本番ビルド確認

## コマンド

- 開発サーバー: `bun run dev`
- 本番ビルド: `bun run build`
- ビルド確認: `bun run preview`
- E2E: `bun run test:e2e`
- E2E(ブラウザ表示): `bun run test:e2e:headed`
- E2E(UIモード): `bun run test:e2e:ui`

## ディレクトリ構成

```text
features/editor/
  components/   UI部品
    control-panel/  設定UIのセクション分割
    preview/        プレビュー表示のセクション分割
  hooks/        状態管理・操作ロジック
    useOverflowDetector.ts  オーバーフロー判定専用hook
  model/        型・定数・テーマ定義
  utils/        純粋関数と副作用ユーティリティ
    previewStyles.ts  プレビュー用style計算
tests/e2e/      主要フローの回帰E2E
docs/           設計・テスト・進捗ドキュメント
```

## 追加ドキュメント

- 設計: `docs/architecture.md`
- テスト方針: `docs/testing.md`
- リファクタリングTODO管理: `docs/todo-refactor.md`
