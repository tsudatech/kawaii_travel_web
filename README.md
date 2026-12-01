# 旅行メモ — 紹介ページ

旅行メモ（iPhone 向けの旅のしおりアプリ）の紹介ページ。HTML / CSS / Vanilla JS だけの静的サイトで、GitHub Pages 等にそのままデプロイできる。

`tsudatech/puzzle_chan_web` の構成を踏襲し、配色をアプリのカラートークン（`kawaii_travel_memo/Theme/Theme.swift`）に合わせてある。パズルちゃんが淡い青なのに対し、こちらはアプリと同じ紙色の地に焦げ茶の線。スクリーンショットの節は置いていない。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | セマンティック HTML。**日本語の本文はここに書く**。各テキストに `data-i18n-key` |
| `styles.css` | 配色・レイアウト・レスポンシブ。地は `#FFF9F3`、文字と線は `#4A3020`、アクセントは `#3F7E86` |
| `script.js` | 言語切替 (ja / en) ／ scroll ヘッダ ／ fade-in ／ ripple ／ parallax。**英語だけ**をここに持つ |
| `images/app-icon.png` | ヘッダ・hero・favicon のアプリアイコン（1024×1024 を 512 に縮小） |
| `images/kame/*.png` | かめの 4 枚（アプリの `kame_*` アセットを 320 に縮小）。hero・使いかた・フッター |

日本語は `index.html` から読み込んで覚えておく（`script.js` の `captureJapanese`）。パズルちゃんは日本語を
`index.html` と `script.js` の両方に持っていたが、片方だけ直して食い違うのを避けるため一か所にした。
文言を足すときは、`index.html` に `data-i18n-key` 付きで日本語を書き、`script.js` の `en` に同じキーで英語を足す。

文字はアプリと同じ丸ゴシック。アプリは system rounded を使っているので、ここでは M PLUS Rounded 1c を Google Fonts から読む。
ボタンはアプリの主ボタン（`KawaiiButtonStyle`）と同じ「水色の面に焦げ茶のふち」。

## ローカル確認

```bash
cd web
python3 -m http.server 8080
# http://localhost:8080
# 言語は ?lang=en で切り替えられる
```

## デプロイ (GitHub Pages の場合)

リポジトリ設定 → Pages → Source を `web` ディレクトリに向けるか、`web` 配下の中身を `gh-pages` ブランチへコピーする。

## 記載内容の根拠

プライバシーと機能の記述はアプリの実装に合わせてある。変更したら追随させること。

| 記述 | 実装箇所 |
|---|---|
| 場所の検索・地図の長押しで予定に足す | `Views/Map/MapTabView.swift`・`Models/PlaceSearch.swift`（MapKit。検索語は Apple へ） |
| 予定の項目（日・時間・種類・メモ・URL・位置） | `Models/Models.swift`（`Plan`） |
| 持ち物の候補・忘れ物チェック・費用 | `Models/Catalog.swift`・`Views/Trips/` |
| 乗換（Google マップ・Apple マップ・Yahoo!乗換案内） | `Models/TransitLink.swift` |
| 残りを30分ずらす・寄り道を記録・到着！ | `Models/AppModel.swift`・`Views/Map/MapPanels.swift` |
| 旅の1枚（地図と写真の画像。写真に保存・共有） | `Views/Sheets/TripSheets.swift`（`TripCardView`） |
| スタンプ帳・行った県 | `Models/Catalog.swift`（`Achievement`）・`Views/Trips/MemoryViews.swift` |
| お知らせ（出発の数日前の朝・当日の朝・予定の何分前） | `Models/Notifier.swift`（ローカル通知のみ） |
| 予定の共有（リンクにデータを入れる。写真・費用・持ち物・同行者・ふりかえりは送らない） | `Models/TripShare.swift` |
| ウィジェット（行き先・日にち・次の予定を App Group で渡す） | `Shared/WidgetSnapshot.swift` |
| 記録は端末内のファイル・写真は端末内 | `Models/AppModel.swift`（`Documents/state.json`）・`Models/PhotoStore.swift`（`Documents/photos/`） |
| 位置情報は現在地の表示だけ・使用中のみ | `Models/LocationAuth.swift`（`requestWhenInUseAuthorization`） |
| 写真ライブラリは「追加のみ」（旅の1枚の保存） | `INFOPLIST_KEY_NSPhotoLibraryAddUsageDescription` |
| iCloud はキーバリューストア・任意・写真と設定は預けない | `Core/ICloudBackup.swift` |
| 広告は AdMob・IDFA は ATT 次第 | `Ads/ConsentManager.swift`・`Ads/AdMobConfig.swift` |
| 開発者のサーバーへ送らない | `URLSession` 不使用（通信は MapKit・AdMob・iCloud のみ） |
| データをすべて削除 | `Views/Settings/SettingsView.swift`（`AppModel.resetAll`） |
| iOS 26.0 以降・iPhone のみ・縦向き | `project.pbxproj`（`IPHONEOS_DEPLOYMENT_TARGET` / `TARGETED_DEVICE_FAMILY` / `UIInterfaceOrientationPortrait`） |
| 日本語・英語 | `kawaii_travel_memo/ja.lproj` / `en.lproj` |

英語の呼び名（Travel Memo・Trip Card・Stamp Book・Memories・Arrived!・Share plans など）は、アプリの
`en.lproj/Localizable.strings` の訳に合わせてある。ここで訳し直すと呼び名がアプリと食い違う。

ダークモードには対応していない（アプリがライト固定のため、ページでも触れていない）。

## 未確定の項目（公開前に差し替え）

- App Store のダウンロード URL（現状 `href="#"` のプレースホルダ）
- 問い合わせ先メールアドレス（パズルちゃんの紹介ページと同じものを仮置きしている）
- 最終更新日（`privacy_update`）とコピーライトの年
- App Store に出すアプリ名（ページは端末に出る名前「旅行メモ / Travel Memo」で書いている）
# kawaii_travel_web
