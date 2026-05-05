import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia } from "@remotion/renderer";
import path from "path";
import fs from "fs";

async function start() {
  // 建立輸出資料夾
  const outDir = path.resolve("./out");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  console.log("📦 正在打包專案...");
  const bundleLocation = await bundle(path.resolve("./src/index.ts"));

  console.log("🔍 讀取所有 Composition...");
  const compositions = await getCompositions(bundleLocation);
  console.log(`找到 ${compositions.length} 個 Composition：${compositions.map((c) => c.id).join(", ")}\n`);

  for (const composition of compositions) {
    const outputLocation = path.resolve(`./out/${composition.id}.mp4`);
    console.log(`🎬 [${compositions.indexOf(composition) + 1}/${compositions.length}] 渲染 ${composition.id} ...`);

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation,
      crf: 14,
    });

    console.log(`   ✅ 完成 → out/${composition.id}.mp4\n`);
  }

  console.log("🎉 全部影片渲染完成！");
}

start().catch((err) => {
  console.error("❌ 渲染失敗：", err);
  process.exit(1);
});
