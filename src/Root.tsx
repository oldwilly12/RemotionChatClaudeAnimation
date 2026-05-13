import "./index.css";
import { Composition } from "remotion";
// import { MyComposition } from "./Composition";
import { ClaudeChatAnimation } from "./ClaudeChatAnimation";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeChatAnimation"
        component={ClaudeChatAnimation}
        durationInFrames={210}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
