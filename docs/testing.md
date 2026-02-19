# Testing Strategy

## 方針

リファクタリングで仕様破壊を防ぐため、主要ユーザーフローをE2Eで固定しています。  
対象は「ユーザーが明確に体験する挙動」です。

## E2Eシナリオ

- `smoke.spec.ts`
- 初期描画（タイトル、入力欄、プレビュー）
- `editor-flow.spec.ts`
- Markdown編集時のプレビュー反映
- レイアウト調整（幅/高さ/アスペクト比）
- テーマ切替
- コピー操作
- `download.spec.ts`
- JPGダウンロードが発生する
- ダウンロード対象に下部メタ情報が含まれない

## 実行方法

```bash
bun run test:e2e
```

ヘッド付き実行:

```bash
bun run test:e2e:headed
```

## 注意点

- UI文言を変更する場合、E2Eセレクタは `data-testid` を優先して保守してください。
