import Image from "next/image";

/** Rotating circular text around the OFM logo */
export function Seal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`aspect-square ${className || "relative"}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-bone font-display text-[15px] font-bold uppercase" style={{ letterSpacing: "0.32em" }}>
          <textPath href="#seal-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[24%] rounded-full bg-ink/60 p-2 backdrop-blur">
        <Image src="/brand/ofm-logo.png" alt="" fill sizes="6rem" className="object-contain p-2" />
      </div>
    </div>
  );
}
