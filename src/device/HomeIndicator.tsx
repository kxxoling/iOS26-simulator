import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface HomeIndicatorProps {
  tint?: "light" | "dark";
  onHold?: () => void;
}

export default function HomeIndicator({
  tint = "light",
  onHold,
}: HomeIndicatorProps) {
  return (
    <motion.div
      className="absolute bottom-0 left-0 z-40 flex h-8 w-full items-center justify-center"
      onContextMenu={(e) => {
        e.preventDefault();
        onHold?.();
      }}
    >
      <motion.div
        whileTap={{ scaleX: 0.7 }}
        className={cn(
          "h-[5px] w-[134px] rounded-full",
          tint === "light" ? "bg-white" : "bg-black"
        )}
        style={{ opacity: tint === "light" ? 0.9 : 0.35 }}
      />
    </motion.div>
  );
}
