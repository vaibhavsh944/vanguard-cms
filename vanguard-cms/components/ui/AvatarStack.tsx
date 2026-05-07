import React from "react";

interface AvatarStackProps {
  avatars: { name: string; image?: string }[];
  max?: number;
  size?: number;
}

export default function AvatarStack({ avatars, max = 5, size = 36 }: AvatarStackProps) {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;
  const colors = ["#8b5cf6", "#06b6d4", "#10b981", "#f43f5e", "#f59e0b"];

  return (
    <div className="flex items-center">
      {visible.map((avatar, i) => (
        <div
          key={i}
          className="rounded-full border-2 border-base flex items-center justify-center text-xs font-bold text-white overflow-hidden"
          style={{
            width: size,
            height: size,
            marginLeft: i > 0 ? -size / 3 : 0,
            zIndex: visible.length - i,
            background: avatar.image ? `url(${avatar.image}) center/cover` : colors[i % colors.length],
          }}
          title={avatar.name}
        >
          {!avatar.image && avatar.name.charAt(0).toUpperCase()}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className="rounded-full border-2 border-base bg-elevated flex items-center justify-center text-xs font-mono text-text-secondary"
          style={{ width: size, height: size, marginLeft: -size / 3, zIndex: 0 }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}
