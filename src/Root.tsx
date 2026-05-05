import { Composition } from "remotion";
import { StinkyTofuStory, VideoSchema } from "./Video";

const SHARED = {
  durationInFrames: 420,
  fps: 30,
  width: 1080,
  height: 1920,
  schema: VideoSchema,
} as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        {...SHARED}
        id="StinkyTofuStory-EN"
        component={StinkyTofuStory}
        defaultProps={{
          locale: "en",

          // Assets
          bgImage:   "market.png",
          heroImage: "tofu.png",
          sideImage: "kimchi.png",

          // Scene 1
          productName: "Stinky Tofu",
          tagline1:    "Taiwan's Night Market Icon",
          tagline2:    "— The Scent You Simply Can't Resist —",

          // Scene 2
          featureLabel:  "✦  Signature Flavor  ✦",
          feature1Title: "Outer Crust",
          feature1Sub:   "Golden & Crispy",
          feature2Title: "Inside",
          feature2Sub:   "Silky & Tender",
          sideItemTitle: "House Kimchi on the Side",
          sideItemSub:   "Tangy · Refreshing · Addictive",

          // Scene 3
          ctaHeadline:  "Tonight, Treat Yourself!",
          brandTagline: "Always EN Life • Taiwan Food Map",

          // Scene 4
          offerBadgeLabel: "✦  LIMITED OFFER  ✦",
          offerLine1:      "Buy 2 Get 1",
          offerHighlight:  "FREE",
          offerSub:        "Tonight only · While supplies last",
          originalPrice:   "NT$120",
          salePrice:       "NT$80",
          location:        "📍 Shilin Night Market · Stall A-08",
          socialHandle:    "@alwaysenlife  •  #StinkyTofu",
        }}
      />

      <Composition
        {...SHARED}
        id="StinkyTofuStory-ZH"
        component={StinkyTofuStory}
        defaultProps={{
          locale: "zh",

          // Assets
          bgImage:   "market.png",
          heroImage: "tofu.png",
          sideImage: "kimchi.png",

          // Scene 1
          productName: "臭豆腐",
          tagline1:    "台灣夜市・百年靈魂美食",
          tagline2:    "那個讓你忍不住回頭的香氣",

          // Scene 2
          featureLabel:  "✦  招牌風味  ✦",
          feature1Title: "外皮",
          feature1Sub:   "金黃酥脆",
          feature2Title: "內裡",
          feature2Sub:   "嫩滑多汁",
          sideItemTitle: "搭配手工泡菜",
          sideItemSub:   "酸甜解膩・清爽開胃",

          // Scene 3
          ctaHeadline:  "今晚，就來一份！",
          brandTagline: "Always EN Life • 台灣美食地圖",

          // Scene 4
          offerBadgeLabel: "✦  限時優惠  ✦",
          offerLine1:      "買二送一",
          offerHighlight:  "送",
          offerSub:        "今晚限定・數量有限",
          originalPrice:   "NT$120",
          salePrice:       "NT$80",
          location:        "📍 台灣夜市・A-888 號攤位",
          socialHandle:    "@alwaysenlife  •  #臭豆腐",
        }}
      />
    </>
  );
};
