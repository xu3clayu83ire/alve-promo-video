import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont as loadCaveat }      from "@remotion/google-fonts/Caveat";
import { loadFont as loadNunito }      from "@remotion/google-fonts/Nunito";
import { loadFont as loadMaShanZheng } from "@remotion/google-fonts/MaShanZheng";
import { loadFont as loadNotoSerifTC } from "@remotion/google-fonts/NotoSerifTC";
import { z } from "zod";

const { fontFamily: enBrushFont } = loadCaveat("normal", { weights: ["700"] });
const { fontFamily: enSerifFont } = loadNunito("normal", { weights: ["600", "800"], subsets: ["latin"] });
const { fontFamily: zhBrushFont } = loadMaShanZheng("normal", { weights: ["400"] });
const { fontFamily: zhSerifFont } = loadNotoSerifTC("normal", { weights: ["400", "600", "700"] });

// ── Color Tokens ─────────────────────────────────────────────────────────────
const C = {
  cream: "#FEFCE8",
  amber: "#D97706",
  dark: "#78350F",
  red: "#B91C1C",
  muted: "#FED7AA",
  white: "#FFFFFF",
};

// ── Video Schema (editable in Remotion Studio sidebar) ────────────────────────
export const VideoSchema = z.object({
  // Language selector
  locale: z.enum(["en", "zh"]),

  // Assets — filenames inside public/
  bgImage:   z.string(),
  heroImage: z.string(),
  sideImage: z.string(),

  // Scene 1: Hook
  productName: z.string(),
  tagline1:    z.string(),
  tagline2:    z.string(),

  // Scene 2: Product Hero
  featureLabel:  z.string(),
  feature1Title: z.string(),
  feature1Sub:   z.string(),
  feature2Title: z.string(),
  feature2Sub:   z.string(),
  sideItemTitle: z.string(),
  sideItemSub:   z.string(),

  // Scene 3: CTA
  ctaHeadline:  z.string(),
  brandTagline: z.string(),

  // Scene 4: Promo
  offerBadgeLabel: z.string(),
  offerLine1:      z.string(),
  offerHighlight:  z.string(),
  offerSub:        z.string(),
  originalPrice:   z.string(),
  salePrice:       z.string(),
  location:        z.string(),
  socialHandle:    z.string(),
});

export type VideoProps = z.infer<typeof VideoSchema>;

// Font props are computed from locale in the root, then passed down to each scene
type FontProps = { brushFont: string; serifFont: string };

// ── SVG hand-drawn displacement filters ──────────────────────────────────────
const HandDrawnFilters = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      <filter id="hd-border" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.045"
          numOctaves="4"
          seed="3"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="5"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <filter id="hd-text" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.03"
          numOctaves="3"
          seed="9"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="2.5"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  </svg>
);

// ── Scene 1: Hook（0–90 frames, 3 s）────────────────────────────────────────
type S1Props = Pick<VideoProps, "bgImage" | "productName" | "tagline1" | "tagline2"> & FontProps;

