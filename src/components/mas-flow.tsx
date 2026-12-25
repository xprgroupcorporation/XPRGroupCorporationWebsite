import { useLang } from "./providers";

/**
 * A short map of how MAS starts a game, drawn in code (not a picture).
 * Server and client run side by side, then meet at runtime.
 */
const GOLD = "#d4af5a";
const VIOLET = "#a85cff";

type Box = { x: number; y: number; w: number; title: string; note?: string; tone?: "gold" | "violet" };

const BOXES: Box[] = [
  { x: 350, y: 34, w: 220, title: "Server starts" },
  { x: 350, y: 112, w: 300, title: "MAS Loader", note: "Brings in the game's assets" },
  { x: 175, y: 214, w: 270, title: "ServerHandler", note: "Starts the server side", tone: "violet" },
  { x: 525, y: 214, w: 270, title: "ClientHandler", note: "Starts once the player is in", tone: "violet" },
  { x: 175, y: 296, w: 270, title: "Services start", note: "Shared systems, ready to use" },
  { x: 525, y: 296, w: 270, title: "Services start", note: "Shared systems, ready to use" },
  { x: 175, y: 378, w: 270, title: "Modules start", note: "Only the ones tagged for this place", tone: "violet" },
  { x: 525, y: 378, w: 270, title: "Modules start", note: "Only the ones tagged for this place", tone: "violet" },
  { x: 350, y: 466, w: 340, title: "Runtime", note: "Modules call services. Respawn reloads tagged modules." },
];

/** Straight lines between boxes (top to bottom). */
const LINES = [
  "M350 54V92",
  "M350 132V160H175V194",
  "M350 160H525V194",
  "M175 236V276",
  "M525 236V276",
  "M175 318V358",
  "M525 318V358",
  "M175 400V428H350V446",
  "M525 400V428H350",
];

export function MasFlow() {
  const { tr } = useLang();
  return (
    <svg viewBox="0 -12 700 532" role="img" aria-label={tr("How MAS starts a game: the server loads assets, then server and client each start handlers, services and modules, and meet at runtime.")} className="h-full w-full" fill="none">
      <text x="350" y="2" textAnchor="middle" fill={GOLD} fontSize="11" letterSpacing="4" className="font-body uppercase">
        {tr("How MAS starts a game")}
      </text>
      {LINES.map((d) => (
        <g key={d}>
          <path d={d} stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.5" />
          <path d={d} className="line-march" stroke={VIOLET} strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
        </g>
      ))}
      {BOXES.map((b, i) => {
        const h = b.note ? 44 : 40;
        const edge = b.tone === "violet" ? VIOLET : GOLD;
        return (
          <g key={i}>
            <rect x={b.x - b.w / 2} y={b.y - h / 2} width={b.w} height={h} fill="#0b0814" stroke={edge} strokeOpacity="0.85" />
            <path d={`M${b.x - b.w / 2} ${b.y - h / 2}h10v2h-8v8h-2z`} fill={edge} />
            <text x={b.x} y={b.note ? b.y - 3 : b.y + 5} textAnchor="middle" fill="#f4f0fa" fontSize="16" className="font-display">
              {tr(b.title)}
            </text>
            {b.note ? (
              <text x={b.x} y={b.y + 14} textAnchor="middle" fill="#a79fbd" fontSize="11.5" className="font-body">
                {tr(b.note)}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
