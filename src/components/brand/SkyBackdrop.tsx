import { cn } from "@/lib/utils";

type CloudSpec = {
  className: string;
  scale: number;
};

const CLOUDS: CloudSpec[] = [
  { className: "-left-24 top-10 animate-drift-slow", scale: 1.2 },
  { className: "right-[-6rem] top-24 animate-drift", scale: 1 },
  { className: "left-[18%] bottom-[-3rem] animate-drift", scale: 1.5 },
  { className: "right-[12%] bottom-[-4rem] animate-drift-slow", scale: 1.3 },
];

const SPARKLES = [
  "left-[12%] top-[22%] size-4",
  "left-[38%] top-[12%] size-3",
  "right-[30%] top-[18%] size-5",
  "right-[14%] top-[40%] size-3",
  "left-[24%] top-[52%] size-3",
];

function Cloud({ scale }: { scale: number }) {
  return (
    <svg
      viewBox="0 0 240 110"
      width={240 * scale}
      height={110 * scale}
      aria-hidden="true"
    >
      <path
        d="M40 100 C10 100 4 70 28 62 C22 36 54 22 74 38 C84 12 132 6 146 34 C164 20 198 30 196 56 C226 58 232 100 200 100 Z"
        fill="white"
        opacity="0.85"
      />
    </svg>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("absolute animate-twinkle text-white", className)}
      aria-hidden="true"
    >
      <path
        d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SkyBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {CLOUDS.map((cloud) => (
        <div
          key={cloud.className}
          className={cn("absolute blur-[2px]", cloud.className)}
        >
          <Cloud scale={cloud.scale} />
        </div>
      ))}
      {SPARKLES.map((sparkle, index) => (
        <Sparkle
          key={sparkle}
          className={cn(
            sparkle,
            index % 2 === 0 ? "[animation-delay:1.2s]" : "",
          )}
        />
      ))}
    </div>
  );
}
