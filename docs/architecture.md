# Architecture Overview

## 目的

TypeScriptに不慣れな開発者でも、どこに何を書くべきかを迷わない構造にするため、機能単位 (`features/editor`) で責務分離しています。

## レイヤー構成

- `components`
- 画面描画のみ担当。副作用を持たない。
- `hooks`
- 画面で使う状態と操作の束ね役。UIイベントとサービス呼び出しを接続する。
- `model`
- 型、定数、テーマ定義。ドメイン知識を集約。
- `services`
- 外部連携が必要になった際の拡張ポイント。現在は未使用のため実装ファイルなし。
- `utils`
- 再利用可能な純粋関数、または局所的副作用（JPGダウンロード）を整理。

## データフロー

1. `EditorPage` が `useEditorState` と `useEditorActions` を呼ぶ
2. `HeaderBar` / `SidebarPanel` / `PreviewWorkspace` へ必要最小限のpropsを渡す
3. 操作は `useEditorActions` に集約され、必要に応じて `utils` を呼ぶ
4. 状態更新は `useEditorState` のsetterに限定

## 設計上の判断

- `App.tsx` はオーケストレーションのみ（実装は `EditorPage` に委譲）
- JPGダウンロードは遅延importで初期ロードを軽量化

## 変更時の指針

- 見た目の変更: `components`
- 状態遷移の変更: `hooks`
- 設定値/初期値の変更: `model/editorConstants.ts`
- 数学ロジック/ファイル出力: `utils`
