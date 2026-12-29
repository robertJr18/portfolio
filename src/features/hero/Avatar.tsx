import { useRef, useState } from "react";
import armShirt from "@/assets/character/arm.webp";
import armSweater from "@/assets/character/arm-navidad.webp";
import bodyShirt from "@/assets/character/body.webp";
import bodySweater from "@/assets/character/body-navidad.webp";
import head from "@/assets/character/head.webp";
import { christmasSweater, customAvatar, partyHat } from "@/content/avatar";
import { useLanguage } from "@/contexts/LanguageContext";
import { useGaze } from "@/hooks/use-gaze";
import "./avatar.css";

const LINE = "#2A1710";
const SKIN = "#D09568";
const SHADE = "#AD7553";
const LIGHT = "#E0AB7E";

const body = christmasSweater ? bodySweater : bodyShirt;
const arm = christmasSweater ? armSweater : armShirt;

/** Interior de cada ojo de la ilustración, para poder mover la mirada. */
const EYES = [
  { shape: "M388 621C396 612 404 608.5 412 608.500C421 608.5 427 613 430 621C424 628 416 630 408 630C400 630 393 627 388 621Z", lid: "M384 622.500C392 611 401 606.5 411 606.500C421 606.5 428 612 431 621", x: 411.5, y: 619 },
  { shape: "M480 616.500C485 607 493 603.5 502 603.500C512 603.5 519 607 525 615.500C518 622 510 625.5 500 625.500C491 625.5 485 622 480 616.500Z", lid: "M478.5 617C484 605.5 492 601.5 502 601.500C513 601.5 521 606 528 615.5", x: 502, y: 613.5 },
];

/** Todas las capas comparten las coordenadas de la ilustración original. */
const Layer = ({ src }: { src: string }) => <image href={src} x="50" y="424" width="760" height="760" />;

/** Brazo apoyado con la manga del suéter navideño, en lugar de la piel. */
const SweaterSleeve = () => (
  <>
    <path d="M664 1080C662 1092 656 1097 646 1097C590 1094 530 1099 478 1106L474 1177H742C782 1178 798 1158 796 1128C796 1108 795.5 1090 795 1070Z" fill="#BE262D" stroke="none" />
    <path d="M478 1174H742C778 1174 794 1156 794 1128L793 1066C786 1070 780 1078 776 1088C778 1116 772 1146 734 1152C650 1160 560 1156 477 1150Z" fill="#8F1B22" stroke="none" />
    <g stroke="none">
      <path d="M612 1097H656V1175H612Z" fill="#005C42" />
      <path d="M604 1101V1174M664 1101V1174" stroke="#FAF4E8" strokeWidth="7" strokeDasharray="7 8" strokeLinecap="butt" />
      <path d="M634 1102V1174" stroke="#FAF4E8" strokeWidth="8" strokeDasharray="8 22" strokeLinecap="butt" />
      <path d="M634 1117V1174" stroke="#F5BE32" strokeWidth="8" strokeDasharray="8 22" strokeLinecap="butt" />
    </g>
    <path d="M534 1101C548 1099 562 1098 576 1097.500V1177H534Z" fill="#005C42" strokeWidth="4" />
    <path d="M545 1104V1174M555 1103V1174M565 1102V1174" stroke="#003D2C" strokeWidth="3" />
    <path d="M478 1106C530 1099 590 1094 646 1097C656 1097 662 1094 664 1086M474 1177H742C782 1178 798 1158 796 1128C796 1108 795.5 1090 795 1070" fill="none" />
    <path d="M662 1084C682 1092 704 1094 726 1089M668 1096C676 1106 686 1113 698 1117" fill="none" strokeWidth="4" />
  </>
);

/** Sombrero de fin de año, puesto sobre la gorra. Se mueve con la cabeza. */
const PartyHat = () => (
  <g transform="rotate(5 470 470)" stroke={LINE} strokeWidth="5">
    <path d="M382 332Q470 348 558 332L550 466Q470 484 390 466Z" fill="#00513A" />
    <path d="M526 339L558 332L550 466L522 472Z" fill={LINE} opacity="0.2" stroke="none" />
    <ellipse cx="470" cy="332" rx="88" ry="11" fill="#0B6B4E" />
    <path d="M356 462Q470 500 584 462Q592 478 572 484Q470 512 368 484Q348 478 356 462Z" fill="#F5BE32" />
    <g className="av-hat-text" stroke="none" textAnchor="middle">
      <text x="470" y="381" fontSize="29" textLength="146" lengthAdjust="spacingAndGlyphs" fill="#fff">WELCOME</text>
      <text x="470" y="452" fontSize="72" textLength="142" lengthAdjust="spacingAndGlyphs" fill="#F5BE32">2027</text>
    </g>
  </g>
);

