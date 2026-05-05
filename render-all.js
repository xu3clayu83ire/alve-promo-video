import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia } from "@remotion/renderer";
import path from "path";
import fs from "fs";

async function start() {
  console.log("正在打包專案...");
  const bundleLocation = await bundle(path.resolve("./src/index.ts"));

  console.log("正在讀取名言資料...");
  const quotesData = JSON.parse(
    fs.readFileSync(path.resolve("./public/quotes.json"), "utf8")
  );

  for (let i = 0; i < quotesData.length; i++) {
    const item = quotesData[i];
    const outputLocation = path.resolve(`./out/quote_${item.id}.mp4`);
    console.log(`正在渲染影片 ${item.id}：${item.author}...`);

    // 關鍵修正：在每次迴圈內重新取得 Compositions，避免物件參照快取
    const comps = await getCompositions(bundleLocation);
    const composition = comps.find((c) => c.id === "MySimpleVideo");

    await renderMedia({
      composition: {
        ...composition,
        // 直接在此處覆寫 inputProps 保證不受到預設 defaultProps 影響
        props: {
          quote: item.quote,
          author: item.author,
        },
      },
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation,
      inputProps: {
        quote: item.quote,
        author: item.author,
      },
    });
  }
  console.log("所有影片渲染完成！");
}

start();