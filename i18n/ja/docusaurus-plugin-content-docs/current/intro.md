---
id: intro
title: MingToon について
sidebar_label: はじめに
slug: /
---

# MingToon

> このページでは MingToon が何であるかを説明します。
> すぐに始めるなら[インストール](/getting-started/installation)へ進んでください。

## 一行でいうと

MingToon は VRChat と Warudo のアバター向けキャラクタートゥーンシェーダーです。
顔の影、表面の色と質感、シルエットを 1 つのインスペクターで扱います。
マテリアルは 1 つずつ作り、アバター全体は MingToon Manager で揃えます。

## はじめてならこの順番で

1. [インストール](/getting-started/installation) — Unity のバージョンを合わせ、Atelier Manager でインストールします。
2. [Manager ではじめる](/getting-started/first-material) — アバターを 1 体変換します。
3. [基本設定ガイド](/guides/basics) — 色と明るさを決めます。
4. [ライティングとシャドウ](/guides/light-and-shadow) — 影の境界を整えます。

## 何が変わるのか

![同じアバターの顔を変換前と変換後で並べてレンダリングした比較画像](/img/intro/intro-01-before-after.png)

### 影を 3 種類に分けて使います

表面の凹凸が作る影が**フォームシャドウ**です。
リアルタイムライトが落とす影が**影の投影**です。
カメラが測る前後の情報を読む影が**デプスシャドウ**です。
詳しくは[ライティングとシャドウ](/guides/light-and-shadow)と[深度ベースエフェクト](/guides/depth-effects)をご覧ください。

### 色と質感を層で重ねます

テクスチャ、ノーマルマップ、MatCap（1 枚の球状画像で光沢を模す方式）を重ねます。
マスク（効果を適用する部分だけを白く塗った白黒画像）で範囲を分けます。
詳しくは[ディテールマップ](/guides/detail-maps)、[シャドウパターン（スクリーントーン）](/guides/shadow-pattern)、[アウトライン](/guides/outline)をご覧ください。

### アップロード時に自動で軽くなります

編集中はすべての機能をオンにできる重いシェーダーを使います。
VRC SDK のアップロードや WARUDO モードのビルドを実行すると、使う機能だけを残します。
詳しくは[ビルド時の自動最適化](/workflow/build-optimization)をご覧ください。

## インスペクターの 8 タブと文書

設定全体はよく使う順に **8 つのタブ**に整理されています。簡易モードから始める方法は[インスペクターの使い方](/guides/inspector)を参照してください。

| インスペクターのタブ | 含まれる機能 | 文書 |
|---|---|---|
| **基本** | 基本サーフェス · 追加テクスチャ · アルファ · サーフェス描画 · ライティング · マスター調整 | [基本設定](/guides/basics) · [リファレンス](/reference/basics) |
| **影** | フォームシャドウ · キャストシャドウ · 影の色 · スクリーントーンパターン | [ライティングとシャドウ](/guides/light-and-shadow) · [リファレンス](/reference/light-and-shadow) |
| **質感** | ノーマルマップ · MatCap（明るさ境界・ぼかし含む） · PBR · トゥーンスペキュラ · 領域マスク · ファー（毛） | [質感 · ディテールマップ](/guides/detail-maps) · [ファー（毛）](/guides/fur) · [リファレンス](/reference/detail-maps) |
| **リム** | リムライト · エッジリム · 逆光 · 正面光 · 影の反射光 | [リム](/guides/rim) · [リファレンス](/reference/rim) |
| **効果** | **ディテールマップ（0.1.18）** · 発光 · グリッター | [ディテールマップ](/guides/detail-maps#디테일-맵-0118) · [リファレンス](/reference/detail-maps) |
| **キャラクター** | フェイスシェーディング · 顔 SDF · **ヘアハイライト** · **前髪ステンシル透過** · ノーマルアウトライン · 高さグラデーション | [キャラクター表現](/guides/character) · [アウトライン](/guides/outline) |
| **画面** | 深度リムライト · 深度シャドウ · SSAO（半径・バイアスを上部に配置） · インナーアウトライン | [深度エフェクト](/guides/depth-effects) · [リファレンス](/reference/depth-effects) |
| **高度** | 全エフェクト · 描画無効化 · ステンシル · レンダーステート | [インスペクターの使い方](/guides/inspector) · [リファレンス](/reference/basics) |

:::info[MingToon は開発中の Early Access 製品です]
正式リリースまで、機能・画面・描画結果が変わったり、追加・削除されたりすることがあります。変更はパッチノートでお知らせします。
Unity Atelier Manager で **Core（無料、BRP）** · **Core（商用、BRP）** · **URP Addon** の 3 つのパッケージとして配布されています。非商用利用は無料です。収益化した配信・動画や販売には商用ライセンスが必要です。
[現在の制限とリリース](/limitations)と[ライセンスのご案内](/legal/beta-license)を先にお読みください。
:::

## 助けを得られる場所

[Atelier の販売ページ](https://atelier.io.kr/atelier/asset/raming/34) · [公式 Discord サーバー](https://discord.gg/Zsj6pkWKKs)

バグは Discord のバグ報告チャンネルへお送りください。
次の 5 つを一緒に書いていただくと再現が早くなります。

1. Unity のバージョンと対象プラットフォーム (VRChat PC / Warudo / 一般 Unity)
2. レンダーパイプライン (BRP / URP 12.x)
3. MingToon のバージョン (Managerヘッダーのバージョン表示)
4. Console ログの全文
5. 再現手順
