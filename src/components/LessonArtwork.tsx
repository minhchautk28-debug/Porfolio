import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface LessonArtworkProps {
  assignmentId: number;
  src: string | null;
  alt: string;
  className?: string;
}

/**
 * Custom editorial flat-geometric SVG for Bài 6 (An toàn và liêm chính học thuật),
 * designed in the exact #173B57 / #EAF3F8 / #3A6B8C / #BDD6E6 / #FFFFFF palette
 * to visually match the generated illustrations for Bài 1–5.
 */
function Lesson6Artwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minh họa khiên bảo vệ, sách học thuật và cân bằng đạo đức trong sử dụng AI"
      className={className}
    >
      {/* Background canvas */}
      <rect width="800" height="600" fill="#EAF3F8" />

      {/* Subtle architectural concentric grid */}
      <circle cx="400" cy="300" r="228" stroke="#BDD6E6" strokeWidth="1.5" />
      <circle cx="400" cy="300" r="168" stroke="#BDD6E6" strokeWidth="1.5" strokeDasharray="6 6" />
      <line x1="120" y1="452" x2="680" y2="452" stroke="#BDD6E6" strokeWidth="2" />

      {/* Soft geometric floating planes */}
      <rect x="148" y="168" width="136" height="172" rx="6" fill="#FFFFFF" stroke="#173B57" strokeWidth="2.5" />
      <rect x="168" y="194" width="96" height="10" rx="2" fill="#173B57" />
      <rect x="168" y="216" width="76" height="7" rx="2" fill="#BDD6E6" />
      <rect x="168" y="232" width="92" height="7" rx="2" fill="#BDD6E6" />
      <rect x="168" y="248" width="64" height="7" rx="2" fill="#BDD6E6" />
      <rect x="168" y="276" width="96" height="44" rx="4" fill="#EAF3F8" stroke="#3A6B8C" strokeWidth="1.5" />
      <path d="M190 298L204 310L234 286" stroke="#173B57" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right balance / ethics card */}
      <rect x="524" y="196" width="128" height="148" rx="6" fill="#3A6B8C" />
      <rect x="514" y="186" width="128" height="148" rx="6" fill="#FFFFFF" stroke="#173B57" strokeWidth="2.5" />
      {/* Stylized balance scale */}
      <line x1="578" y1="214" x2="578" y2="298" stroke="#173B57" strokeWidth="3" strokeLinecap="round" />
      <line x1="540" y1="234" x2="616" y2="234" stroke="#173B57" strokeWidth="3" strokeLinecap="round" />
      <circle cx="578" cy="218" r="5" fill="#173B57" />
      <path d="M540 234L528 264H552L540 234Z" fill="#BDD6E6" stroke="#173B57" strokeWidth="2" strokeLinejoin="round" />
      <path d="M616 234L604 264H628L616 234Z" fill="#BDD6E6" stroke="#173B57" strokeWidth="2" strokeLinejoin="round" />
      <rect x="554" y="296" width="48" height="8" rx="2" fill="#173B57" />

      {/* Connecting geometric lines */}
      <path d="M284 252H318" stroke="#3A6B8C" strokeWidth="2.5" />
      <circle cx="298" cy="252" r="4" fill="#173B57" />
      <path d="M482 252H514" stroke="#3A6B8C" strokeWidth="2.5" />
      <circle cx="498" cy="252" r="4" fill="#173B57" />

      {/* Open academic book base */}
      <path
        d="M238 416L400 448V358L266 330C252 327 238 338 238 352V416Z"
        fill="#FFFFFF"
        stroke="#173B57"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M562 416L400 448V358L534 330C548 327 562 338 562 352V416Z"
        fill="#BDD6E6"
        stroke="#173B57"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M226 426L400 462L574 426" stroke="#173B57" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Page lines inside left page */}
      <line x1="264" y1="364" x2="368" y2="386" stroke="#BDD6E6" strokeWidth="3" strokeLinecap="round" />
      <line x1="264" y1="384" x2="352" y2="402" stroke="#BDD6E6" strokeWidth="3" strokeLinecap="round" />
      <line x1="264" y1="402" x2="334" y2="416" stroke="#BDD6E6" strokeWidth="3" strokeLinecap="round" />

      {/* Central protective shield */}
      <path
        d="M400 108L484 142V226C484 292 446 338 400 364C354 338 316 292 316 226V142L400 108Z"
        fill="#173B57"
      />
      <path
        d="M400 128L466 155V225C466 280 434 318 400 340C366 318 334 280 334 225V155L400 128Z"
        fill="#3A6B8C"
      />
      <path
        d="M400 128L466 155V225C466 280 434 318 400 340V128Z"
        fill="#173B57"
        fillOpacity="0.45"
      />
      {/* Shield keyhole / academic verification mark */}
      <circle cx="400" cy="222" r="34" fill="#EAF3F8" />
      <path
        d="M385 222L396 233L418 209"
        stroke="#173B57"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Minimalist subtle nodes top corners */}
      <line x1="400" y1="74" x2="400" y2="108" stroke="#3A6B8C" strokeWidth="2.5" />
      <circle cx="400" cy="70" r="6" fill="#173B57" />
      <path d="M216 146V122H318L348 134" stroke="#BDD6E6" strokeWidth="2" />
      <circle cx="216" cy="146" r="5" fill="#3A6B8C" />
      <path d="M584 166V122H482L452 134" stroke="#BDD6E6" strokeWidth="2" />
      <circle cx="584" cy="166" r="5" fill="#3A6B8C" />
    </svg>
  );
}

export function LessonArtwork({ assignmentId, src, alt, className = '' }: LessonArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (!src && assignmentId === 6) {
    return <Lesson6Artwork className={`w-full h-full object-cover ${className}`} />;
  }

  if (!src || imgError) {
    return (
      <div
        className={`w-full h-full bg-[#EAF3F8] flex flex-col items-center justify-center p-6 text-center text-[#173B57] ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-10 h-10 stroke-[1.5] mb-2 text-[#173B57]/70" />
        <span className="font-display font-bold text-sm">Bài {assignmentId}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