const Scene1: React.FC<S1Props> = ({ bgImage, productName, tagline1, tagline2, brushFont, serifFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const overlayOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const titleScale = spring({ frame: frame - 12, fps, config: { damping: 16, stiffness: 90 } });
  const ringScale  = spring({ frame: frame - 5,  fps, config: { damping: 20, stiffness: 60 } });

  const sub1Opacity = interpolate(frame, [40, 58], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const sub2Opacity = interpolate(frame, [52, 70], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: bgOpacity * 0.4 }}>
        <Img src={staticFile(bgImage)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>

      <AbsoluteFill style={{ backgroundColor: "rgba(120,53,15,0.86)", opacity: overlayOpacity }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            borderRadius: "52% 48% 55% 45% / 46% 54% 44% 56%",
            border: `7px solid ${C.amber}`,
            opacity: 0.22,
            transform: `scale(${ringScale})`,
            filter: "url(#hd-border)",
          }}
        />

        <div
          style={{
            fontFamily: brushFont,
            fontSize: 196,
            color: C.cream,
            lineHeight: 1,
            letterSpacing: "16px",
            textShadow: `8px 8px 0 ${C.amber}, -3px -3px 0 rgba(120,53,15,0.6)`,
            transform: `scale(${titleScale})`,
            filter: "url(#hd-text)",
          }}
        >
          {productName}
        </div>

        <div
          style={{
            marginTop: 52,
            opacity: sub1Opacity,
            backgroundColor: C.amber,
            color: C.cream,
            fontFamily: serifFont,
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: 3,
            padding: "14px 56px",
            borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
            filter: "url(#hd-border)",
          }}
        >
          {tagline1}
        </div>

        <div
          style={{
            marginTop: 24,
            opacity: sub2Opacity,
            color: C.muted,
            fontFamily: serifFont,
            fontSize: 28,
            letterSpacing: 2,
          }}
        >
          {tagline2}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Scene 2: Product Hero（90–235 frames, ~4.8 s）───────────────────────────
type S2Props = Pick<
  VideoProps,
  "bgImage" | "heroImage" | "sideImage" |
  "featureLabel" |
  "feature1Title" | "feature1Sub" |
  "feature2Title" | "feature2Sub" |
  "sideItemTitle" | "sideItemSub"
> & FontProps;

const Scene2: React.FC<S2Props> = ({
  bgImage, heroImage, sideImage,
  featureLabel,
  feature1Title, feature1Sub,
  feature2Title, feature2Sub,
  sideItemTitle, sideItemSub,
  brushFont, serifFont,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgOpacity  = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const labelOpacity = interpolate(frame, [10, 28], [0, 1], { extrapolateRight: "clamp" });

  const tag1s = spring({ frame: frame - 30, fps, config: { damping: 16 } });
  const tag2s = spring({ frame: frame - 56, fps, config: { damping: 16 } });
  const tag3s = spring({ frame: frame - 82, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0a00" }}>
      {/* Always-opaque blurred background */}
      <AbsoluteFill>
        <Img
          src={staticFile(bgImage)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(8px) brightness(0.5) saturate(1.4)" }}
        />
      </AbsoluteFill>

      <>
        {/* Full-bleed product photo */}
        <AbsoluteFill style={{ opacity: imgOpacity }}>
          <Img
            src={staticFile(heroImage)}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
          />
        </AbsoluteFill>

        {/* Gradient overlay */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.05) 38%, rgba(0,0,0,0.05) 62%, rgba(0,0,0,0.65) 100%)",
          }}
        />

        {/* Section label */}
        <div
          style={{
            position: "absolute",
            top: 88,
            width: "100%",
            textAlign: "center",
            fontFamily: serifFont,
            fontSize: 30,
            letterSpacing: 10,
            color: C.cream,
            fontWeight: 900,
            opacity: labelOpacity,
            textShadow: "0 2px 8px rgba(0,0,0,0.7)",
          }}
        >
          {featureLabel}
        </div>

        {/* Tag 1 — slides from left */}
        <div
          style={{
            position: "absolute",
            top: "21%",
            left: 44,
            opacity: tag1s,
            transform: `translateX(${interpolate(tag1s, [0, 1], [-160, 0])}px) rotate(-1.5deg)`,
            backgroundColor: C.white,
            border: `4px solid ${C.dark}`,
            borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
            padding: "30px 48px",
            filter: "url(#hd-border)",
            boxShadow: `8px 8px 0 rgba(120,53,15,0.22)`,
          }}
        >
          <div style={{ fontFamily: brushFont, fontSize: 66, color: C.dark, lineHeight: 1 }}>
            {feature1Title}
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, color: "#555", marginTop: 8 }}>
            {feature1Sub}
          </div>
        </div>

        {/* Tag 2 — slides from right */}
        <div
          style={{
            position: "absolute",
            top: "43%",
            right: 44,
            opacity: tag2s,
            transform: `translateX(${interpolate(tag2s, [0, 1], [160, 0])}px) rotate(1.5deg)`,
            backgroundColor: C.white,
            border: `4px solid ${C.dark}`,
            borderRadius: "15px 255px 15px 225px / 225px 15px 255px 15px",
            padding: "30px 48px",
            filter: "url(#hd-border)",
            boxShadow: `8px 8px 0 rgba(120,53,15,0.22)`,
          }}
        >
          <div style={{ fontFamily: brushFont, fontSize: 66, color: C.dark, lineHeight: 1 }}>
            {feature2Title}
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, color: "#555", marginTop: 8 }}>
            {feature2Sub}
          </div>
        </div>

        {/* Tag 3 — rises from bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 160,
            left: "50%",
            opacity: tag3s,
            transform: `translateX(-50%) translateY(${interpolate(tag3s, [0, 1], [90, 0])}px)`,
            backgroundColor: C.amber,
            borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
            padding: "24px 60px",
            filter: "url(#hd-border)",
            display: "flex",
            alignItems: "center",
            gap: 28,
            whiteSpace: "nowrap",
          }}
        >
          <Img
            src={staticFile(sideImage)}
            style={{ width: 108, height: 108, borderRadius: "50%", objectFit: "cover", border: `4px solid ${C.white}` }}
          />
          <div>
            <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 800, color: C.white, letterSpacing: 1 }}>
              {sideItemTitle}
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 32, color: C.muted, marginTop: 6 }}>
              {sideItemSub}
            </div>
          </div>
        </div>
      </>
    </AbsoluteFill>
  );
};

// ── Scene 3: CTA（235–300 frames, ~2.2 s）───────────────────────────────────
type S3Props = Pick<VideoProps, "heroImage" | "productName" | "ctaHeadline" | "brandTagline"> & FontProps;

const Scene3: React.FC<S3Props> = ({ heroImage, productName, ctaHeadline, brandTagline, brushFont, serifFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale   = spring({ frame: frame - 8,  fps, config: { damping: 12, stiffness: 110 } });
  const ctaScale   = spring({ frame: frame - 16, fps, config: { damping: 10, stiffness: 100 } });
  const brandOpacity = interpolate(frame, [28, 48], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: C.dark }}>
      {Array.from({ length: 22 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${i * 4.8}%`,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: C.cream,
            opacity: 0.06,
          }}
        />
      ))}

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
        <div style={{ transform: `scale(${imgScale})`, filter: "drop-shadow(0 20px 48px rgba(0,0,0,0.55))" }}>
          <Img
            src={staticFile(heroImage)}
            style={{ width: 320, borderRadius: "22px", border: `5px solid ${C.amber}`, filter: "url(#hd-border)" }}
          />
        </div>

        <div style={{ transform: `scale(${ctaScale})`, textAlign: "center" }}>
          <div
            style={{
              fontFamily: brushFont,
              fontSize: 92,
              color: C.cream,
              lineHeight: 1.25,
              textShadow: `4px 4px 0 rgba(0,0,0,0.3)`,
              filter: "url(#hd-text)",
            }}
          >
            {ctaHeadline}
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 18,
              backgroundColor: C.amber,
              color: C.cream,
              fontFamily: brushFont,
              fontSize: 46,
              fontWeight: 700,
              letterSpacing: 4,
              padding: "12px 60px",
              borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
              filter: "url(#hd-border)",
            }}
          >
            {productName}
          </div>
        </div>

        <div style={{ opacity: brandOpacity, fontFamily: serifFont, fontSize: 24, color: C.muted, letterSpacing: 6, marginTop: 8 }}>
          {brandTagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Scene 4: Promo（300–420 frames, 4 s）────────────────────────────────────
type S4Props = Pick<
  VideoProps,
  "bgImage" | "offerBadgeLabel" | "offerLine1" | "offerHighlight" | "offerSub" |
  "originalPrice" | "salePrice" | "location" | "socialHandle"
> & FontProps;

const Scene4: React.FC<S4Props> = ({
  bgImage, offerBadgeLabel, offerLine1, offerHighlight, offerSub,
  originalPrice, salePrice, location, socialHandle,
  brushFont, serifFont,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale    = spring({ frame: frame - 5,  fps, config: { damping: 12, stiffness: 120 } });
  const offerScale    = spring({ frame: frame - 22, fps, config: { damping: 14, stiffness: 100 } });
  const priceScale    = spring({ frame: frame - 50, fps, config: { damping: 12, stiffness: 110 } });
  const ctaOpacity    = interpolate(frame, [75, 95],   [0, 1], { extrapolateRight: "clamp" });
  const socialOpacity = interpolate(frame, [90, 110],  [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0a00" }}>
      {/* Always-opaque blurred background */}
      <AbsoluteFill>
        <Img
          src={staticFile(bgImage)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(12px) brightness(0.32) saturate(1.3)" }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36 }}>
        {/* "LIMITED OFFER" ribbon */}
        <div
          style={{
            transform: `scale(${badgeScale})`,
            backgroundColor: C.red,
            color: C.cream,
            fontFamily: serifFont,
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: 10,
            padding: "16px 80px",
            borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
            filter: "url(#hd-border)",
          }}
        >
          {offerBadgeLabel}
        </div>

        {/* Central circular offer badge */}
        <div
          style={{
            transform: `scale(${offerScale})`,
            backgroundColor: C.amber,
            width: 560,
            height: 560,
            borderRadius: "50%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            filter: "url(#hd-border)",
            border: `6px dashed rgba(254,252,232,0.55)`,
            boxShadow: `0 0 80px rgba(217,119,6,0.45)`,
            textAlign: "center",
            padding: "0 48px",
          }}
        >
          <div style={{ fontFamily: brushFont, fontSize: 52, color: C.cream, lineHeight: 1.1 }}>
            {offerLine1}
          </div>
          <div style={{ fontFamily: brushFont, fontSize: 108, color: C.cream, lineHeight: 1, textShadow: `5px 5px 0 rgba(0,0,0,0.25)` }}>
            {offerHighlight}
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 28, color: "rgba(254,252,232,0.75)", marginTop: 10, letterSpacing: 2 }}>
            {offerSub}
          </div>
        </div>

        {/* Price comparison */}
        <div style={{ transform: `scale(${priceScale})`, display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ fontFamily: serifFont, fontSize: 36, color: C.muted, textDecoration: "line-through", opacity: 0.7 }}>
            {originalPrice}
          </div>
          <div style={{ fontFamily: brushFont, fontSize: 88, color: C.cream, textShadow: `4px 4px 0 ${C.amber}`, filter: "url(#hd-text)" }}>
            {salePrice}
          </div>
        </div>

        {/* Location */}
        <div style={{ opacity: ctaOpacity, textAlign: "center" }}>
          <div style={{ fontFamily: serifFont, fontSize: 32, color: C.cream, letterSpacing: 2 }}>
            {location}
          </div>
        </div>

        {/* Social handle */}
        <div style={{ opacity: socialOpacity, fontFamily: serifFont, fontSize: 28, color: C.muted, letterSpacing: 5 }}>
          {socialHandle}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Root composition ─────────────────────────────────────────────────────────
