import { useState } from "react";

type Op = "+" | "-" | "×" | "÷" | null;

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState<number | null>(null);
  const [op, setOp] = useState<Op>(null);
  const [fresh, setFresh] = useState(true);

  const inputDigit = (d: string) => {
    if (fresh) {
      setDisplay(d === "." ? "0." : d);
      setFresh(false);
    } else {
      if (d === "." && display.includes(".")) return;
      setDisplay(display.length < 9 ? display + d : display);
    }
  };

  const compute = (a: number, b: number, o: Op): number => {
    switch (o) {
      case "+": return a + b;
      case "-": return a - b;
      case "×": return a * b;
      case "÷": return b === 0 ? 0 : a / b;
      default: return b;
    }
  };

  const formatNum = (n: number): string => {
    if (!isFinite(n)) return "错误";
    const s = Math.abs(n) >= 1e9 ? n.toExponential(3) : String(Math.round(n * 1e9) / 1e9);
    return s.length > 9 ? Number(n).toPrecision(7) : s;
  };

  const chooseOp = (next: Op) => {
    const cur = parseFloat(display);
    if (prev !== null && op && !fresh) {
      const r = compute(prev, cur, op);
      setPrev(r);
      setDisplay(formatNum(r));
    } else {
      setPrev(cur);
    }
    setOp(next);
    setFresh(true);
  };

  const equals = () => {
    if (op === null || prev === null) return;
    const cur = parseFloat(display);
    const r = compute(prev, cur, op);
    setDisplay(formatNum(r));
    setPrev(null);
    setOp(null);
    setFresh(true);
  };

  const clear = () => { setDisplay("0"); setPrev(null); setOp(null); setFresh(true); };
  const negate = () => setDisplay(formatNum(parseFloat(display) * -1));
  const percent = () => setDisplay(formatNum(parseFloat(display) / 100));

  const Btn = ({
    label, onClick, variant = "dark", wide = false, active = false,
  }: {
    label: React.ReactNode; onClick: () => void;
    variant?: "dark" | "light" | "orange"; wide?: boolean; active?: boolean;
  }) => (
    <button
      onClick={onClick}
      className={`flex items-center justify-center rounded-full text-3xl font-medium transition-colors active:opacity-70 ${
        wide ? "col-span-2 justify-start pl-8" : ""
      } ${
        variant === "orange"
          ? active ? "bg-white text-ios-orange" : "bg-ios-orange text-white"
          : variant === "light"
          ? "bg-neutral-300 text-black"
          : active ? "bg-white text-black" : "bg-neutral-700 text-white"
      }`}
      style={{ aspectRatio: wide ? undefined : "1 / 1" }}
    >
      {label}
    </button>
  );

  return (
    <div className="flex h-full w-full flex-col justify-end bg-black px-3 pb-28 pt-20">
      {/* Display */}
      <div className="flex min-h-[90px] items-end justify-end px-4 pb-3">
        <span className="font-thin leading-none tracking-tight text-white" style={{ fontSize: display.length > 7 ? 56 : 76 }}>
          {display}
        </span>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-3">
        <Btn label={parseFloat(display) !== 0 || !fresh ? "C" : "AC"} variant="light" onClick={clear} />
        <Btn label="±" variant="light" onClick={negate} />
        <Btn label="%" variant="light" onClick={percent} />
        <Btn label="÷" variant="orange" active={op === "÷"} onClick={() => chooseOp("÷")} />

        {["7", "8", "9"].map((d) => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="×" variant="orange" active={op === "×"} onClick={() => chooseOp("×")} />

        {["4", "5", "6"].map((d) => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="-" variant="orange" active={op === "-"} onClick={() => chooseOp("-")} />

        {["1", "2", "3"].map((d) => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="+" variant="orange" active={op === "+"} onClick={() => chooseOp("+")} />

        <Btn label="0" wide onClick={() => inputDigit("0")} />
        <Btn label="." onClick={() => inputDigit(".")} />
        <Btn label="=" variant="orange" onClick={equals} />
      </div>
    </div>
  );
}
