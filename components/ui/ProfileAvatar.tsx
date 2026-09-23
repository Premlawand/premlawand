import Image from "next/image";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

/**
 * Professional photo slot. To use a real headshot, add e.g. /public/profile.jpg,
 * point `src` at it and remove `unoptimized`.
 */
export function ProfileAvatar({ size = 176, className, priority }: ProfileAvatarProps) {
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-cyan/60 via-cyan/10 to-green/40 opacity-70 blur-[2px]"
      />
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border-strong bg-surface">
        <Image
          src="/profile-placeholder.svg"
          alt={`Portrait of ${profile.name}`}
          width={size}
          height={size}
          priority={priority}
          unoptimized
          className="h-full w-full object-cover"
        />
      </div>
      <span className="absolute -bottom-2 -right-2 flex items-center gap-1.5 rounded-full border border-green/30 bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-green">
        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-green" aria-hidden="true" />
        Available
      </span>
    </div>
  );
}
