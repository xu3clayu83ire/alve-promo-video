import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadCaveat }      from "@remotion/google-fonts/Caveat";
import { loadFont as loadNunito }      from "@remotion/google-fonts/Nunito";
import { loadFont as loadNotoSerifTC } from "@remotion/google-fonts/NotoSerifTC";

// 直接重用 VideoSchema / VideoProps，不重複定義
export { VideoSchema } from "./Video1";
import type { VideoProps } from "./Video1";

const { fontFamily: enBrushFont } = loadCaveat("normal", { weights: ["700"] });
const { fontFamily: enSerifFont } = loadNunito("normal", { weights: ["600", "800"], subsets: ["latin"] });
const { fontFamily: zhSerifFont } = loadNotoSerifTC("normal", { weights: ["400", "700", "900"] });

type FontProps = { brushFont: string; serifFont: string };

// ── 場景 1：標題登場（0–60 frames, 2s）──────────────────────────────────────
const Scene1: React.FC<Pick<VideoProps, "bgImage" | "productName" | "tagline1"> & FontProps> = ({
  bgImage, productName, tagline1, brushFont, serifFont,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity  = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bounce     = spring({ frame, fps, config: { damping: 12 } });
  const textOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0a00" }}>
      <AbsoluteFill style={{ opacity: bgOpacity * 0.45 }}>
        <Img src={staticFile(bgImage)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {/* 主商品名稱 */}
        <div
          style={{
            fontFamily: brushFont,
            fontWeight: 700,
            fontSize: 200,
            color: "#D97706",
            lineHeight: 1,
            textAlign: "center",
            transform: `scale(${bounce})`,
            textShadow: "6px 6px 0 rgba(0,0,0,0.4)",
          }}
        >
          {productName}
        </div>

        {/* 副標語 */}
        <div
          style={{
            opacity: textOpacity,
            fontFamily: serifFont,
            fontSize: 40,
            color: "#FEFCE8",
            letterSpacing: 4,
            backgroundColor: "rgba(217,119,6,0.7)",
            padding: "14px 52px",
            borderRadius: "12px",
          }}
        >
          {tagline1}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── 場景 2：食物特色展示（60–210 frames, 5s）──────────────────────────────────
const Scene2: React.FC<
  Pick<VideoProps, "heroImage" | "feature1Title" | "feature1Sub" | "feature2Title" | "feature2Sub"> & FontProps
> = ({ heroImage, feature1Title, feature1Sub, feature2Title, feature2Sub, brushFont, serifFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale  = spring({ frame: frame - 0,  fps, config: { stiffness: 100, damping: 14 } });
  const tag1Scale = spring({ frame: frame - 30, fps, config: { stiffness: 110, damping: 16 } });
  const tag2Scale = spring({ frame: frame - 55, fps, config: { stiffness: 110, damping: 16 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF6EE" }}>
      {/* 商品主圖：滿版背景，從中心縮放進場 */}
      <AbsoluteFill style={{ transform: `scale(${imgScale})` }}>
        <Img
          src={staticFile(heroImage)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* 底部漸層遮罩，讓標籤文字更易讀 */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* 特色標籤區 */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-evenly",
          paddingBottom: 80,
        }}
      >
        {/* 特色 1 */}
        <div
          style={{
            transform: `scale(${tag1Scale})`,
            backgroundColor: "#D97706",
            color: "#FEFCE8",
            borderRadius: "20px",
            padding: "28px 44px",
            textAlign: "center",
            boxShadow: "6px 6px 0 rgba(0,0,0,0.2)",
          }}
        >
          <div style={{ fontFamily: brushFont, fontSize: 68, lineHeight: 1 }}>{feature1Title}</div>
          <div style={{ fontFamily: serifFont, fontSize: 34, marginTop: 8, opacity: 0.85 }}>{feature1Sub}</div>
        </div>

        {/* 特色 2 */}
        <div
          style={{
            transform: `scale(${tag2Scale})`,
            backgroundColor: "#78350F",
            color: "#FEFCE8",
            borderRadius: "20px",
            padding: "28px 44px",
            textAlign: "center",
            boxShadow: "6px 6px 0 rgba(0,0,0,0.2)",
          }}
        >
          <div style={{ fontFamily: brushFont, fontSize: 68, lineHeight: 1 }}>{feature2Title}</div>
          <div style={{ fontFamily: serifFont, fontSize: 34, marginTop: 8, opacity: 0.85 }}>{feature2Sub}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── 場景 3：配料 + CTA（210–300 frames, 3s）──────────────────────────────────
const Scene3: React.FC<
  Pick<VideoProps, "sideImage" | "sideItemTitle" | "sideItemSub" | "ctaHeadline" | "brandTagline"> & FontProps
> = ({ sideImage, sideItemTitle, sideItemSub, ctaHeadline, brandTagline, brushFont, serifFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sideScale  = spring({ frame: frame - 0,  fps, config: { stiffness: 90, damping: 12 } });
  const ctaScale   = spring({ frame: frame - 20, fps, config: { damping: 8, stiffness: 100 } });
  const brandOpacity = interpolate(frame, [35, 55], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#D97706",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
      }}
    >
      {/* 配料展示 */}
      <div
        style={{
          transform: `scale(${sideScale})`,
          display: "flex",
          alignItems: "center",
          gap: 36,
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "24px",
          padding: "32px 56px",
        }}
      >
        <Img
          src={staticFile(sideImage)}
          style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            objectFit: "cover",
            border: "6px solid #fff",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
          }}
        />
        <div>
          <div style={{ fontFamily: serifFont, fontSize: 52, fontWeight: 700, color: "#fff" }}>
            {sideItemTitle}
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 34, color: "rgba(255,255,255,0.85)", marginTop: 8 }}>
            {sideItemSub}
          </div>
        </div>
      </div>

      {/* CTA 按鈕 */}
      <div
        style={{
          transform: `scale(${ctaScale})`,
          backgroundColor: "#fff",
          color: "#D97706",
          fontFamily: brushFont,
          fontSize: 64,
          fontWeight: 700,
          padding: "20px 80px",
          borderRadius: "999px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}
      >
        {ctaHeadline}
      </div>

      {/* 品牌標語 */}
      <div
        style={{
          opacity: brandOpacity,
          fontFamily: serifFont,
          fontSize: 28,
          color: "rgba(255,255,255,0.8)",
          letterSpacing: 6,
        }}
      >
        {brandTagline}
      </div>
    </AbsoluteFill>
  );
};

// ── 根元件（Root composition）────────────────────────────────────────────────
export const DynamicFoodStory: React.FC<VideoProps> = (props) => {
  const brushFont = props.locale === "zh" ? zhSerifFont : enBrushFont;
  const serifFont = props.locale === "zh" ? zhSerifFont : enSerifFont;
  const fonts: FontProps = { brushFont, serifFont };

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF6EE" }}>
      {/* 場景 1：0–60 frames */}
      <Sequence from={0} durationInFrames={60}>
        <Scene1
          bgImage={props.bgImage}
          productName={props.productName}
          tagline1={props.tagline1}
          {...fonts}
        />
      </Sequence>

      {/* 場景 2：60–210 frames */}
      <Sequence from={60} durationInFrames={150}>
        <Scene2
          heroImage={props.heroImage}
          feature1Title={props.feature1Title}
          feature1Sub={props.feature1Sub}
          feature2Title={props.feature2Title}
          feature2Sub={props.feature2Sub}
          {...fonts}
        />
      </Sequence>

      {/* 場景 3：210–300 frames */}
      <Sequence from={210} durationInFrames={90}>
        <Scene3
          sideImage={props.sideImage}
          sideItemTitle={props.sideItemTitle}
          sideItemSub={props.sideItemSub}
          ctaHeadline={props.ctaHeadline}
          brandTagline={props.brandTagline}
          {...fonts}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
