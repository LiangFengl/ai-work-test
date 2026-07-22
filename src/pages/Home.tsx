import { useEffect } from "react";
import { BadgeInfo, Shield, Sparkles, Swords, TimerReset } from "lucide-react";
import { ControlGuide } from "@/components/ControlGuide";
import { HudPanel } from "@/components/HudPanel";
import { ResultOverlay } from "@/components/ResultOverlay";
import { GameCanvas } from "@/game/GameCanvas";
import { useKeyboardControls } from "@/game/engine/input";
import { useGameStore } from "@/store/useGameStore";

const featureList = [
  { icon: Swords, title: "基础对战", text: "左右移动、跳跃、近战打击，适合双人同屏快速开战。" },
  { icon: Shield, title: "防御减伤", text: "举盾时降低伤害并减速，适合拉开节奏和反打。" },
  { icon: TimerReset, title: "胜负机制", text: "60 秒倒计时内拼血量，任一方停机则立即结算。" },
  { icon: Sparkles, title: "像素演出", text: "程序化绘制机甲、护盾和命中特效，便于持续迭代。" },
];

const assetPlan = [
  "角色采用程序化像素块精灵，可继续替换为 32x32 或 48x48 帧动画。",
  "背景由夜幕、工业城、霓虹和地面轨道分层绘制，形成复古机库氛围。",
  "HUD 使用像素描边卡片、扫描线和高亮光条，强化街机观感。",
];

export default function Home() {
  const match = useGameStore((state) => state.match);
  const resetMatch = useGameStore((state) => state.resetMatch);
  const controller = useKeyboardControls();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "KeyR") {
        event.preventDefault();
        resetMatch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resetMatch]);

  return (
    <main className="home-shell">
      <section className="hero-panel pixel-frame">
        <div className="hero-copy">
          <p className="eyebrow">RETRO MECH DUEL DEMO</p>
          <h1>霓虹机库 · 像素风机甲对战</h1>
          <p className="hero-text">
            在同一块键盘上操控两台机甲试探、格挡与互殴，用最直接的操作打出一场 1v1 街机式对决。
          </p>
        </div>
        <div className="hero-side">
          <div className="pixel-pill">本地双人</div>
          <div className="pixel-pill">Canvas 渲染</div>
          <div className="pixel-pill">可扩展精灵方案</div>
        </div>
      </section>

      <section className="battle-layout">
        <div className="battle-main pixel-frame">
          <HudPanel match={match} />
          <div className="battle-stage">
            <GameCanvas controller={controller} />
            <ResultOverlay match={match} onRestart={resetMatch} />
          </div>
        </div>

        <aside className="battle-sidebar">
          <section className="info-card pixel-frame">
            <div className="section-title">
              <BadgeInfo size={16} />
              玩法设计
            </div>
            <div className="feature-list">
              {featureList.map(({ icon: Icon, title, text }) => (
                <article className="feature-card" key={title}>
                  <Icon size={16} />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="info-card pixel-frame">
            <div className="section-title">
              <Sparkles size={16} />
              基础素材方案
            </div>
            <ul className="asset-list">
              {assetPlan.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </section>

      <ControlGuide />
    </main>
  );
}