const Head = () => (
  <g className="av-head">
    <Layer src={head} />
    {partyHat && <PartyHat />}
    {EYES.map((eye) => (
      <g key={eye.x}>
        <path d={eye.shape} fill="#FCF9F4" />
        <g clipPath={`url(#av-eye-${Math.round(eye.x)})`}>
          <path d={eye.lid} fill="none" stroke="#CFC4BA" strokeWidth="9" />
          <g className="av-pupils">
            <circle cx={eye.x} cy={eye.y} r="11.5" fill="#1C100B" />
            <circle cx={eye.x} cy={eye.y + 1} r="8.5" fill="#3B2317" />
            <circle cx={eye.x} cy={eye.y} r="5.5" fill="#120A07" />
            <circle cx={eye.x - 4} cy={eye.y - 4} r="2.8" fill="#fff" />
          </g>
        </g>
        <path d={eye.lid} fill="none" stroke="#1C100B" strokeWidth="4.2" />
        <g className="av-blink">
          <path d={eye.shape} fill={SKIN} stroke={SKIN} strokeWidth="12" />
          <path d={`M${eye.x - 24} ${eye.y + 4}q24 12 45-3`} fill="none" stroke="#1C100B" strokeWidth="4.2" />
        </g>
      </g>
    ))}
  </g>
);

/** Antebrazo y mano que descansan sobre el borde (y=1178). */
const RestingArm = () => (
  <g stroke={LINE} strokeWidth="5">
    {christmasSweater ? <SweaterSleeve /> : (
      <>
        <path d="M664 1088C662 1094 656 1097 646 1097C590 1094 530 1099 478 1106L474 1177H742C782 1178 798 1158 796 1128C795 1104 790 1082 783 1062C745 1082 705 1090 664 1088Z" fill={SKIN} />
        <path d="M478 1174H742C778 1174 794 1156 793 1128C792 1106 788 1086 781 1067L764 1074C772 1112 772 1144 734 1152C650 1160 560 1156 477 1150Z" fill={SHADE} stroke="none" />
        <path d="M667 1091C700 1092 740 1084 780 1066L783 1078C745 1095 706 1103 672 1102Z" fill={SHADE} stroke="none" />
        <path d="M664 1091C668 1104 676 1114 688 1120" fill="none" strokeWidth="4" />
      </>
    )}
    {/* Pulgar */}
    <path d="M392 1104C368 1112 350 1130 338 1152C330 1168 340 1178 354 1172C372 1164 386 1152 400 1144Z" fill={SKIN} />
    {/* Mano cerrada, apoyada en el borde sin tapar las letras */}
    <path d="M480 1104C452 1090 414 1086 392 1100C376 1112 368 1132 368 1156V1163C368 1180 394 1180 395 1165C396 1181 421 1181 422 1165C423 1181 448 1181 449 1165C450 1180 474 1180 475 1165L488 1174V1106Z" fill={SKIN} stroke="none" />
    <path d="M480 1104C452 1090 414 1086 392 1100C376 1112 368 1132 368 1156V1163C368 1180 394 1180 395 1165C396 1181 421 1181 422 1165C423 1181 448 1181 449 1165C450 1180 474 1180 475 1165" fill="none" />
    <path d="M395 1165V1140M422 1165V1137M449 1165V1140" fill="none" strokeWidth="4" />
    <path d="M375 1130q7-7 14-2M402 1125q8-7 15-1M430 1126q7-6 14 0" fill="none" stroke={SHADE} strokeWidth="4" />
    <path d="M462 1101C440 1094 416 1094 400 1104" fill="none" stroke={LIGHT} strokeWidth="5" />
    {/* Reloj */}
    <path d="M491 1099L527 1095V1178H491Z" fill="#2B2D2F" />
    <circle cx="509" cy="1139" r="30" fill="#3A3D40" />
    <circle cx="509" cy="1139" r="20" fill="#17191B" strokeWidth="3" />
    <path d="M509 1126V1139L519 1145" fill="none" stroke="#A9B0B3" strokeWidth="3.5" />
    <path d="M540 1137v6" />
  </g>
);

/**
 * Robert apoyado en un borde, hecho con capas recortadas de su ilustración
 * (design/originals/avatar-2d-referencia.png): cabeza, cuerpo y brazo que saluda.
 * El brazo apoyado y los iris se dibujan aquí. Con `follow` mira hacia el cursor.
 */
const LayeredAvatar = ({ follow }: { follow: boolean }) => {
  const { t } = useLanguage();
  const ref = useRef<HTMLButtonElement>(null);
  const [greeting, setGreeting] = useState(0);
  useGaze(ref, follow);

  return (
    <button ref={ref} type="button" className="avatar" data-hat={partyHat} aria-label={t.hero.wave} onClick={() => setGreeting((n) => n + 1)}>
      <svg key={greeting} viewBox="50 428 760 750" aria-hidden strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <clipPath id="av-ledge"><path d="M0 400H860V1178H0Z" /></clipPath>
          {EYES.map((eye) => (
            <clipPath key={eye.x} id={`av-eye-${Math.round(eye.x)}`}><path d={eye.shape} /></clipPath>
          ))}
        </defs>
        <g clipPath="url(#av-ledge)"><Layer src={body} /></g>
        <Head />
        <g className="av-wave"><Layer src={arm} /></g>
        <RestingArm />
      </svg>
    </button>
  );
};

/** Usa el personaje de `src/assets/avatar/` si existe; si no, el montado aquí por capas. */
export const Avatar = ({ follow = true }: { follow?: boolean }) => {
  if (!customAvatar) return <LayeredAvatar follow={follow} />;
  return customAvatar.isVideo ? (
    <video src={customAvatar.url} className="avatar" autoPlay loop muted playsInline aria-hidden />
  ) : (
    <img src={customAvatar.url} alt="" className="avatar" />
  );
};
