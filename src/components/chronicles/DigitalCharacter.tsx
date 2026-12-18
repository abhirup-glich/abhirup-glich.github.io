import { motion } from "framer-motion";
import type { ChronicleSceneType } from "./chroniclesData";
import { CONVERGENCE_SPECTRUM } from "./chroniclesData";
import { useReducedMotion } from "../../lib/useReducedMotion";

interface DigitalCharacterProps {
  sceneType: ChronicleSceneType;
  accent: string;
  accentSoft: string;
  secondary: string;
  bg: string;
  particleRgb: string;
}

/**
 * Original stylized sci-fi digital protagonist rendered purely in vector
 * geometry + volumetric lighting — zero raster photos, zero cartoons.
 * Each chapter uses a distinct silhouette pose, rim lighting, and procedural
 * holographic environment.
 */
export default function DigitalCharacter({
  sceneType,
  accent,
  accentSoft,
  secondary,
  bg,
  particleRgb,
}: DigitalCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const breathAnim = shouldReduceMotion ? {} : { y: [0, -2.5, 0] };

  const bodyFill = `url(#bodyGrad-${sceneType})`;
  const rimStroke = `url(#rimGrad-${sceneType})`;

  const renderProtagonist = () => {
    // 01 // THE ORIGIN: Sleek seated chiaroscuro silhouette before twin terminals
    if (sceneType === "origin") {
      return (
        <g transform="translate(18, 8)">
          {/* Subtle ergonomic chair silhouette */}
          <path
            d="M440 318 C422 360 422 438 438 498 L458 498 C446 440 448 368 462 328 Z"
            fill="#060D19"
            stroke={accent}
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <path
            d="M446 498 L508 498 M474 498 L474 590 M428 590 L520 590"
            stroke={accent}
            strokeOpacity="0.24"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Unified seated silhouette (no jarring seam splits) */}
          <path
            d="M498 182 C522 180 540 194 540 216 C540 232 534 248 524 256 L528 272 C546 286 558 318 564 358 L572 418 C576 436 592 448 618 456 L618 470 L558 468 C544 468 534 460 528 446 L522 466 L576 472 C594 474 602 486 604 506 L612 590 L632 596 L632 608 L578 608 L566 516 L486 510 C464 508 454 490 454 462 L456 324 C456 294 468 274 488 266 L490 250 C480 238 478 218 480 202 C482 190 490 184 498 182 Z"
            fill={bodyFill}
            stroke={rimStroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Chiaroscuro screen-side rim highlight */}
          <path
            d="M524 188 C538 196 540 216 536 234 M528 272 C546 286 558 318 564 358 L572 418"
            fill="none"
            stroke={accentSoft}
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Subtle visor reflection */}
          <path
            d="M522 210 L540 212 L538 216 L520 214 Z"
            fill={accent}
            filter={`url(#glow-${sceneType})`}
          />
        </g>
      );
    }

    // 08 // THE CONVERGENCE: Iconic back-facing silhouette walking onto Matrix bridge
    if (sceneType === "convergence") {
      return (
        <g transform="translate(0, 12)">
          <ellipse cx="520" cy="634" rx="88" ry="11" fill={accent} fillOpacity="0.16" />
          {/* Tailored legs & stride */}
          <path d="M498 468 L488 614 L512 614 L518 468 Z" fill={bodyFill} stroke={rimStroke} strokeWidth="1.2" />
          <path d="M482 614 L514 614 L516 628 L480 628 Z" fill="#040806" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
          <path d="M524 468 L536 604 L558 604 L544 468 Z" fill="#050A08" stroke={rimStroke} strokeOpacity="0.65" strokeWidth="1.1" />
          <path d="M534 604 L560 604 L562 618 L532 618 Z" fill="#040806" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
          {/* Unified draped overcoat */}
          <path
            d="M454 300 C454 274 480 258 520 258 C560 258 586 274 586 300 L594 388 C596 424 604 462 610 492 L532 480 L520 462 L508 480 L430 492 C436 462 444 424 446 388 Z"
            fill={bodyFill}
            stroke={rimStroke}
            strokeWidth="1.7"
          />
          <path d="M494 260 L500 242 C512 246 528 246 540 242 L546 260 Z" fill="#07130E" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="520" y1="262" x2="520" y2="462" stroke={accent} strokeWidth="1.5" strokeOpacity="0.52" filter={`url(#glow-${sceneType})`} />
          <path d="M490 218 C488 188 500 172 520 172 C540 172 552 188 550 218 C548 236 538 248 520 248 C502 248 492 236 490 218 Z" fill={bodyFill} stroke={rimStroke} strokeWidth="1.6" />
        </g>
      );
    }

    // 07 // THE NETWORK: Commanding side-profile overlook (hands poised in coat)
    if (sceneType === "network") {
      return (
        <g transform="translate(0, 6)">
          <ellipse cx="512" cy="634" rx="80" ry="10" fill={accent} fillOpacity="0.16" />
          {/* Unified side-profile long coat & poised stance */}
          <path
            d="M498 176 C522 174 544 188 544 212 C544 228 538 244 528 252 L532 268 C554 276 566 296 566 326 L568 416 C570 462 574 504 568 536 L544 536 L548 622 L566 626 L566 636 L516 636 L514 536 L502 536 L500 622 L512 626 L512 636 L470 636 L472 534 L456 528 C458 468 462 390 466 320 C468 288 478 272 496 266 L496 248 C486 236 482 216 484 198 C486 184 492 178 498 176 Z"
            fill={bodyFill}
            stroke={rimStroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Subtle golden skyline rim light facing right */}
          <path
            d="M532 184 C544 194 546 214 540 232 M534 272 C554 282 564 300 564 330 L566 418 C568 458 570 496 566 530"
            fill="none"
            stroke={accentSoft}
            strokeOpacity="0.62"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Subtle coat lapel */}
          <path d="M518 268 L536 332 L528 362" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Golden visor glint */}
          <path d="M528 206 L544 208 L542 212 L526 210 Z" fill={accent} filter={`url(#glow-${sceneType})`} />
        </g>
      );
    }

    // 04 // THE SHADOW: Dramatic cloaked hooded figure with misty lower coat hem
    if (sceneType === "shadow") {
      return (
        <g transform="translate(0, 6)">
          <ellipse cx="520" cy="634" rx="108" ry="13" fill={accent} fillOpacity="0.2" />
          {/* Full-length sweeping hooded cloak tapering smoothly to the shadows */}
          <path
            d="M520 158 C550 162 566 196 562 238 L556 254 C584 268 598 296 604 334 L622 508 C626 544 630 584 634 614 L578 606 L552 620 L520 604 L488 620 L462 606 L406 614 C410 584 414 544 418 508 L436 334 C442 296 456 268 484 254 L478 238 C474 196 490 162 520 158 Z"
            fill={bodyFill}
            stroke={rimStroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          {/* Cloak inner lapel fold */}
          <path d="M484 254 L520 340 L556 254" fill="none" stroke={accent} strokeOpacity="0.32" strokeWidth="1.2" />
          <line x1="520" y1="340" x2="520" y2="596" stroke={accent} strokeOpacity="0.18" strokeWidth="1" />
          {/* Deep shadowed cowl opening */}
          <ellipse cx="520" cy="212" rx="22" ry="27" fill="#040102" />
          {/* Thin crimson eye-visor slit */}
          <path d="M502 206 Q520 202 538 206 L536 211 Q520 207 504 211 Z" fill={accent} filter={`url(#glow-${sceneType})`} />
        </g>
      );
    }

    // 02, 03, 05, 06: Unified, commanding sci-fi overcoat silhouette (no disjointed arm bars)
    const coatPath =
      sceneType === "machine"
        ? "M464 294 C466 270 488 256 520 256 C552 256 574 270 578 290 C602 294 628 292 652 288 C660 288 662 300 652 304 L586 322 L594 388 C600 434 608 476 612 512 L536 500 L520 478 L504 500 L428 512 C432 476 440 434 446 388 Z"
        : sceneType === "interface"
        ? "M464 294 C466 270 488 256 520 256 C552 256 574 270 578 288 C604 282 628 268 652 256 C660 252 666 262 658 270 L588 320 L594 388 C600 434 608 476 612 512 L536 500 L520 478 L504 500 L428 512 C432 476 440 434 446 388 Z"
        : "M460 298 C462 272 486 256 520 256 C554 256 578 272 580 298 L594 390 C600 436 608 478 612 516 L536 502 L520 478 L504 502 L428 516 C432 478 440 436 446 390 Z";

    return (
      <g transform="translate(0, 6)">
        <ellipse cx="520" cy="634" rx="92" ry="12" fill={accent} fillOpacity="0.16" />

        {/* Grounded tapered boots & legs */}
        <path d="M492 486 L484 620 L508 620 L516 486 Z" fill={bodyFill} stroke={rimStroke} strokeWidth="1.2" />
        <path d="M524 486 L532 620 L556 620 L548 486 Z" fill={bodyFill} stroke={rimStroke} strokeWidth="1.2" />
        <path d="M476 618 L510 618 L512 634 L474 634 Z" fill="#05080C" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
        <path d="M530 618 L564 618 L566 634 L528 634 Z" fill="#05080C" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />

        {/* Unified tailored trench coat silhouette */}
        <path d={coatPath} fill={bodyFill} stroke={rimStroke} strokeWidth="1.65" strokeLinejoin="round" />

        {/* Subtle lapel V-cut & center vertical seam */}
        <path d="M498 262 L520 336 L542 262" fill="none" stroke={`url(#innerRim-${sceneType})`} strokeWidth="1.2" />
        <line x1="520" y1="336" x2="520" y2="474" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />

        {/* High sleek collar */}
        <path d="M492 260 L498 240 L520 248 L542 240 L548 260 Z" fill="#0B1118" stroke={accent} strokeOpacity="0.65" strokeWidth="1.15" />

        {/* Subtle interaction energy point for active-gesture chapters */}
        {sceneType === "machine" && (
          <circle cx="658" cy="296" r="6" fill={accentSoft} filter={`url(#glow-${sceneType})`} />
        )}
        {sceneType === "interface" && (
          <circle cx="662" cy="262" r="5.5" fill={accentSoft} filter={`url(#glow-${sceneType})`} />
        )}

        {/* Sculpted head & subtle glowing brow visor */}
        <path d="M508 238 L532 238 L534 260 L506 260 Z" fill="#080D14" />
        <path
          d="M490 212 C488 184 502 168 520 168 C538 168 552 184 550 212 C548 234 536 248 520 248 C504 248 492 234 490 212 Z"
          fill={bodyFill}
          stroke={rimStroke}
          strokeWidth="1.65"
        />
        <path
          d="M496 205 Q520 199 544 205 L542 210 Q520 204 498 210 Z"
          fill={accent}
          fillOpacity="0.92"
          filter={`url(#glow-${sceneType})`}
        />
      </g>
    );
  };

  return (
    <div
      className="relative w-full h-full flex items-end justify-center lg:justify-end lg:pr-[5vw] pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 900 720"
        className="w-full h-full max-w-[1060px] max-h-[96vh] overflow-visible"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id={`bodyGrad-${sceneType}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#141C24" />
            <stop offset="50%" stopColor="#070B10" />
            <stop offset="100%" stopColor={bg} />
          </linearGradient>

          <linearGradient id={`rimGrad-${sceneType}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentSoft} stopOpacity="0.9" />
            <stop offset="45%" stopColor={accent} stopOpacity="0.58" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id={`innerRim-${sceneType}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accentSoft} stopOpacity="0.55" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.08" />
          </linearGradient>

          <radialGradient id={`halo-${sceneType}`} cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
            <stop offset="45%" stopColor={secondary} stopOpacity="0.12" />
            <stop offset="100%" stopColor={bg} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`floorFade-${sceneType}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={bg} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="convergenceArc" x1="0%" y1="0%" x2="100%" y2="0%">
            {CONVERGENCE_SPECTRUM.map((c, i) => (
              <stop
                key={c}
                offset={`${(i / (CONVERGENCE_SPECTRUM.length - 1)) * 100}%`}
                stopColor={c}
              />
            ))}
          </linearGradient>

          <filter id={`glow-${sceneType}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Volumetric Backlight Halo */}
        <circle cx="520" cy="340" r="295" fill={`url(#halo-${sceneType})`} />

        {/* Chapter-Specific Procedural Environments */}
        {sceneType === "origin" && (
          <g opacity="0.9">
            <motion.g animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              <polygon points="220,210 470,180 470,395 220,415" fill="rgba(8,22,48,0.58)" stroke={accent} strokeWidth="1.3" strokeOpacity="0.6" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line key={i} x1="244" y1={242 + i * 19} x2={326 + ((i * 37) % 112)} y2={233 + i * 19} stroke={i % 3 === 0 ? accentSoft : accent} strokeWidth={i % 4 === 0 ? "2.2" : "1.4"} strokeOpacity={i % 3 === 0 ? "0.68" : "0.34"} />
              ))}
            </motion.g>
            <motion.g animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }} transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}>
              <polygon points="620,188 840,218 840,415 620,395" fill="rgba(8,22,48,0.48)" stroke={accentSoft} strokeWidth="1.2" strokeOpacity="0.48" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <line key={i} x1="642" y1={226 + i * 22} x2={715 + ((i * 29) % 94)} y2={236 + i * 22} stroke={accent} strokeWidth="1.4" strokeOpacity="0.38" />
              ))}
            </motion.g>
            <polygon points="180,478 860,478 890,506 150,506" fill="rgba(6,14,30,0.86)" stroke={accent} strokeOpacity="0.36" strokeWidth="1.2" />
          </g>
        )}

        {sceneType === "architect" && (
          <g opacity="0.82">
            {[
              { x: 180, y: 120, w: 120, h: 480 },
              { x: 325, y: 190, w: 95, h: 410 },
              { x: 640, y: 95, w: 145, h: 505 },
              { x: 800, y: 210, w: 80, h: 390 },
            ].map((b, i) => (
              <motion.g key={i} animate={shouldReduceMotion ? {} : { y: [0, i % 2 === 0 ? -7 : 7, 0] }} transition={{ duration: 9 + i, repeat: Infinity, ease: "easeInOut" }}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="rgba(0, 60, 96, 0.14)" stroke={accent} strokeWidth="1.1" strokeOpacity="0.45" />
                {Array.from({ length: 8 }).map((_, r) => (
                  <line key={r} x1={b.x} y1={b.y + 36 + r * 48} x2={b.x + b.w} y2={b.y + 36 + r * 48} stroke={accent} strokeOpacity="0.18" strokeWidth="0.9" />
                ))}
                <line x1={b.x + 12} y1={b.y + 16} x2={b.x + b.w * 0.55} y2={b.y + 16} stroke={accentSoft} strokeOpacity="0.65" strokeWidth="2" />
              </motion.g>
            ))}
          </g>
        )}

        {sceneType === "machine" && (
          <g>
            <motion.g style={{ transformOrigin: "675px 292px" }} animate={shouldReduceMotion ? {} : { rotate: 360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }}>
              <circle cx="675" cy="292" r="142" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="16 10" strokeOpacity="0.55" />
              <circle cx="675" cy="292" r="100" fill="rgba(64,34,138,0.16)" stroke={accentSoft} strokeWidth="1.2" strokeOpacity="0.45" />
            </motion.g>
            <motion.g style={{ transformOrigin: "675px 292px" }} animate={shouldReduceMotion ? {} : { rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
              <polygon points="675,222 735,257 735,327 675,362 615,327 615,257" fill="rgba(157,140,255,0.1)" stroke={accent} strokeWidth="1.8" filter={`url(#glow-${sceneType})`} />
              <circle cx="675" cy="292" r="18" fill={accent} fillOpacity="0.45" />
            </motion.g>
            {[[260, 210], [340, 320], [785, 165], [815, 420]].map(([nx, ny], i) => (
              <g key={i}>
                <line x1={nx} y1={ny} x2="675" y2="292" stroke={accent} strokeOpacity="0.22" strokeDasharray="4 6" />
                <rect x={nx - 14} y={ny - 14} width="28" height="28" rx="4" fill="rgba(20,14,48,0.7)" stroke={accentSoft} strokeOpacity="0.55" />
              </g>
            ))}
          </g>
        )}

        {sceneType === "shadow" && (
          <g>
            {[75, 130, 185, 240].map((r, i) => (
              <circle key={r} cx="675" cy="310" r={r} fill="none" stroke={accent} strokeWidth="1.1" strokeOpacity={0.42 - i * 0.08} strokeDasharray={i % 2 === 0 ? "6 8" : undefined} />
            ))}
            <motion.line x1="675" y1="310" x2="675" y2="70" stroke={accent} strokeWidth="2.5" strokeOpacity="0.7" style={{ transformOrigin: "675px 310px" }} animate={shouldReduceMotion ? {} : { rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
            {[[575, 225], [755, 200], [790, 345], [620, 415], [700, 305], [555, 340]].map(([nx, ny], i) => (
              <g key={i}>
                <line x1={nx} y1={ny} x2="700" y2="305" stroke={accent} strokeOpacity="0.32" strokeWidth="1" />
                <circle cx={nx} cy={ny} r={i === 1 || i === 4 ? "6" : "4"} fill={i === 1 ? accentSoft : accent} filter={`url(#glow-${sceneType})`} />
              </g>
            ))}
            <polygon points="560,468 830,448 860,498 590,518" fill="rgba(30,6,9,0.82)" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
          </g>
        )}

        {sceneType === "interface" && (
          <g>
            <line x1="200" y1="150" x2="860" y2="150" stroke={accent} strokeOpacity="0.16" strokeDasharray="4 6" />
            <line x1="200" y1="450" x2="860" y2="450" stroke={accent} strokeOpacity="0.16" strokeDasharray="4 6" />
            {[
              { x: 245, y: 175, w: 170, h: 120 },
              { x: 650, y: 145, w: 195, h: 135 },
              { x: 675, y: 315, w: 155, h: 110 },
            ].map((card, i) => (
              <motion.g key={i} animate={shouldReduceMotion ? {} : { y: [0, i % 2 === 0 ? -7 : 7, 0] }} transition={{ duration: 7 + i * 1.2, repeat: Infinity, ease: "easeInOut" }}>
                <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="12" fill="rgba(36,20,5,0.45)" stroke={accent} strokeWidth="1.3" strokeOpacity="0.6" />
                <circle cx={card.x + 36} cy={card.y + 42} r="14" fill="none" stroke={accentSoft} strokeOpacity="0.55" />
                <line x1={card.x + 62} y1={card.y + 36} x2={card.x + card.w - 22} y2={card.y + 36} stroke={accentSoft} strokeOpacity="0.5" strokeWidth="2" />
                <line x1={card.x + 62} y1={card.y + 52} x2={card.x + card.w - 48} y2={card.y + 52} stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
              </motion.g>
            ))}
            <path d="M 245 360 C 420 220, 560 440, 835 280" fill="none" stroke={accentSoft} strokeWidth="1.4" strokeOpacity="0.42" />
          </g>
        )}

        {sceneType === "intelligence" && (
          <g>
            {[[290, 210], [410, 150], [520, 115], [650, 140], [770, 200], [260, 340], [385, 290], [645, 265], [790, 325], [330, 440], [710, 405]].map(([x1, y1], i, arr) => {
              const targetA = arr[(i + 2) % arr.length];
              const targetB = arr[(i + 3) % arr.length];
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={targetA[0]} y2={targetA[1]} stroke={accent} strokeOpacity="0.28" strokeWidth="1" />
                  <line x1={x1} y1={y1} x2={targetB[0]} y2={targetB[1]} stroke={accentSoft} strokeOpacity="0.18" strokeWidth="0.9" />
                  <motion.circle cx={x1} cy={y1} r={i % 3 === 0 ? "5.5" : "3.5"} fill={i % 2 === 0 ? accentSoft : accent} filter={`url(#glow-${sceneType})`} animate={shouldReduceMotion ? {} : { opacity: [0.45, 1, 0.45] }} transition={{ duration: 2.6 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut" }} />
                </g>
              );
            })}
          </g>
        )}

        {sceneType === "network" && (
          <g>
            {[[220, 420, 42, 180], [272, 370, 50, 230], [335, 440, 36, 160], [605, 340, 56, 260], [672, 295, 62, 305], [748, 365, 48, 235], [808, 405, 58, 195]].map(([bx, by, bw, bh], i) => (
              <rect key={i} x={bx} y={by} width={bw} height={bh} fill="rgba(22,16,5,0.72)" stroke={accent} strokeOpacity="0.24" />
            ))}
            {["M 260 410 Q 480 170 702 295", "M 310 380 Q 540 210 772 365", "M 633 340 Q 740 220 838 405", "M 240 420 Q 410 270 633 340"].map((d, i) => (
              <path key={i} d={d} fill="none" stroke={i % 2 === 0 ? accent : accentSoft} strokeWidth="1.4" strokeOpacity="0.48" strokeDasharray="6 6" />
            ))}
            {[[260, 410], [310, 380], [633, 340], [702, 295], [772, 365], [838, 405]].map(([nx, ny], i) => (
              <circle key={i} cx={nx} cy={ny} r="4.5" fill={accentSoft} filter={`url(#glow-${sceneType})`} />
            ))}
            <line x1="150" y1="538" x2="880" y2="538" stroke={accent} strokeWidth="2" strokeOpacity="0.55" />
          </g>
        )}

        {sceneType === "convergence" && (
          <g>
            {[[220, 260, 68, 350], [305, 190, 74, 420], [398, 285, 58, 325], [600, 175, 82, 435], [700, 240, 70, 370], [786, 300, 62, 310]].map(([bx, by, bw, bh], i) => (
              <rect key={i} x={bx} y={by} width={bw} height={bh} fill="rgba(5, 16, 12, 0.72)" stroke={accent} strokeOpacity={i === 1 || i === 3 ? "0.48" : "0.28"} strokeWidth="1.2" />
            ))}
            <motion.circle cx="520" cy="315" r="210" fill="none" stroke="url(#convergenceArc)" strokeWidth="2.2" strokeOpacity="0.55" strokeDasharray="24 12" style={{ transformOrigin: "520px 315px" }} animate={shouldReduceMotion ? {} : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
            <circle cx="520" cy="315" r="142" fill="none" stroke={accent} strokeWidth="1.4" strokeOpacity="0.48" />
            <polygon points="350,720 485,540 555,540 690,720" fill="rgba(0, 40, 24, 0.45)" stroke={accent} strokeOpacity="0.5" strokeWidth="1.3" />
            <line x1="520" y1="540" x2="520" y2="720" stroke={accent} strokeOpacity="0.28" strokeDasharray="8 10" />
          </g>
        )}

        {/* Floor Glow */}
        <ellipse cx="520" cy="636" rx="160" ry="22" fill={`url(#floorFade-${sceneType})`} />
        <line x1="120" y1="638" x2="900" y2="638" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />

        {/* Protagonist */}
        <motion.g
          animate={breathAnim}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          filter={`drop-shadow(0 0 22px rgba(${particleRgb}, 0.22))`}
        >
          {renderProtagonist()}
        </motion.g>
      </svg>
    </div>
  );
}
