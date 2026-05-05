import { Composition } from "remotion";
import { VideoSchema } from "./Video1";
import { DynamicFoodStory } from "./Video2";
import { stinkyTofuZH, stinkyTofuEN, pigBloodCakeZH, pigBloodCakeEN, douhuaZH, douhuaEN, bobaTeaZH, bobaTeaEN} from "./data";

// Video2 模板共 300 frames（10 秒）
const SHARED_V2 = {
  durationInFrames: 300,
  fps: 30,
  width: 1080,
  height: 1920,
} as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ── 臭豆腐系列：Video2.tsx 簡約模板（300 frames）────────────────── */}
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="StinkyTofuStory-ZH"
        component={DynamicFoodStory}
        defaultProps={stinkyTofuZH}
      />
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="StinkyTofuStory-EN"
        component={DynamicFoodStory}
        defaultProps={stinkyTofuEN}
      />

      {/* ── 豬血糕系列：Video2.tsx 簡約模板（300 frames）──────────────────── */}
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="PigBloodCake-ZH"
        component={DynamicFoodStory}
        defaultProps={pigBloodCakeZH}
      />
            <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="PigBloodCake-EH"
        component={DynamicFoodStory}
        defaultProps={pigBloodCakeEN}
      />

      {/* ── 豆花系列：Video2.tsx 簡約模板（300 frames）──────────────────── */}
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="Douhua-ZH"
        component={DynamicFoodStory}
        defaultProps={douhuaZH}
      />
            <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="Douhua-EN"
        component={DynamicFoodStory}
        defaultProps={douhuaEN}
      />

      {/* ── 珍珠奶茶系列：Video2.tsx 簡約模板（300 frames）──────────────────── */}
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="BobaTea-ZH"
        component={DynamicFoodStory}
        defaultProps={bobaTeaZH}
      />
      <Composition
        {...SHARED_V2}
        schema={VideoSchema}
        id="BobaTea-EN"
        component={DynamicFoodStory}
        defaultProps={bobaTeaEN}
      />
    </>
  );
};
