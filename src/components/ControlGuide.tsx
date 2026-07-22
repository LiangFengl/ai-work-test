import { MoveHorizontal, Shield, Swords, Triangle } from "lucide-react";
import { CONTROL_GUIDE } from "@/game/config";

const iconMap = {
  移动: MoveHorizontal,
  跳跃: Triangle,
  攻击: Swords,
  防御: Shield,
};

function GuideCard({ title, entries }: { title: string; entries: readonly (readonly [string, string])[] }) {
  return (
    <section className="guide-card">
      <div className="guide-title">{title}</div>
      <div className="guide-grid">
        {entries.map(([label, key]) => {
          const Icon = iconMap[label as keyof typeof iconMap];
          return (
            <div className="guide-row" key={`${title}-${label}`}>
              <span className="guide-label">
                <Icon size={14} />
                {label}
              </span>
              <kbd>{key}</kbd>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ControlGuide() {
  return (
    <div className="guide-panel">
      <GuideCard title="玩家 1 / 赤焰重虎机" entries={CONTROL_GUIDE.p1} />
      <GuideCard title="玩家 2 / 苍穹突击机" entries={CONTROL_GUIDE.p2} />
    </div>
  );
}