export const StinkyTofuStory: React.FC<VideoProps> = (props) => {
  const brushFont = props.locale === "zh" ? zhBrushFont : enBrushFont;
  const serifFont = props.locale === "zh" ? zhSerifFont : enSerifFont;
  const fonts: FontProps = { brushFont, serifFont };

  return (
    <AbsoluteFill style={{ backgroundColor: C.cream, fontFamily: serifFont }}>
      <HandDrawnFilters />

      <TransitionSeries>
        {/* Scene 1 — 100 frames */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <Scene1
            bgImage={props.bgImage}
            productName={props.productName}
            tagline1={props.tagline1}
            tagline2={props.tagline2}
            {...fonts}
          />
        </TransitionSeries.Sequence>

        {/* Scene 1→2: slide up */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 2 — 155 frames */}
        <TransitionSeries.Sequence durationInFrames={155}>
          <Scene2
            bgImage={props.bgImage}
            heroImage={props.heroImage}
            sideImage={props.sideImage}
            featureLabel={props.featureLabel}
            feature1Title={props.feature1Title}
            feature1Sub={props.feature1Sub}
            feature2Title={props.feature2Title}
            feature2Sub={props.feature2Sub}
            sideItemTitle={props.sideItemTitle}
            sideItemSub={props.sideItemSub}
            {...fonts}
          />
        </TransitionSeries.Sequence>

        {/* Scene 2→3: fade */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* Scene 3 — 80 frames */}
        <TransitionSeries.Sequence durationInFrames={80}>
          <Scene3
            heroImage={props.heroImage}
            productName={props.productName}
            ctaHeadline={props.ctaHeadline}
            brandTagline={props.brandTagline}
            {...fonts}
          />
        </TransitionSeries.Sequence>

        {/* Scene 3→4: wipe left */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 4 — 145 frames */}
        <TransitionSeries.Sequence durationInFrames={145}>
          <Scene4
            bgImage={props.bgImage}
            offerBadgeLabel={props.offerBadgeLabel}
            offerLine1={props.offerLine1}
            offerHighlight={props.offerHighlight}
            offerSub={props.offerSub}
            originalPrice={props.originalPrice}
            salePrice={props.salePrice}
            location={props.location}
            socialHandle={props.socialHandle}
            {...fonts}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
