# Refactor TODO (Tracked)

## Backlog

- [ ] なし

## In Progress

- [ ] なし

## Done

- [x] E2E基盤を `Playwright` で追加
- [x] 主要フローE2Eを追加（初期表示、編集反映、レイアウト変更、テーマ切替、コピー、JPG）
- [x] `App.tsx` の責務を縮小し `features/editor/EditorPage.tsx` に移行
- [x] `hooks` へ状態 (`useEditorState`) と操作 (`useEditorActions`) を分離
- [x] `utils` へ寸法計算とJPGダウンロードを分離
- [x] `model` へ型・定数・テーマ設定を集約
- [x] 未使用になった旧 `components/*` と `services/geminiService.ts` を削除
- [x] READMEを実装に合わせて全面更新
- [x] 設計書 (`docs/architecture.md`) とテスト方針 (`docs/testing.md`) を追加
- [x] AI最適化機能を削除（UI/状態/依存/サービス）
- [x] 他エンジニア向け導入手順をREADMEへ追加
- [x] 100行超ファイルを分割し、100行超をゼロ化
- [x] `ControlPanel` をセクション別コンポーネントへ分割
- [x] `PreviewBox` を canvas/metadata + hook/utils へ分割

## Blocked

- [ ] なし

## Decision Log

- E2Eは `Playwright` を採用
- 回帰範囲は主要フローに限定（AI最適化の外部依存は除外）
- ドキュメントは日本語中心で統一
- 構成は `Feature/Layer` 分割を採用
- AI最適化機能は仕様から除外
