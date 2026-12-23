---
id: warudo-build-guide
title: WARUDOキャラクターの作り方
sidebar_position: 2.5
description: MingToonキャラクターをWARUDOで使える.warudoファイルにする手順です。準備物、3つのビルド方法、読み込み、確認、トラブルシューティングを説明します。
---

# WARUDOキャラクターの作り方

> このページを終えると、MingToonキャラクターが入った`.warudo`ファイルが作成され、WARUDOで読み込んで確認できるようになります。
> 初めての場合は、[方法 1](#route-mingtoon)から進めてください。

## 作成方法は3つ {#routes}

| | 方法 1. MingToon `WARUDO 用ビルド` | 方法 2. WARUDO Mod Mate | 方法 3. WARUDO SDKのみ使用 |
|---|---|---|---|
| 一行説明 | MingToonに含まれる専用のビルドウィンドウ | StudioRamingの無料モッド作成補助ツール | WARUDOが提供する標準ツール |
| 自動で行うこと | モード名・アイコン・出力フォルダー・バージョンの設定、必要なMingToonスクリプトの組み込み、ビルド後の設定の復元、未保存シーンの保存確認 | 名前・フォルダー・ビルド履歴の管理、複数の連続ビルド | なし。以下の手順を自分で行います |
| 自分で行うこと | 準備物を整えること、ビルドターゲットをWindows 64-bit | 準備物を整えること、キャラクター設定（Setup Character） | 準備物を整えること、キャラクター設定、モード名・アイコン |
| こんな方に | 初めて作る方、MingToonキャラクターをお使いの方 | すでにMod Mateをお使いの方 | WARUDO公式の方法をそのまま使いたい方 |

MingToonキャラクターであれば、**方法 1をおすすめします。**

3 つの方法はいずれもビルド時に MingToon のランタイムスクリプトと深度フックを組み込むため、通常版 WARUDO・WARUDO Pro の両方で深度エフェクトを使用できます。

---

## 1. 準備物 {#requirements}

### 1-1. 使用するWARUDOによって決めます

| 使用するWARUDO | Unityのレンダーパイプライン | MingToonパッケージ |
|---|---|---|
| **WARUDO Pro** | **URP** (Universal Render Pipeline 12.x) | MingToon基本パッケージ + **MingToon URPアドオン** |
| **通常版WARUDO** | **BRP** (Built-in Render Pipeline) | MingToon基本パッケージ |

- Unityは**2021.3.45f2**、WARUDO Mod SDKは**0.15.2**を基準とします。
- URPアドオンは基本パッケージと**同じバージョン**である必要があります。異なる場合、Unity Consoleに1行の案内が表示されます。
- 0.1.18 から `StudioRaming.MingToon.URP.Warudo` アセンブリは `System.Reflection` を使わず直接接続するため、WARUDO Mod SDK 0.15.2 の UMod コードセキュリティ検証をエラーなく通過します。
- URPアドオンは商用ライセンス（Streaming/Creator）で入手できます。どのライセンスが必要かは[ライセンス案内](/legal/beta-license#which-license)をご覧ください。
- VRChatプロジェクトと兼用することはできません。WARUDO専用のプロジェクトを別に作成してください。→ [インストール](/getting-started/installation)

### 1-2. インストール手順

MingToonは**Atelier Managerのみで**インストールおよびアップデートします。

1. Unity Hubで、Unity 2021.3.45f2を使ってWARUDO用のプロジェクトを新規作成します。
2. [WARUDO公式SDKインストール案内](https://docs.warudo.app/docs/modding/sdk-installation)に従って、WARUDO Mod SDKを入れます。
3. [Atelier Manager](https://atelier.io.kr/atelier-manager)でMingToon基本パッケージをインストールします。コンパイルが終わり、Consoleにエラーがないことを確認します。
4. WARUDO Pro用（URP）の場合は、同じAtelier Managerで**MingToon URPアドオン**も同じバージョンでインストールします。
5. WARUDOがSteamにインストールされている必要があります。方法 1の既定の出力フォルダーは、SteamのWARUDOフォルダーです。

![Atelier Managerのウィンドウで、MingToonがインストールされた一覧](/img/warudo-build/01-atelier-manager.png)

### 1-3. ビルド前に一度設定しておくこと {#requirements-settings}

1. **Mod Toolのセキュリティ設定:** 通常は何もする必要はありません。WARUDO Mod SDKは、モッド内のスクリプトを許可する状態（`Allow Scripts In Mods`がオン）で入っています。この設定は`Warudo > Mod Settings`ウィンドウには表示されません。ビルドが「WARUDO Mod Tool の設定でモード内のスクリプトがブロックされています」という案内を出して止まった場合は、Mod SDKをインストール案内どおりに入れ直してから、もう一度ビルドしてください。
2. **ビルドターゲット:** `File > Build Settings`で`PC, Mac & Linux Standalone`を選び、Target Platformを`Windows`、Architectureを`Intel 64-bit`にしてから`Switch Platform`を押します。（方法 1は、別のターゲットの場合は案内を表示し、何も書き込む前に停止します。案内の`今すぐ切り替え`で変更することもできます。）


---

## 2. 方法 1. MingToon `WARUDO 用ビルド` {#route-mingtoon}

### 2-1. ビルドウィンドウを開く

キャラクターをシーンに置き、以下のいずれかの方法で開きます。MingToonが入ったオブジェクトでのみ表示されます。

- **Hierarchyでキャラクターを右クリック > `MingToon > Build for WARUDO (Character)`**
- または、キャラクターの`MingToon Manager`インスペクターで`開始`項目の`WARUDO 用ビルド`を展開し、`キャラクターとしてビルド...`を押します。

![Hierarchyの右クリックメニューのMingToon > Build for WARUDO (Character)](/img/warudo-build/02-menu.png)
![MingToon Managerの開始項目、WARUDO 用ビルドセクション](/img/warudo-build/03-manager-section.png)

メニューが表示されない場合は[トラブルシューティング](#troubleshooting)をご覧ください。

### 2-2. ビルドウィンドウで決めること

![WARUDO 用ビルドウィンドウ、キャラクターカード1枚](/img/warudo-build/04-build-window.png)

1. カードの`種類`が`キャラクター`になっているか確認します。小物の場合は`キャラクター`に変更します。
2. `モード名`を確認します。既定はオブジェクト名です。
3. アイコンは、Sceneビューでキャラクターを表示させてから`アイコンを撮り直す`を押すと、その構図で撮り直されます。押さなくても、正面の構図で自動的に撮影されます。
4. ウィンドウ下部で`出力フォルダ`（`選択...`で変更、`既定`はWARUDOのインストールフォルダーに戻す）、`バージョン`、`作者`を決めます。空欄のままにすると、WARUDO Mod Toolの設定の値を使用します。
5. 同じ名前のモッドが既にある場合は、`同じ名前がある場合は番号を付ける (_2, _3)`をオンにして名前の後ろに番号を付けるか、オフのまま`置き換える`を押して上書きします。
6. `ビルド`を押します。未保存のシーンやアセットがある場合は、先に`保存してビルド`ウィンドウが表示されます。

### 2-3. 自分で行う必要がないこと

- キャラクターに必要なMingToonスクリプト（`MingToonWarudoCloseFitHost` など）は、モッドに自動的に組み込まれます。
- URP では、前髪・顔のステンシル透過が表情パーツや後ろ髪の内側まで突き抜けないよう、ビルド時にサブメッシュを自動で 4 分割して処理します。ユーザーがレンダーキューを手で調整する必要はありません。
- シーンとマテリアルは変わりません。ビルドが終わると、Mod Toolの設定も元に戻ります。
- 衣装が独自のボーン（アーマチュア）を持つキャラクターも、ビルド用の複製で同じ名前の体のボーンに合わせ、ヒューマノイドとして読み込まれます。（0.1.16-hotfix.10から）
- Atelier Managerの保護ファイル（`.srlock`）が作成された場合は、モッドファイルのすぐ横に移動します。

### 2-4. 完了の確認方法

- エラーなく完了すると、`出力フォルダ`に`<モード名>.warudo`ファイルが作成されます。既定の出力フォルダーは、SteamのWARUDOの`Characters`フォルダーです。
- Consoleに`[MingToon]`のエラーがないか確認します。ログの読み方は[WARUDOモッドのビルド](/platforms/warudo#warudo-mod-build)に記載されています。

---

## 3. 方法 2. WARUDO Mod Mate {#route-mod-mate}

WARUDO Mod Mateは、StudioRamingが配布している無料の補助ツールです。入手先とインストール方法は[WARUDO Mod Mate案内](https://github.com/StudioRaming/WARUDO-Mod-Mate)に記載されています。

1. Mod Mateのパッケージをインポートします。（`Assets > Import Package > Custom Package...`）
2. 先に、以下の[方法 3の手順1（Setup Character）](#route-sdk)でキャラクターをWARUDO用に準備します。Mod Mateはキャラクターのリギングを作成しません。
3. Hierarchyでキャラクターを右クリックし、`WARUDO Mod Mate > Character`を選びます。
4. `Warudo ビルド · キャラクター (Character)`ウィンドウが開きます。`MOD名`を確認します。既定はオブジェクト名です。名前を加工したい場合は、`名前の前にシーン名を付ける`、`名前の後ろに今日の日付を付ける`、`同名があれば番号を付ける (_2, _3…)`のいずれかをオンにします。
5. ウィンドウ下部の行に出力フォルダー、バージョン、作者が表示されます。既定の出力フォルダーはインストールされたWARUDOの`Characters`フォルダーです。別の場所に出力する場合は`設定を開く`を押し、Mod Mateウィンドウのビルド設定で変更します。
6. サムネイルが撮れなかったという案内が出たら、Sceneビューでキャラクターが見えていることを確認して`サムネイル撮り直し`を押します。準備ができたら`ビルド`を押します。中止する場合は`キャンセル`を押します。

（Mod Mateウィンドウの表示言語は、右上のリストで切り替えられます。上の名前は日本語表示のものです。）

![Mod MateのWarudo ビルド · キャラクターウィンドウ](/img/warudo-build/09-mod-mate-quick-build.png)

![Hierarchyの右クリックメニューのWARUDO Mod Mate > Character](/img/warudo-build/05-wmm-menu.png)

**自分で行うこと:** キャラクター設定（Setup Character）、MingToonスクリプトが組み込まれているかの確認（下記の[確認](#verify)）。 

## 4. 方法 3. WARUDO SDKのみ使用 {#route-sdk}

### 4-1. キャラクター設定

1. `Warudo > Setup Character...`を開きます。
2. Hierarchyでキャラクターのオブジェクトを選びます。選ぶまでは、ウィンドウに`Please select the character GameObject in scene.`と表示され、ボタンは押せません。
3. 上部の`Active mod`が、これから作るMODの名前であることを確認します。その下の`Has animator`と`Normalized bones`には`True`または`False`が表示されます。
4. `Setup selected GameObject as character mod`ボタンを押します。

（このウィンドウは英語のみで表示されます。）

![Warudo > Setup Characterウィンドウ](/img/warudo-build/06-setup-character.png)

### 4-2. モッドの作成とビルド

1. モッドを新しく作る場合は`Warudo > New Mod`で作成し、既にある場合は`Warudo > Switch Active Mod...`で選びます。
2. キャラクターのプレハブがアクティブなモッドフォルダーにあるか確認します。
3. `Warudo > Build Mod`（ショートカット `Ctrl+Shift+B`）を実行します。

![Warudoメニュー: New Mod, Switch Active Mod, Setup Character, Mod Settings, Build Mod](/img/warudo-build/07-warudo-menu.png)

**自分で行うこと:** 名前、アイコン、出力先、バージョンを自分で決めます。ビルドが終わったら、作成された`.warudo`ファイルをWARUDOの`Characters`フォルダーに手動でコピーします。

`Warudo > Build Mod` 実行時、MingToon はキャラクターに必要なランタイムアセンブリ（`MingToonManager`、`MingToonWarudoCloseFitHost` など）をバックグラウンドでコンパイルし UMod フック経由で同梱するため、この方法で作成したモッドでも深度エフェクトが機能します。エディター起動直後のバックグラウンドコンパイル（約 30 秒）完了前にビルドを押した場合は準備中の案内で停止するので、少し待ってから再度ビルドを押してください。

---

## 5. 作成したファイルの場所とWARUDOでの読み込み {#load}

1. 作成された`<モード名>.warudo`がSteam版WARUDOの`Characters`フォルダーにあるか確認します。（方法 1と2の既定の出力）
2. 横に`<モード名>.srlock`ファイルがある場合は、**一緒に置いてください。** ファイルを移動またはコピーするときは、両方をまとめて移動します。
3. WARUDOを起動し、`アセットを追加する`を押して`キャラクター`を追加します。追加したキャラクターで、キャラクターソースを選ぶリストを開き、作成したばかりのモッドを選びます。日本語表示での名前です。詳しい操作は[WARUDO公式案内](https://docs.warudo.app/)に従ってください。


## 6. 正しく動作しているかの確認 {#verify}

### 6-1. 初めて読み込んだとき

- キャラクターがマゼンタ（ピンク）や透明ではなく、MingToonのルック（影の階調、アウトライン）で表示されている必要があります。
- キャラクターがTポーズで立っているのではなく、WARUDOのヒューマノイドとして動く必要があります。

![WARUDOで読み込んだMingToonキャラクター](/img/warudo-build/08-in-warudo.png)

### 6-2. WARUDO Environmentの照明設定

WARUDOのEnvironment（環境）にある照明関連の設定は、MingToonキャラクターの明るさと影に影響します。

- **キャラクターに影響するライト（Lights Affect Character）:** シーン内で最も明るい指向性ライトが **いいえ（No）** に設定されているとキャラクターレイヤーを照らさず、キャラクターを照らす別の強い指向性ライトが主光源枠へ昇格します。
  - キャラクターに **WARUDO Close Fit Host**（URP 変換時に自動追加、または `StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection` で追加）があれば、昇格した指向性ライト方向に専用の近接シャドウマップが描かれます。
  - ホストがない場合、URP はその副次的な指向性ライトのシャドウマップを描かないため、キャラクターに影が落ちません。
  - どの指向性ライトもキャラクターに届かない場合は近接シャドウマップを描かず、代替のフォールバック光源方向を使用します。

### 6-3. エフェクトが見えないときに確認すること

1. ビルド後にMingToonをアップデートした場合は、キャラクターを再ビルドします。
2. 以前のバージョンで作成したMingToonキャラクターを、同じWARUDOの起動中に既に読み込んでいた場合は、WARUDOを一度再起動します。
3. 使用しているパイプラインとパッケージが合っているか、[準備物](#requirements)の表で確認します。

4. **WARUDO Pro（URP）での深度リムライト・深度シャドウ表示条件:** マテリアルの**深度エフェクト**と**深度リムライト**または**深度シャドウ**がオンになっており、キャラクターに **WARUDO Close Fit Host**（`MingToonWarudoCloseFitHost`：URP 変換時に自動付与、または `StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection` で追加）が付いていて実行時に `MingToonUrpDepthEffectsRendererFeature` がカメラ深度を要求しているか、WARUDO 側がすでにカメラ深度を描画している必要があります。
5. **通常版 WARUDO（BRP）での深度表示条件:** WARUDO インストール先の `Warudo_Data/StreamingAssets/Playground` に `MingToonWarudoDepthBridge.cs` が導入されている必要があります。

---

## 7. トラブルシューティング {#troubleshooting}

| 症状 | 確認すること |
|---|---|
| `WARUDO 用ビルド`メニューが表示されません | MingToonが入ったシーンのオブジェクトを選んでいるか、プロジェクトにWARUDO Mod Toolが入っているか確認してください。Playモードでは表示されません。 |
| ビルドが「アクティブなビルドターゲットが ...」と表示されて止まります | `File > Build Settings`でWindows 64-bitに設定して`Switch Platform`を実行してから、再度ビルドしてください。案内ウィンドウの`今すぐ切り替え`でも切り替えられます。 |
| `WARUDO Managed フォルダーがありません` | WARUDOを別のSteamライブラリに移動した場合は、`Managed`フォルダーがある実際のインストール先が検出されているか確認してください。既定のSteamフォルダーに空のフォルダーが残っていると、Consoleに警告が表示されます。 |
| マゼンタ（ピンク）で表示される、またはシェーダーがないと表示されます | パイプラインに合ったパッケージか確認してください。URPプロジェクトには、URPアドオンが基本パッケージと同じバージョンで入っている必要があります。→ [トラブルシューティング: マゼンタ](/troubleshooting) |
| ビルドは完了しましたが、深度エフェクト・影エフェクトが表示されません | MingToonのアップデート後はキャラクターを再ビルドし、WARUDOを一度再起動してください。効果ごとの条件は[深度エフェクト](/guides/depth-effects)をご覧ください。 |
| 保護ファイル（`.srlock`）に関する案内が表示されます | Consoleに`[Atelier] 保護ファイルを作成しました: …`に続けて`販売ファイルにはこの .srlock だけをアップロードし、元の .warudo はアップロードしないでください。`と表示された場合は、Atelier Managerでそのモッドの保護がオンになっています。この文は、販売するときにアップロードするファイルを知らせる案内です。自分のPCで使うときは、`.warudo`ファイルの横にある`.srlock`ファイルも一緒に置き、移動するときも一緒に移動します。 |
| MingToonをアップデートできません | Unityエディターを開いたまま、ファイルを直接変更しないでください。Atelier Managerの`Update`でのみ更新します。更新中、マネージャーがプロジェクトを一度開き直します。 |


## 次へ

[Warudoプラットフォーム案内](/platforms/warudo) · [深度ベースのエフェクト](/guides/depth-effects) · [トラブルシューティング](/troubleshooting#warudo)
