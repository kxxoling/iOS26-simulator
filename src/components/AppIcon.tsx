import { motion } from "motion/react";
import type { AppDef } from "@/data/apps";
import { cn } from "@/lib/utils";
import { useSystemStore } from "@/store/system";

interface AppIconProps {
  app: AppDef;
  onOpen: (app: AppDef) => void;
  size?: number;
  showLabel?: boolean;
}

export default function AppIcon({
  app,
  onOpen,
  size = 60,
  showLabel = true,
}: AppIconProps) {
  const editing = useSystemStore((s) => s.editingHome);
  const Icon = app.icon;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(app)}
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 600, damping: 30 }}
      className="relative flex flex-col items-center gap-1.5 outline-none"
      style={{ width: size + 8 }}
    >
      <motion.div
        animate={
          editing
            ? { rotate: [0, -2.5, 2.5, -2.5, 0] }
            : { rotate: 0 }
        }
        transition={
          editing
            ? { duration: 0.4, repeat: Infinity, repeatDelay: 0.1 }
            : { duration: 0.2 }
        }
        className="relative"
        style={{ width: size, height: size }}
      >
        <div
          className={cn(
            "icon-gloss relative flex items-center justify-center overflow-hidden rounded-[22%]",
            "bg-gradient-to-b shadow-lg",
            app.gradient
          )}
          style={{ width: size, height: size }}
        >
          <Icon className="relative z-10 text-white drop-shadow" size={size * 0.46} />
        </div>

        {editing && (
          <motion.button
            type="button"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute -right-1.5 -top-1.5 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/40 bg-neutral-800 text-white"
          >
            <span className="text-[11px] leading-none">×</span>
          </motion.button>
        )}
      </motion.div>

      {showLabel && (
        <span
          className="max-w-full truncate text-[11px] font-medium text-white"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
        >
          {app.name}
        </span>
      )}
    </motion.button>
  );
}
