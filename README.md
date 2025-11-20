# Weekly Masuda

個人の週報ブログプロジェクトです。

## プロジェクト概要

- **テーマ**: アースカラー（Cocoa, Olive Green, Off-white）
- **デザイン**: SWELL風のカード型レイアウト
- **技術スタック**: React, TypeScript, Vite

## Docker環境での開発

Dockerを使用してローカル開発環境を構築する手順です。

### 前提条件

- Docker Desktop がインストールされていること

### 起動手順

1. コンテナをビルドして起動します。初回や設定変更時は `--build` を推奨します。

```bash
docker-compose up --build
```

2. ブラウザで以下のURLにアクセスします。

http://localhost:5173

### 停止手順

```bash
docker-compose down
```

### 依存関係の追加

新しいパッケージを追加する場合は、コンテナ内で実行するか、ローカルでインストールしてイメージを再ビルドしてください。

```bash
# コンテナ内で実行する場合
docker-compose exec app npm install <package-name>
```

## ディレクトリ構成

- `src/`: ソースコード
  - `components/`: (予定) 再利用可能なコンポーネント
  - `App.tsx`: メインレイアウト
  - `index.css`: グローバルスタイル・CSS変数
- `public/`: 静的ファイル
