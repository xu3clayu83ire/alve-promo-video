# alai-test-remo

以 **Remotion + React + TypeScript** 製作的短影音自動化生成專案，主要用於產出直式行銷影片（Reels / Shorts 格式）。

## 專案概覽

| 項目 | 規格 |
|---|---|
| 解析度 | 1080 × 1920（9:16 直式）|
| 幀率 | 30 fps |
| 影片長度 | 14 秒（420 幀）|
| 支援語言 | 繁體中文（zh）、English（en）|

### Composition 清單

| ID | 說明 |
|---|---|
| `StinkyTofuStory-ZH` | 臭豆腐夜市行銷影片（中文版）|
| `StinkyTofuStory-EN` | Stinky Tofu night market promo（英文版）|

影片共 4 個場景：Hook → 產品特色 → CTA → 限時優惠，使用 slide / fade / wipe 轉場動畫。

## 技術棧

- [Remotion](https://www.remotion.dev/) 4 — React-based 影片渲染框架
- React 19 + TypeScript 5
- Tailwind CSS v4
- `@remotion/google-fonts` — 動態載入 Caveat、Nunito、馬善政、Noto Serif TC
- `@remotion/transitions` — 場景轉場
- Zod — Props schema 驗證（可在 Studio sidebar 直接編輯）

## 安裝

```bash
npm install
```

## 常用指令

**啟動預覽（Remotion Studio）**

```bash
npm run dev
```

**渲染單一影片**

```bash
# 渲染中文版
npx remotion render StinkyTofuStory-ZH --crf=14

# 渲染英文版
npx remotion render StinkyTofuStory-EN --crf=14
```

**批次渲染（從 `public/quotes.json`）**

```bash
node render-all.js
```

**升級 Remotion**

```bash
npx remotion upgrade
```

**Lint 檢查**

```bash
npm run lint
```

## 專案結構

```
src/
  Root.tsx        # 定義所有 Composition 及預設 props
  Video.tsx       # StinkyTofuStory 元件與 4 個場景
  index.ts        # Remotion 入口
public/
  quotes.json     # 批次渲染用的名言資料
  *.png           # 素材圖片（不進 Git 的輸出影片放 out/）
render-all.js     # 批次渲染腳本
```

## 自訂內容

所有文字、圖片、價格等均透過 `VideoSchema`（Zod）定義為 props，可在 Remotion Studio 的 sidebar 即時調整，無需修改程式碼。
