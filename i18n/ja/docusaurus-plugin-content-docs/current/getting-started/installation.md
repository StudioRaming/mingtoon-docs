---
id: installation
title: インストール
sidebar_position: 1
---

# インストール

> このページを終えると、MingToon がエラーなく入った Unity プロジェクトができます。
> 約 15 分かかります。

## 始める前の準備

- Unity Hub と下の表に合う Unity バージョン、そして作業するプロジェクトのバックアップ
- VRChat が対象なら VRChat SDK3 (Avatars)

## 1. Unity のバージョンを合わせます

| 対象 | Unity |
|---|---|
| VRChat PC | 2022.3.22f1 |
| Warudo | 2021.3.45f2 |
| 一般 Unity | 2021.3 LTS |

VRChat が対象なら 2022.3.22f1 を使ってください。
MingToon の VRChat ビルドフックは 2022.3 以上でのみコンパイルされます。
2021.3 のプロジェクトにはアップロード時の自動最適化がまったくありません。
1 つのプロジェクトで VRChat と Warudo の両方には対応できないので、分けてください。

![Unity Hub のプロジェクト一覧でエディターバージョンが 2022.3.22f1 と表示された画面](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-01-unity-version.png | Unity Hub 프로젝트 목록에서 대상 프로젝트의 Editor Version 칸이 2022.3.22f1인 상태 | 1200x700 -->

## 2. Atelier Manager でインストールします

MingToon のインストールと更新は、Unity 用の Atelier Manager だけで行います。

1. [Atelier](https://atelier.io.kr/) にログインして、使う商品を入手します。非商用は [MingToon（無料・非商用）](https://atelier.io.kr/atelier/asset/raming/37)、商用は [MingToon Early Access ライセンス](https://atelier.io.kr/atelier/asset/raming/34) です。どちらが必要かは[ライセンスのご案内](/legal/beta-license#which-license)にあります。
2. [Atelier Manager のインストールページ](https://atelier.io.kr/atelier-manager)から Unity 用のマネージャーファイルを入手し、Unity のウィンドウへドラッグして、表示されるダイアログで `Import` を押します。
3. インポートが終わると Atelier Manager ウィンドウが開きます。開かない場合は `Window > Atelier Manager` で開きます。`Login` を押して Atelier アカウントでログインします。
4. 入手した商品がマネージャーの一覧に表示されます。MingToon を選んでインストールします。

ファイルをドラッグする代わりに、`Package Manager > + > Add package from git URL`（Unity 6 は `Install package from git URL`）に `https://github.com/StudioRaming/Onairdeck-Unity-Manager.git` を入力しても構いません。PC に Git が必要です。

![Unity が MingToon パッケージをインポートしてコンパイルを終えた直後の Project ウィンドウ](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-02-import-done.png | Project 창에 MingToon 패키지가 들어오고 진행 바가 사라진 직후 상태 | 1200x700 -->

更新も Atelier Manager で行います。新しいマネージャーのバージョンが出ると、マネージャーの上部にお知らせが表示されるので `Update` を押します。MingToon の新バージョンもマネージャーの一覧から更新します。
Atelier Manager で更新するプロジェクトでは、`StudioRaming > MingToon > Update` メニューは表示されません。更新の確認とインストールはマネージャーが行います。

更新前に Unity プロジェクトをバックアップしてください。Early Access の期間中は UI・機能・見た目が変わることがあるため、更新後は残しておいた元の素材からコピーをもう一度変換することをおすすめします。
既存のコピーをすぐに削除せず、新しい結果と比べてください。アップロード済みのアバターに反映するには、もう一度アップロードします。

## 3. 最初のコンパイルが終わるまで待ちます {#first-compile}

MingToon の初回追加や更新では、Unity がスクリプトを再コンパイルします。
その後、MingToon が現在の環境の初回表示に必要なシェーダーの組み合わせを準備します。
すべての照明・影・インスタンシング・アップロード用バリアントをコンパイルする処理ではありません。

1. 新規インストール・更新のどちらも、前面に **MingToonウォームアップ**の進行バーが出ます。エディターは応答し続け、キャッシュ済みの処理はスキップします。`Cancel`はバーだけを閉じ、残りの準備は画面右下のBackground Tasksで続行します。
2. 終了後にマテリアルを開きます。準備範囲外の組み合わせは初回描画時に追加コンパイルされる場合があります。

![Unity 画面の中央に MingToon ウォームアップの進行バーが出た様子](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-02b-warmup-bar.png | 패키지 임포트 또는 업데이트 직후 MingToon 워밍업 진행 바(첫 화면 준비 X / Y 컴파일 완료)가 뜬 상태 | 1200x700 -->

この作業が始まるのは次の 2 つのうちどれかのときです。

- このプロジェクトに MingToon のコンパイル記録がないとき。はじめて入れたときと、`Library` フォルダーを削除したときです
- Atelier Manager で MingToon パッケージを新しく入れるかバージョンを変え、Unity がパッケージの登録を終えたとき

コンパイル記録はプロジェクトの `Library/StudioRaming/MingToon.warmup` ファイルに残ります。
有効な記録と Unity の実際のパスキャッシュを確認し、準備済みの組み合わせのコンパイル要求を省きます。
記録にはシェーダーソース・Unity バージョン・グラフィックス API などの条件が一致する必要があります。ソースが変わった場合やパスが未準備の場合は、必要な組み合わせを再準備します。
このキャッシュは現在のプロジェクト用です。別の PC や新しいプロジェクトの初回コンパイルまではなくなりません。

進行バーの **Cancel** はバーを閉じるだけです。コンパイルは Unity の Progress の項目に移って続き、進行と中止はエディター右下のステータスバーで見ます。そこで中止すると、それまでに終えた分は記録に残ります。
残りのバリアントは、そのシェーダーをはじめて描画するときに Unity がコンパイルするため、エディターが一瞬止まることがあります。

:::note[かかる時間は約束しません]
コンパイル時間は PC と Unity のシェーダーコンパイラーの数によって大きく変わるため、このページでは時間を書きません。
開発版でのキャッシュ検証と、公開パッケージの新規インストール・更新の受け入れ検証は別の段階です。
コンパイルが一切ないことや、初回インストール時間が一定割合で短くなることは保証しません。
:::

## 4. シェーダーが入ったか確認します

マテリアルを 1 つ選び、Inspector 最上部のシェーダー一覧を開きます。
`StudioRaming/MingToon/MingToon BRP` が見えれば正常です。
URP シェーダーは BRP コアには含まれていません。商用ライセンスをお持ちの方に先行提供される URP アドオンに含まれます。

![Inspector のシェーダードロップダウンに MingToon BRP 項目が見える画面](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-03-shader-list.png | 재질 Inspector의 Shader 드롭다운을 펼쳐 StudioRaming/MingToon/MingToon BRP가 보이는 상태 | 1200x700 -->

## 5. VRChat 連携を確認します

VRChat が対象の場合のみ該当します。リロードが終わったあと、Console に次の行があるはずです。

```text
[MingToon] VRChat build hook compiled and registered.
```

![Console ウィンドウに MingToon のビルドフック登録ログが 1 行出た画面](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-04-hook-log.png | Console 창에서 [MingToon] VRChat build hook compiled and registered. 한 줄이 보이는 상태 | 1200x700 -->

:::danger[この行がない場合]
VRChat ビルドフックがない状態です。
アップロードしても自動最適化がかかりません。
:::

## 6. プロジェクトを検証します

メニューから `StudioRaming > MingToon > Validate Project` を実行します。
ビルドターゲットがシェーダーモデル 4.5 を満たせない場合は `MING-ENV-BUILD-TARGET` エラーが出ます。
その状態で進めると、マテリアルがマゼンタ（ピンク色）になります。
エディターが 2021.3 で VRC SDK がある場合は `MING-VRC-UNITY-VERSION` 警告が出ます。

![Validate Project の実行結果ウィンドウ](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-05-validate.png | Validate Project를 실행해 결과 목록이 표시된 창 | 1200x700 -->

## うまくいったかの確認

- Console に赤いエラーがありません。
- シェーダー一覧に `StudioRaming/MingToon/MingToon BRP` があります。
- VRChat が対象ならビルドフックのログが出ています。
- `Validate Project` の結果にエラーがありません。

4 つのうち 1 つでも合わなければ[トラブルシューティング](/troubleshooting#install)へ進んでください。

## 以前のバージョンから上げた場合 {#이전-버전에서-올라왔다면}

0.1.11から更新を開始するときに「置き換えるファイルを削除できません」と表示された場合は、[旧バージョンの更新エラーへの対処](/troubleshooting#update-011-file-replace)に従って状態を確認してから再試行してください。同じエラーが続く場合はインストールを繰り返さないでください。

更新の直後は、上の[最初のコンパイル](#first-compile)の進行バーがもう一度出ることがあります。
すでに Manager が付いたアバターでは、更新しても[変換ウィザード](/workflow/setup-wizard)は自動では開きません。
ベイクキャッシュが一度作り直されます。
手で消すものはなく、次のビルドやアップロードがその分だけ長くかかります。
VRChat のアバターは再アップロードしないと今回のバージョンが反映されません。
シェーダーがアバターに一緒に載るためです。条件は [VRChat](/platforms/vrchat) にあります。

## 任意: Post Processing Stack v2 {#선택-사항-post-processing-stack-v2}

MingToon は PPv2 がなくても完全に動作します。シーン確認と撮影用です。

1. PPv2 **3.4.0** をインストールします。
2. **Player Settings > Scripting Define Symbols** に `UNITY_POST_PROCESSING_STACK_V2` を手動で追加します。
3. Unity が再コンパイルを終えるまで待ちます。
4. `StudioRaming > MingToon > Create or Repair BRP PPv2 Global Volume` を実行します。

2 番を飛ばすと、4 番のメニューは `StudioRaming > MingToon` の下に表示されません。

## 次に読む文書

[Manager ではじめる](/getting-started/first-material) · [対応環境](/platforms/compatibility) · [トラブルシューティング](/troubleshooting#install)
