import { GOOGLE_COLORS } from "@/constants";
import type { AppId } from "@/types";

type AppGlyphProps = {
  app: AppId;
};

function PageGlyph({
  fill,
  children,
}: {
  fill: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <path d="M14 8 H28 L36 16 V40 H14 Z" fill="white" />
      <path d="M28 8 V16 H36 Z" fill={fill} opacity="0.35" />
      {children}
    </>
  );
}

export function AppGlyph({ app }: AppGlyphProps) {
  switch (app) {
    case "gmail":
      return (
        <>
          <path d="M9 15 V36 H15 V22 Z" fill={GOOGLE_COLORS.blue} />
          <path d="M41 15 V36 H35 V22 Z" fill={GOOGLE_COLORS.green} />
          <path
            d="M9 15 L25 27 L41 15 L41 21 L25 33 L9 21 Z"
            fill={GOOGLE_COLORS.red}
          />
          <path
            d="M35 19.5 L41 15 V21 L35 25.5 Z"
            fill={GOOGLE_COLORS.yellow}
          />
        </>
      );
    case "docs":
      return (
        <PageGlyph fill={GOOGLE_COLORS.blue}>
          <path
            d="M19 22 H31 M19 27 H31 M19 32 H27"
            stroke={GOOGLE_COLORS.blue}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </PageGlyph>
      );
    case "sheets":
      return (
        <PageGlyph fill={GOOGLE_COLORS.green}>
          <rect
            x="18"
            y="20"
            width="14"
            height="14"
            rx="1"
            fill={GOOGLE_COLORS.green}
          />
          <path
            d="M18 24.7 H32 M18 29.3 H32 M24 20 V34"
            stroke="white"
            strokeWidth="1.6"
          />
        </PageGlyph>
      );
    case "slides":
      return (
        <PageGlyph fill="#F29900">
          <rect
            x="18.5"
            y="22"
            width="13"
            height="10"
            rx="1.5"
            fill="none"
            stroke="#F29900"
            strokeWidth="2.4"
          />
        </PageGlyph>
      );
    case "drive":
      return (
        <g strokeWidth="7.5" strokeLinecap="round" fill="none">
          <path d="M21 13 L11 30.5" stroke={GOOGLE_COLORS.green} />
          <path d="M29 13 L40 32" stroke={GOOGLE_COLORS.yellow} />
          <path d="M15 37 H35" stroke={GOOGLE_COLORS.blue} />
          <path d="M21 13 H29" stroke={GOOGLE_COLORS.yellow} />
        </g>
      );
    case "calendar":
      return (
        <>
          <rect
            x="11"
            y="11"
            width="28"
            height="28"
            rx="4"
            fill="white"
            stroke={GOOGLE_COLORS.blue}
            strokeWidth="3"
          />
          <rect
            x="11"
            y="11"
            width="28"
            height="7"
            rx="3"
            fill={GOOGLE_COLORS.blue}
          />
          <text
            x="25"
            y="34"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill={GOOGLE_COLORS.blue}
            fontFamily="system-ui, sans-serif"
          >
            31
          </text>
        </>
      );
  }
}
