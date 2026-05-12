interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  const wrapperClassName = compact
    ? "h-12 w-12 shrink-0 overflow-hidden rounded-2xl shadow-lg shadow-emerald-500/20"
    : "h-24 w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-lg shadow-emerald-500/10";
  const imageSource = compact ? "/findash-symbol.png" : "/findash-logo.png";

  return (
    <div className={[wrapperClassName, className].filter(Boolean).join(" ")}>
      <img
        src={imageSource}
        alt={compact ? "FinDash" : "Logo FinDash"}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
