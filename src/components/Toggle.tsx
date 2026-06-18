import { cn } from "@/lib/utils";

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  /** label color of the on state */
  color?: string;
  className?: string;
}

export default function Toggle({
  checked,
  onChange,
  color = "#30d158",
  className,
}: ToggleProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      className={cn(
        "relative h-[31px] w-[51px] rounded-full transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
        className
      )}
      style={{ backgroundColor: checked ? color : "rgba(120,120,128,0.32)" }}
    >
      <span
        className={cn(
          "absolute top-[2px] h-[27px] w-[27px] rounded-full bg-white shadow-md transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          checked ? "left-[22px]" : "left-[2px]"
        )}
      />
    </button>
  );
}
