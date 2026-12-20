# がぞうみまもり | Xセンシティブ画像フィルター (英語表記: Gazou Mimamori｜X Sensitive Image Filter)
Google Chrome拡張機能「がぞうみまもり | Xセンシティブ画像フィルター」(英語表記: Gazou Mimamori | X Sensitive Image Filter)のソースコード管理リポジトリです。

- GitHubリポジトリURL: [https://github.com/na0AaooQ/nsfw-guardian-image-hideorshow](https://github.com/na0AaooQ/nsfw-guardian-image-hideorshow)

[X（旧Twitter）](https://x.com/)のDM(ダイレクトメッセージ)やタイムライン上に流れてくるセンシティブ画像(不快な画像、過激な画像)をAI(TensorFlow x NSFWJS)で自動検出します。  

X（旧Twitter）のタイムライン・DMの不快な画像や過激な画像をAIで自動検出しブロック。クリックで個別表示、感度調整も可能。画像データは外部送信しません。

X（旧Twitter）の利用者さま向けの無料の[Google Chrome拡張機能](https://chromewebstore.google.com/detail/hcegagndgkhkghagpahffblnljmfcpbj?utm_source=item-share-cb)です。  
X（旧Twitter）のDMやタイムライン上の画像をAIで自動判定し、不快な画像や過激な画像を「不適切な画像」としてブロック表示します。  

ブロックされた画像は、必要な場合のみ個別に表示できます。  
また、画像フィルターの感度は拡張機能のスライダーで調整可能です。  

Google ChromeでX（旧Twitter）をご利用いただく方が、本拡張機能を導入することで、XのDMやタイムライン上で不意に不快な画像や過激な画像が表示されることによる、心理的負担を和らげます。  

【主な特徴】  
・AIが画像を自動判定。  
・ブロック画像はクリックで個別表示可能。  
・感度を3段階＋細かく調整可能。  
・ポップアップUIと画像ブロック表示は日本語・英語・自動表示に対応。<br>
・すべての判定はPC内で完結。  
・画像データは外部サーバーへ送信しません。  

## 公開資料Webサイトの改善

最終更新日：2026年12月21日

- 全10言語のプライバシーポリシーと操作マニュアルに、同意操作で表示できるアプリ紹介動画を掲載しました。
- プライバシーポリシーに、Chromeの設定保存・同期、診断ログ、GitHub Pages、YouTube埋め込み動画の説明と、Chrome Web Storeの限定的な使用（Limited Use）要件への準拠表明を掲載しました。
- 拡張機能本体の仕様、権限、画像判定方式およびデータの取り扱いに変更はありません。

## v2.2.1 の変更概要

- ポップアップUIに操作マニュアルへのリンクを追加しました。
- XのDM画面の構造変更に対応し、DM内の画像を引き続き判定・ブロックできるよう改善しました。

## v2.2.0 の変更概要

- ポップアップUIに表示言語設定を追加しました。
- 日本語 / English / 自動表示に対応しました。
- 画像ブロック表示の日本語・英語切り替えに対応しました。
- 表示言語設定は Chrome の `storage.sync` に保存します。
- 画像データや判定結果を外部送信しない既存方針を維持しています。

# 機能

- X(旧Twitter)のDMやタイムラインを表示した時、拡張機能にて画像をチェックし、画像のセンシティブ度合いを判定します。
- NSFWJSの画像判定で、判定閾値を超えた画像は「不適切な画像」としてブロック表示します。
- Xのブロック画像に「クリックで表示」ボタンを表示します。
- もし、ブロック画像を表示したい場合、「クリックで表示」ボタンをクリックする事で、個別に画像を表示できます。
  - 以下は「不適切な画像」としてブロック表示した場合のサンプル画面です。
    - タイムライン上の画像ブロック例
      - <img width="967" height="732" alt="スクリーンショット 2026-03-01 19 14 23" src="https://github.com/user-attachments/assets/6997b281-95a8-4a7c-b6ca-8e9f039e8b2d" />
    - DM上の画像ブロック例
      -  <img width="727" height="631" alt="DM画像" src="https://github.com/user-attachments/assets/94d9ab1c-ca1e-4d7e-9b21-d938351629b8" />
- 画像のブロック感度(閾値)は拡張機能のスライダーを調整することで変更可能です。
  - <img width="435" height="412" alt="Xのブロック画像の感度調整フィルター" src="https://github.com/user-attachments/assets/a54fdf40-7904-4c90-ac09-b3e1229db2f6" />

## 本機能の紹介資料

- 以下の資料をご参照ください。
  - [がぞうみまもり紹介.pdf](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/gazou_mimamori_overview.pdf)

## 本機能のプライバシーポリシーページ

- プライバシーポリシーページは以下になります。
  - プライバシーポリシーページは日本語・英語・スペイン語・ヒンディー語・韓国語・中国語（繁体字・簡体字）・トルコ語・アラビア語・ベトナム語の10言語で公開しています。
    - [がぞうみまもり プライバシーポリシー](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/privacy-policy.html)
    - [Gazou Mimamori Privacy Policy (English)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/en/privacy-policy.html)
    - [Política de privacidad de Gazou Mimamori (Español)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/es/privacy-policy.html)
    - [Chính sách quyền riêng tư của Gazou Mimamori (Tiếng Việt)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/vi/privacy-policy.html)
  - 各言語のページはGitHubリポジトリ内の `docs/**/` 配下に配置しています。

## 本機能の操作マニュアルページ

- 操作マニュアルページは以下になります。
  - 操作マニュアルページは日本語・英語・スペイン語・ヒンディー語・韓国語・中国語（繁体字・簡体字）・トルコ語・アラビア語・ベトナム語の10言語で公開しています。
    - [がぞうみまもり 操作マニュアル](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/manual.html)
    - [Gazou Mimamori User Manual (English)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/en/manual.html)
    - [Manual de uso de Gazou Mimamori (Español)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/es/manual.html)
    - [Hướng dẫn sử dụng Gazou Mimamori (Tiếng Việt)](https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/vi/manual.html)
  - 各言語のページはGitHubリポジトリ内の `docs/**/` 配下に配置しています。

## 本機能のGoogle Chrome ウェブストアの掲載URL

- 本拡張機能「がぞうみまもり | Xセンシティブ画像フィルター」は、2026年4月21日に正式版をリリースしました。
- Google Chrome ウェブストアに公開した正式版を利用する場合、以下のページをご参照ください。
  - [Google Chrome ウェブストアの掲載URL](https://chromewebstore.google.com/detail/hcegagndgkhkghagpahffblnljmfcpbj?utm_source=item-share-cb)

## 動作確認済みの環境

本Chrome拡張機能は、以下の環境で動作を確認しております。

- OS: macOS Tahoe 26.3 (Apple M3)
- Webブラウザ: Google Chrome バージョン 145.0.7632.117（公式ビルド）（arm64）

## 技術スタック

| ライブラリ | バージョン | ライセンス | 用途 |
|-----------|-----------|-----------|------|
| [TensorFlow.js Core](https://github.com/tensorflow/tfjs) | 3.21.0 | Apache 2.0 | ML推論エンジン |
| [TensorFlow.js WASM Backend](https://github.com/tensorflow/tfjs/tree/master/tfjs-backend-wasm) | 3.21.0 | Apache 2.0 | WASMバックエンド(eval不要) |
| [TensorFlow.js Layers](https://github.com/tensorflow/tfjs/tree/master/tfjs-layers) | 3.21.0 | Apache 2.0 | LayersModel読み込み |
| [TensorFlow.js Converter](https://github.com/tensorflow/tfjs/tree/master/tfjs-converter) | 3.21.0 | Apache 2.0 | GraphModel読み込み |
| [NSFWJS](https://github.com/infinitered/nsfwjs) | 2.4.2 | MIT | NSFWモデル(MobileNet v2ベース) |
| [Jest](https://jestjs.io/) | 30.x | MIT | ユニットテストフレームワーク |
| [jest-environment-jsdom](https://github.com/jestjs/jest) | 30.x | MIT | JestのDOM環境シミュレーター |
| Node.js | 24.22.3 | MIT | 拡張機能の開発・テスト・ビルドに利用（利用者のインストールは不要） |

## ライセンスについて

本プロジェクトは以下のオープンソースライブラリを使用しています。

### TensorFlow.js
Copyright 2018 Google LLC  
Licensed under the Apache License, Version 2.0  
https://github.com/tensorflow/tfjs/blob/master/LICENSE

### NSFWJS
Copyright (c) 2019 Infinite Red, Inc.  
Licensed under the MIT License  
https://github.com/infinitered/nsfwjs/blob/master/LICENSE

本リポジトリ自体のコードは MIT License で公開します。  
ただし、`models/` ディレクトリ内のモデルファイルおよびバンドルファイルは上記ライセンスに従います。

## ファイル構成

```
nsfw-guardian-image-hideorshow/
├── manifest.json          # Chrome拡張 Manifest V3
├── background.js          # Service Worker（Offscreen管理・メッセージルーティング）
├── offscreen.html         # Offscreen Document（TF.js実行環境）
├── offscreen.js           # TF.js初期化・画像推論処理
├── content.js             # X画面の画像監視・ブロック表示
├── popup.html             # ポップアップUI
├── popup.js               # ポップアップ設定保存
├── styles.css             # ブロック表示スタイル
├── entry_wasm.js          # browserifyバンドル用エントリーポイント
├── jest.config.js         # Jestテスト設定
├── biome.json             # Biome(静的解析ツール)設定
├── package.json           # プロジェクト情報・依存関係
├── package-lock.json      # パッケージの依存関係・バージョン情報
├── README.md              # 本リポジトリの説明
├── LICENSE                # ライセンス条項を示すファイル
├── .gitignore             # リポジトリ管理対象外のファイル定義
├── models/
│   ├── tf-wasm-bundle.js              # browserifyバンドル（TF.js WASM）
│   ├── model.json                     # NSFWJSモデル定義
│   ├── group1-shard1of1.bin           # NSFWJSモデル重み
│   ├── tfjs-backend-wasm.wasm         # WASMバイナリ（シングルスレッド）
│   ├── tfjs-backend-wasm-simd.wasm    # WASMバイナリ（SIMD）
│   └── tfjs-backend-wasm-threaded-simd.wasm  # WASMバイナリ（マルチスレッド）
├── icons/
│   ├── icon16.png                     # 拡張機能アイコン（16px）
│   ├── icon48.png                     # 拡張機能アイコン（48px）
│   └── icon128.png                    # 拡張機能アイコン（128px）
└── tests/
    ├── setup.js                       # Jest Chrome APIモック設定
    ├── content.test.js                # content.js 基本ユニットテスト
    ├── content.advanced.test.js       # content.js 応用ユニットテスト（checkImage等）
    ├── popup.test.js                  # popup.js 基本ユニットテスト
    ├── popup.advanced.test.js         # popup.js 応用ユニットテスト（saveSettings等）
    ├── offscreen.test.js              # offscreen.js 基本ユニットテスト
    └── offscreen.advanced.test.js     # offscreen.js 応用ユニットテスト（判定ハンドラー等）
```

## セットアップ

### 前提条件

推奨する開発・テスト環境：

- Node.js v24.22.3
- npm 11.19.1

### 本リポジトリのclone

```bash
git clone git@github.com:na0AaooQ/nsfw-guardian-image-hideorshow.git

cd nsfw-guardian-image-hideorshow
```

### 依存関係のインストール

```bash
npm install
```

### バンドルの再生成

Manifest V3のCSP制約（`eval`禁止）に対応するため、TensorFlow.jsをbrowserifyでバンドルしています。

```bash
# 依存関係インストール
npm install @tensorflow/tfjs-core @tensorflow/tfjs-backend-wasm @tensorflow/tfjs-layers @tensorflow/tfjs-converter browserify

# バンドル生成
npx browserify entry_wasm.js --standalone tf -o models/tf-wasm-bundle.js

# Worker無効化パッチ（CSP対応）
node -e "
const fs = require('fs');
let code = fs.readFileSync('models/tf-wasm-bundle.js', 'utf8');
code = code.replace(
  /new Worker\(([^)]+)\)/g,
  '{addEventListener:function(){},postMessage:function(){},terminate:function(){},onerror:null,onmessage:null}'
);
fs.writeFileSync('models/tf-wasm-bundle.js', code);
console.log('new Function:', (code.match(/new Function/g)||[]).length, '/ new Worker:', (code.match(/new Worker/g)||[]).length);
"

# 生成された不要ファイル削除
rm -f ./node_modules/public-encrypt/test/test_key.pem
rm -f ./node_modules/public-encrypt/test/test_rsa_pubkey.pem
rm -f ./node_modules/public-encrypt/test/test_rsa_privkey.pem
```

### Google Developers DashboardでChrome ウェブストアへ審査申請をする時のZIPパッケージ作成手順

```
# バンドルの再作成後、拡張機能を動作させるために必要なファイルをZIP化
cd ..
zip -r nsfw-guardian-official-version.zip nsfw-guardian-image-hideorshow \
  --exclude "*/node_modules/*" \
  --exclude "*/.git/*" \
  --exclude "*/tests/*" \
  --exclude "*/docs/*" \
  --exclude "*/entry_wasm.js" \
  --exclude "*/package.json" \
  --exclude "*/package-lock.json" \
  --exclude "*/.gitignore" \
  --exclude "*/jest.config.js" \
  --exclude "*/STORE_LISTING.md" \
  --exclude "*/AGENTS.md" \
  --exclude "*/coverage/*" \
  --exclude "*/biome.json" \
  --exclude "*/tools/*" \
  --exclude "*/LICENSE" \
  --exclude "*/README.md"
```

```
# ZIPファイルが正常に生成できたか確認
unzip -l nsfw-guardian-official-version.zip | grep "nsfw-guardian-image-hideorshow/" | wc -l
      31
```

```
# ZIPファイルの内容を確認
unzip -l nsfw-guardian-official-version.zip

Archive:  nsfw-guardian-official-version.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  07-08-2026 15:53   nsfw-guardian-image-hideorshow/
     7050  07-08-2026 15:51   nsfw-guardian-image-hideorshow/popup.js
      168  07-08-2026 15:51   nsfw-guardian-image-hideorshow/offscreen.html
      901  07-08-2026 15:51   nsfw-guardian-image-hideorshow/styles.css
     3145  07-08-2026 15:51   nsfw-guardian-image-hideorshow/background.js
     6258  07-08-2026 15:51   nsfw-guardian-image-hideorshow/popup.html
        0  07-08-2026 15:52   nsfw-guardian-image-hideorshow/models/
  1294424  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tf.min.js
   128949  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/model.json
  6798317  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/nsfwjs_bundle.js
  4515623  07-08-2026 15:52   nsfw-guardian-image-hideorshow/models/tf-wasm-bundle.js
   275675  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tfjs-backend-wasm.wasm
  2619461  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/group1-shard1of1.bin
  2692917  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/nsfwjs.min.js
   386833  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tfjs-backend-wasm-threaded-simd.wasm
   118554  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tf-backend-wasm.min.js
   274215  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tf-core.min.js
   377757  07-08-2026 15:51   nsfw-guardian-image-hideorshow/models/tfjs-backend-wasm-simd.wasm
        0  07-08-2026 15:51   nsfw-guardian-image-hideorshow/icons/
     1046  07-08-2026 15:51   nsfw-guardian-image-hideorshow/icons/icon16.png
     4760  07-08-2026 15:51   nsfw-guardian-image-hideorshow/icons/icon48.png
    20861  07-08-2026 15:51   nsfw-guardian-image-hideorshow/icons/icon128.png
     1352  07-08-2026 15:51   nsfw-guardian-image-hideorshow/manifest.json
     4897  07-08-2026 15:51   nsfw-guardian-image-hideorshow/offscreen.js
        0  07-08-2026 15:51   nsfw-guardian-image-hideorshow/_locales/
        0  07-08-2026 15:51   nsfw-guardian-image-hideorshow/_locales/ja/
      363  07-08-2026 15:51   nsfw-guardian-image-hideorshow/_locales/ja/messages.json
        0  07-08-2026 15:51   nsfw-guardian-image-hideorshow/_locales/en/
      329  07-08-2026 15:51   nsfw-guardian-image-hideorshow/_locales/en/messages.json
    12964  07-08-2026 15:51   nsfw-guardian-image-hideorshow/content.js
      173  07-08-2026 15:51   nsfw-guardian-image-hideorshow/entry.js
---------                     -------
 19546992                     31 files
```

### Chromeへの読み込み

1. Chrome 右上のケバブメニュー(縦の三点リーダー)から「拡張機能」→「拡張機能の管理」を開く。
2. 「デベロッパーモード」をONにする。
3. 「パッケージ化されていない拡張機能を読み込む」をクリックする。
4. [このリポジトリ](https://github.com/na0AaooQ/nsfw-guardian-image-hideorshow) のフォルダを選択する。

## ユニットテスト

Jest と jest-environment-jsdom を使用したユニットテストを実装しています。

### テスト用依存関係のインストール

```bash
npm install --save-dev jest jest-environment-jsdom
```

### テストの実行

```bash
# 全テストを実行
npm test

# 全テストを直列実行（Codexでの確認や、ログ順を安定させたい場合に推奨）
npm test -- --runInBand

# カバレッジレポート付きで実行
npm run test:coverage

# ファイル変更を監視して自動実行
npm run test:watch
```

`npm test` は `jest` を通常実行します。`--runInBand` は自動では付与されないため、直列実行したい場合は `npm test -- --runInBand` を指定してください。<br>
テスト対象自体は同じため、`models/tf-wasm-bundle.js` の生成漏れ検出は `npm test` でも `npm test -- --runInBand` でも実行されます。

### ローカル環境での画面テスト

操作マニュアルとプライバシーポリシーの表示や、埋め込み動画の再生を Chrome で確認できます。HTML ファイルを `file://` で直接開くと、YouTube の埋め込みプレーヤーでエラー 153 が表示される場合があるため、ローカル HTTP サーバーを使います。

1. リポジトリのルートディレクトリで、Python 3 の HTTP サーバーを起動します。サーバーは `docs/` の内容を配信し、起動した端末からのみアクセスできます。

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
   ```

2. サーバーを起動したまま、Chrome で確認するページを開きます。

   - [操作マニュアル](http://127.0.0.1:8000/manual.html#demo-video)
   - [プライバシーポリシー](http://127.0.0.1:8000/privacy-policy.html#demo-video)

3. 「同意して動画を表示する」をクリックし、プレーヤーが表示されたら再生ボタンを押します。
4. 確認が終わったら、サーバーを起動したターミナルで `Ctrl+C` を押して停止します。

## Chrome Web Store images

Chrome Web Store 掲載用画像は、`tools/webstore_icons_sources/` と `tools/webstore_screenshot_sources/` の素材から生成できます。

```bash
tools/make_webstore_upload_images.sh
tools/make_webstore_screenshots_1400_560.sh
tools/make_webstore_screenshots_640_400.sh
tools/make_webstore_screenshots_440_280.sh
```

生成ファイルは `tools/webstore_screenshot_outputs/` に出力されます。`tools/` は開発補助用のため、Chrome Web Store 提出用 ZIP には含めない方針です。

### テスト構成

| テストファイル | テスト対象 | 内容 |
|---|---|---|
| `tests/content.test.js` | `content.js` | `getMediaId` / `getBestImageUrl` / `blobUrlToBase64` / `replaceWithWarning` |
| `tests/content.advanced.test.js` | `content.js` | `checkImage` 各分岐 / メッセージリスナー |
| `tests/popup.test.js` | `popup.js` | `getLevelInfo` / `updateThresholdUI` / `updateStatusUI` |
| `tests/popup.advanced.test.js` | `popup.js` | `showToast` / `saveSettings` / イベント発火 |
| `tests/offscreen.test.js` | `offscreen.js` | `base64ToBlob` / `calcNsfwScore` |
| `tests/offscreen.advanced.test.js` | `offscreen.js` | `bitmapToTensor` / 判定ハンドラー |
| `tests/offscreen.html.test.js` | `offscreen.html` | `models/tf-wasm-bundle.js` など script 参照先の存在確認 |

### カバレッジ

```
--------------|---------|----------|---------|---------|
File          | % Stmts | % Branch | % Funcs | % Lines |
--------------|---------|----------|---------|---------|
content.js    |   84.27 |    74.19 |   87.50 |   84.32 |
offscreen.js  |   98.80 |    81.81 |   92.85 |  100.00 |
popup.js      |  100.00 |    80.00 |   91.66 |  100.00 |
All files     |   91.15 |    76.00 |   90.00 |   91.69 |
--------------|---------|----------|---------|---------|
```

## Biome 実行方法

### Biome 利用準備

Biome を開発依存関係としてインストールします。

```
npm install --save-dev --save-exact @biomejs/biome
```

設定ファイルはリポジトリ直下の `biome.json` を使用します。

### このプロジェクトでの Biome 運用方針

- Linter は Biome を使用します。
- Formatter は無効化しており、`npm run lint` は静的解析専用です。
- 解析対象は主に JavaScript ファイルで、`models/` と `coverage/` は除外しています。
- Chrome拡張機能の `chrome` グローバル、TensorFlow.js の `tf` グローバル、Jest のテスト用グローバルは `biome.json` で許可しています。

### Biome による静的解析の実行

以下のコマンドで、JavaScriptファイルの静的解析を実行します。

```
npm run lint
```

実行すると、コードの問題箇所が一覧で表示されます。
問題がない場合、以下のように表示されます。

```
% npm run lint                                                           

> nsfw-guardian-v2@1.0.0 lint
> biome lint .

% 
```

### Biome による自動修正

以下のコマンドで、Biome が安全に自動修正できる問題を修正します。

```
npm run lint:fix
```

`lint:fix` は lint ルールに基づく safe fix を適用します。フォーマッタは無効化しているため、コード整形だけを目的にした変更は行いません。

> **注意**: Biome が自動修正できない問題については、手動での修正が必要です。

## 技術的背景

### 拡張機能の処理の流れ

<img width="607" height="165" alt="スクリーンショット 2026-03-02 0 30 12" src="https://github.com/user-attachments/assets/85a5ebda-eb0b-458a-b5fb-6a01c9a96405" />

### Manifest V3 × TensorFlow.js の課題

Chrome拡張Manifest V3では Content Security Policy により `eval` および `new Function` が禁止されています。  
TensorFlow.jsのCPUバックエンドはこれらを使用するため、**WASMバックエンド**を採用し、browserifyで`eval`を含まないバンドルを生成することで対応しています。

### Offscreen Document の活用

TensorFlow.jsの実行にはDOM環境が必要なため、Manifest V3の **Offscreen Document API** を使用してバックグラウンドでモデルを実行しています。

### XのDM添付画像（blob: URL）への対応

XのDMに添付された画像は `blob:https://x.com/...` 形式のURLで描画されます。  
Offscreen DocumentからはBlob URLにアクセスできないため、content.js（ページコンテキスト）でcanvasを使ってbase64に変換してからOffscreen Documentに渡す方式を採用しています。

## 使い方

1. Chromeに拡張機能を読み込みます。
2. Chromeから [X(旧Twitter)](https://x.com/) を開きます。
3. XのDMやタイムラインの画像が自動的にチェックされ、不適切な画像はブロック表示されます。
4. ブロック表示された画像を表示したい場合、ブロック画像の「クリックで表示」ボタンをクリックする事で、画像を表示できます。
5. 拡張機能のアイコンをクリックして感度（判定閾値）を調整できます。

## 注意事項

- 本Chrome拡張機能はローカル処理のみです。画像データは、外部サーバーやシステムへ送信しません。
- 本Chrome拡張機能は、ユーザーのWebブラウザ内で画像表示を制御するものであり、Xの画像スクレイピングや自動操作をするものではございません。
  - 非APIの自動化(Xをスクリプトで操作)をするものではございません。
- WASM(WebAssembly)のマルチスレッドは無効化しているため、画像チェック時の推論に数百ms程度かかります。
- 画像判定精度については、NSFWJSモデルの性能に依存いたします。
- 100%の精度で、センシティブ画像を判定できない可能性がございます。

## 開発者について

- **na0AaooQ（青木 直之）**

Qiita: [https://qiita.com/na0AaooQ](https://qiita.com/na0AaooQ)

- 開発の詳細は Qiita の記事をご覧ください。

👉 [TensorFlow.js × NSFWJS × Chrome拡張機能で、センシティブ画像を自動ブロックする機能を自作しました](https://qiita.com/na0AaooQ/items/128f68328497683332cb)

## お問い合わせ先

以下のいずれかの方法で、お問い合わせください。

開発者（青木直之）のポートフォリオサイトの「お問い合わせ画面」 https://portfolio.na0aaooq.com/contact.html

　または

X（旧Twitter）のポストやリプ（[@na0AaooQ](https://x.com/na0AaooQ)）

## License

MIT License

Copyright (c) 2025 Aoki Naohisa

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
