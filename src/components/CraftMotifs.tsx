import React, { useId } from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Custom Heritage Jharokha Arch, Lotus & Two Sakhis Emblem
 * matching the user's attached gold crest artwork.
 */
export const SakhiEmblem: React.FC<EmblemProps> = ({ className = 'w-10 h-10' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `sakhi-crest-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 200 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="25" y1="8" x2="175" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DE8C" />
          <stop offset="50%" stopColor="#D4A938" />
          <stop offset="100%" stopColor="#A67D1E" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        {/* Apex Finial & Lotus Crown */}
        <path d="M100 5 L100 12" strokeWidth="2" />
        <path
          d="M100 12 C94 18, 94 25, 100 28 C106 25, 106 18, 100 12 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.6"
          strokeWidth="1.6"
        />
        <path
          d="M100 28 C92 25, 88 20, 90 15 C95 17, 98 22, 100 28 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.4"
          strokeWidth="1.4"
        />
        <path
          d="M100 28 C108 25, 112 20, 110 15 C105 17, 102 22, 100 28 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.4"
          strokeWidth="1.4"
        />
        <path d="M82 28 C88 27, 93 29, 95 31" strokeWidth="1.4" />
        <path d="M118 28 C112 27, 107 29, 105 31" strokeWidth="1.4" />

        {/* Outer Architectural Jharokha Frame */}
        <path
          d="M100 10 C89 22, 77 27, 61 30 C48 33, 40 44, 40 59 L40 168 L160 168 L160 59 C160 44, 152 33, 139 30 C123 27, 111 22, 100 10 Z"
          strokeWidth="2.5"
        />

        {/* Upper Ornate Frieze Band */}
        <path
          d="M50 56 C50 43, 57 36, 70 33 C82 30, 92 26, 100 20 C108 26, 118 30, 130 33 C143 36, 150 43, 150 56"
          strokeWidth="1.7"
        />

        {/* Inner Cusped Mughal / Rajasthani Arch */}
        <path
          d="M48 79 C48 69, 54 62, 62 61 C63 53, 70 47, 79 47 C84 39, 92 34, 100 31 C108 34, 116 39, 121 47 C130 47, 137 53, 138 61 C146 62, 152 69, 152 79"
          strokeWidth="2.3"
        />
        <path
          d="M56 68 Q65 56 79 53 Q90 42 100 39 Q110 42 121 53 Q135 56 144 68"
          strokeWidth="1.4"
          strokeDasharray="2.4 3.2"
        />

        {/* Left & Right Fluted Heritage Pillars */}
        <rect x="36" y="79" width="13" height="5" rx="1" fill={`url(#${gradId})`} fillOpacity="0.45" strokeWidth="1.6" />
        <rect x="37" y="84" width="11" height="75" fill={`url(#${gradId})`} fillOpacity="0.22" strokeWidth="1.8" />
        <line x1="41" y1="86" x2="41" y2="157" strokeWidth="1.1" />
        <line x1="44.5" y1="86" x2="44.5" y2="157" strokeWidth="1.1" />
        <rect x="35" y="159" width="15" height="9" rx="1" fill={`url(#${gradId})`} fillOpacity="0.5" strokeWidth="1.7" />

        <rect x="151" y="79" width="13" height="5" rx="1" fill={`url(#${gradId})`} fillOpacity="0.45" strokeWidth="1.6" />
        <rect x="152" y="84" width="11" height="75" fill={`url(#${gradId})`} fillOpacity="0.22" strokeWidth="1.8" />
        <line x1="155.5" y1="86" x2="155.5" y2="157" strokeWidth="1.1" />
        <line x1="159" y1="86" x2="159" y2="157" strokeWidth="1.1" />
        <rect x="150" y="159" width="15" height="9" rx="1" fill={`url(#${gradId})`} fillOpacity="0.5" strokeWidth="1.7" />

        {/* Base Plinth */}
        <line x1="29" y1="168" x2="171" y2="168" strokeWidth="2.5" />
        <line x1="33" y1="173" x2="167" y2="173" strokeWidth="1.3" />

        {/* Outer Left Floral Lotus & Paisley Scrollwork */}
        <path
          d="M35 96 C22 94, 15 104, 12 114 C21 114, 28 111, 35 105 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M35 123 C21 126, 15 138, 17 150 C24 156, 32 153, 35 144 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.6"
        />
        <path d="M36 70 C27 65, 23 72, 28 79 C31 82, 35 81, 36 77" strokeWidth="1.5" />

        {/* Outer Right Floral Lotus & Paisley Scrollwork */}
        <path
          d="M165 96 C178 94, 185 104, 188 114 C179 114, 172 111, 165 105 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M165 123 C179 126, 185 138, 183 150 C176 156, 168 153, 165 144 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.6"
        />
        <path d="M164 70 C173 65, 177 72, 172 79 C169 82, 165 81, 164 77" strokeWidth="1.5" />

        {/* Interior Blooming Lotus Vine Above the Two Sakhis */}
        <path d="M138 112 C142 94, 134 74, 114 66" strokeWidth="1.5" />
        <path
          d="M114 66 C108 62, 104 56, 108 51 C113 55, 115 61, 114 66 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.55"
          strokeWidth="1.4"
        />
        <path
          d="M108 51 C103 52, 98 57, 102 63 C106 66, 111 66, 114 66"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.3"
        />
        <path
          d="M114 66 C120 62, 123 56, 119 52 C115 55, 113 61, 114 66"
          fill={`url(#${gradId})`}
          fillOpacity="0.35"
          strokeWidth="1.3"
        />
        <path
          d="M99 92 C95 87, 95 81, 99 78 C103 81, 103 87, 99 92 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.55"
          strokeWidth="1.2"
        />

        {/* Left Sakhi (Woman with veiled odhani facing right) */}
        <circle cx="80" cy="83" r="6.4" strokeWidth="1.7" fill={`url(#${gradId})`} fillOpacity="0.45" />
        <path d="M84 77 C76 75, 69 81, 67 92 L61 117" strokeWidth="1.8" />
        <path d="M74 91 L85 91 L86 108 L71 108 Z" strokeWidth="1.6" fill={`url(#${gradId})`} fillOpacity="0.48" />
        <path d="M84 91 L70 112 L62 132" strokeWidth="1.8" />
        <path d="M73 95 L57 122 L53 125" strokeWidth="1.7" />
        <path d="M85 95 L99 103" strokeWidth="1.7" />
        <path
          d="M71 108 L58 162 C71 165, 89 165, 100 161 L86 108 Z"
          strokeWidth="1.9"
          fill={`url(#${gradId})`}
          fillOpacity="0.62"
        />
        <line x1="75" y1="112" x2="69" y2="161" strokeWidth="1.0" />
        <line x1="79" y1="112" x2="79" y2="162" strokeWidth="1.0" />
        <line x1="83" y1="112" x2="90" y2="160" strokeWidth="1.0" />
        <path d="M60 156 Q80 160 98 155" strokeWidth="1.4" />

        {/* Right Saheli (Woman with floral hair bun facing left) */}
        <circle cx="118" cy="83" r="6.4" strokeWidth="1.7" fill={`url(#${gradId})`} fillOpacity="0.45" />
        <circle cx="125" cy="84" r="3.2" strokeWidth="1.4" fill={`url(#${gradId})`} fillOpacity="0.65" />
        <path d="M113 91 L124 91 L126 108 L111 108 Z" strokeWidth="1.6" fill={`url(#${gradId})`} fillOpacity="0.48" />
        <path d="M123 91 L109 112 L103 130" strokeWidth="1.8" />
        <path d="M124 95 L140 122 L145 125" strokeWidth="1.7" />
        <path d="M112 95 L99 103" strokeWidth="1.7" />
        <path
          d="M111 108 L99 161 C111 165, 128 165, 140 162 L126 108 Z"
          strokeWidth="1.9"
          fill={`url(#${gradId})`}
          fillOpacity="0.62"
        />
        <line x1="115" y1="112" x2="108" y2="161" strokeWidth="1.0" />
        <line x1="119" y1="112" x2="119" y2="162" strokeWidth="1.0" />
        <line x1="123" y1="112" x2="130" y2="160" strokeWidth="1.0" />
        <path d="M101 155 Q119 160 138 156" strokeWidth="1.4" />
      </g>
    </svg>
  );
};

/**
 * Calligraphic Roman Serif Wordmark for SAKHI SAHELI
 * strictly matching the attached gold typography:
 * - Curled bottom-left spiral on initial 'S'
 * - Sweeping extended leg on 'K' flowing beneath 'H'
 * - Sweeping curved tail on 'L' flowing cleanly beneath 'I'
 */
export const SakhiWordmark: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `sakhi-word-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 470 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SAKHI SAHELI"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="10" x2="470" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DE8C" />
          <stop offset="50%" stopColor="#D6AD3A" />
          <stop offset="100%" stopColor="#B0841F" />
        </linearGradient>
      </defs>

      <g fill={`url(#${gradId})`}>
        {/* 1. Initial S with ornate open spiral curl on lower-left */}
        <path d="M36.0 13.8 C33.0 11.4, 28.8 10.2, 24.4 10.2 C17.8 10.2, 13.6 14.2, 13.6 19.6 C13.6 25.4, 18.8 28.2, 26.2 31.2 C33.8 34.4, 39.2 38.0, 39.2 45.4 C39.2 53.6, 32.4 58.6, 22.8 58.6 C14.0 58.6, 8.2 53.4, 8.2 46.2 C8.2 40.4, 12.6 36.8, 17.6 36.8 C21.2 36.8, 23.6 39.0, 23.6 41.8 C23.6 44.0, 22.0 45.6, 19.8 45.6 C18.2 45.6, 17.0 44.6, 17.0 43.2 C17.0 42.1, 17.8 41.4, 18.8 41.4 C19.5 41.4, 20.0 41.8, 20.1 42.4 C20.7 42.1, 21.0 41.5, 21.0 40.8 C21.0 39.4, 19.4 38.6, 17.4 38.6 C13.8 38.6, 11.0 41.6, 11.0 46.0 C11.0 51.8, 16.0 55.4, 22.6 55.4 C29.2 55.4, 33.8 51.4, 33.8 46.0 C33.8 40.4, 28.8 37.6, 21.4 34.6 C14.0 31.4, 8.8 28.0, 8.8 20.6 C8.8 12.8, 15.6 7.4, 24.8 7.4 C30.4 7.4, 34.8 8.9, 37.6 10.8 L36.0 13.8 Z" />

        {/* 2. A */}
        <path d="M62.4 8.6 L65.0 8.6 L83.0 51.6 C84.0 53.8, 85.4 54.6, 87.2 54.9 L87.2 56.2 L72.4 56.2 L72.4 54.9 C75.2 54.6, 76.2 53.6, 75.3 51.2 L70.8 39.6 L54.6 39.6 L50.1 51.2 C49.1 53.6, 50.2 54.6, 53.2 54.9 L53.2 56.2 L42.2 56.2 L42.2 54.9 C44.2 54.6, 45.4 53.6, 46.5 51.2 L62.4 8.6 Z M62.4 17.2 L55.8 36.2 L69.6 36.2 L62.4 17.2 Z" />

        {/* 3. K with sweeping lower leg gliding cleanly beneath H */}
        <path d="M90.5 9.2 L104.0 9.2 L104.0 10.6 C101.0 10.9, 100.0 12.0, 100.0 15.0 L100.0 32.0 L117.4 14.4 C119.1 12.6, 118.8 10.9, 115.8 10.6 L115.8 9.2 L128.4 9.2 L128.4 10.6 C125.2 11.0, 123.2 12.2, 120.4 15.0 L106.4 29.4 C114.2 39.8, 122.4 50.8, 132.4 58.0 C141.6 64.6, 151.6 66.2, 161.2 61.8 L161.8 63.4 C151.4 69.2, 139.2 67.4, 128.2 59.6 C118.6 52.8, 110.2 41.6, 102.6 31.8 L100.0 34.4 L100.0 50.6 C100.0 53.6, 101.0 54.6, 104.0 54.9 L104.0 56.2 L90.5 56.2 L90.5 54.9 C93.5 54.6, 94.5 53.6, 94.5 50.6 L94.5 15.0 C94.5 12.0, 93.5 10.9, 90.5 10.6 Z" />

        {/* 4. H (positioned cleanly above K's lower flourish) */}
        <path d="M134.8 9.2 L148.2 9.2 L148.2 10.6 C145.2 10.9, 144.2 12.0, 144.2 15.0 L144.2 30.2 L165.4 30.2 L165.4 15.0 C165.4 12.0, 164.4 10.9, 161.4 10.6 L161.4 9.2 L174.8 9.2 L174.8 10.6 C171.8 10.9, 170.8 12.0, 170.8 15.0 L170.8 50.6 C170.8 53.6, 171.8 54.6, 174.8 54.9 L174.8 56.2 L161.4 56.2 L161.4 54.9 C164.4 54.6, 165.4 53.6, 165.4 50.6 L165.4 33.6 L144.2 33.6 L144.2 50.6 C144.2 53.6, 145.2 54.6, 148.2 54.9 L148.2 56.2 L134.8 56.2 L134.8 54.9 C137.8 54.6, 138.8 53.6, 138.8 50.6 L138.8 15.0 C138.8 12.0, 137.8 10.9, 134.8 10.6 Z" />

        {/* 5. I */}
        <path d="M180.5 9.2 L194.0 9.2 L194.0 10.6 C191.0 10.9, 190.0 12.0, 190.0 15.0 L190.0 50.6 C190.0 53.6, 191.0 54.6, 194.0 54.9 L194.0 56.2 L180.5 56.2 L180.5 54.9 C183.5 54.6, 184.5 53.6, 184.5 50.6 L184.5 15.0 C184.5 12.0, 183.5 10.9, 180.5 10.6 Z" />

        {/* 6. S (SAHELI — crisp Roman capital S) */}
        <path d="M244.2 13.0 C241.6 11.2, 238.0 10.4, 234.2 10.4 C227.8 10.4, 223.6 14.0, 223.6 19.0 C223.6 24.4, 228.4 27.0, 235.4 29.8 C242.8 32.8, 248.2 36.0, 248.2 43.4 C248.2 51.8, 241.0 57.2, 230.8 57.2 C224.8 57.2, 219.8 55.4, 217.0 53.0 L218.2 48.0 L219.6 48.0 C221.2 51.8, 225.8 54.0, 231.2 54.0 C238.2 54.0, 242.8 50.2, 242.8 45.0 C242.8 39.4, 237.6 36.8, 230.4 33.8 C223.2 30.8, 218.4 27.4, 218.4 20.4 C218.4 12.8, 225.0 7.6, 234.6 7.6 C239.2 7.6, 243.0 8.7, 245.4 10.4 L244.2 13.0 Z" />

        {/* 7. A */}
        <path d="M272.2 8.6 L274.8 8.6 L292.8 51.6 C293.8 53.8, 295.2 54.6, 297.0 54.9 L297.0 56.2 L282.2 56.2 L282.2 54.9 C285.0 54.6, 286.0 53.6, 285.1 51.2 L280.6 39.6 L264.4 39.6 L259.9 51.2 C258.9 53.6, 260.0 54.6, 263.0 54.9 L263.0 56.2 L252.0 56.2 L252.0 54.9 C254.0 54.6, 255.2 53.6, 256.3 51.2 L272.2 8.6 Z M272.2 17.2 L265.6 36.2 L279.4 36.2 L272.2 17.2 Z" />

        {/* 8. H */}
        <path d="M299.5 9.2 L312.9 9.2 L312.9 10.6 C309.9 10.9, 308.9 12.0, 308.9 15.0 L308.9 30.2 L330.1 30.2 L330.1 15.0 C330.1 12.0, 329.1 10.9, 326.1 10.6 L326.1 9.2 L339.5 9.2 L339.5 10.6 C336.5 10.9, 335.5 12.0, 335.5 15.0 L335.5 50.6 C335.5 53.6, 336.5 54.6, 339.5 54.9 L339.5 56.2 L326.1 56.2 L326.1 54.9 C329.1 54.6, 330.1 53.6, 330.1 50.6 L330.1 33.6 L308.9 33.6 L308.9 50.6 C308.9 53.6, 309.9 54.6, 312.9 54.9 L312.9 56.2 L299.5 56.2 L299.5 54.9 C302.5 54.6, 303.5 53.6, 303.5 50.6 L303.5 15.0 C303.5 12.0, 302.5 10.9, 299.5 10.6 Z" />

        {/* 9. E */}
        <path d="M345.2 9.2 L375.2 9.2 L376.0 17.6 L374.6 17.6 C373.6 13.4, 371.8 12.4, 367.4 12.4 L354.7 12.4 L354.7 30.2 L365.6 30.2 C369.2 30.2, 370.2 29.2, 370.8 26.2 L372.2 26.2 L372.2 37.2 L370.8 37.2 C370.2 34.2, 369.2 33.2, 365.6 33.2 L354.7 33.2 L354.7 53.0 L368.2 53.0 C372.6 53.0, 374.6 51.6, 376.0 46.8 L377.4 46.8 L376.2 56.2 L345.2 56.2 L345.2 54.9 C348.2 54.6, 349.2 53.6, 349.2 50.6 L349.2 15.0 C349.2 12.0, 348.2 10.9, 345.2 10.6 Z" />

        {/* 10. L with sweeping tail dipping cleanly underneath I */}
        <path d="M383.2 9.2 L396.8 9.2 L396.8 10.6 C393.8 10.9, 392.8 12.0, 392.8 15.0 L392.8 49.4 C392.8 52.6, 394.0 53.2, 398.2 53.2 L404.8 53.2 C414.2 53.2, 422.8 63.6, 437.4 63.6 C444.2 63.6, 449.8 61.6, 454.8 58.2 L455.6 59.8 C450.0 64.8, 443.4 67.4, 435.8 67.4 C419.6 67.4, 412.2 56.2, 401.2 56.2 L383.2 56.2 L383.2 54.9 C386.2 54.6, 387.2 53.6, 387.2 50.6 L387.2 15.0 C387.2 12.0, 386.2 10.9, 383.2 10.6 Z" />

        {/* 11. I (sitting cleanly above L's sweeping flourish) */}
        <path d="M428.0 9.2 L441.5 9.2 L441.5 10.6 C438.5 10.9, 437.5 12.0, 437.5 15.0 L437.5 50.6 C437.5 53.6, 438.5 54.6, 441.5 54.9 L441.5 56.2 L428.0 56.2 L428.0 54.9 C431.0 54.6, 432.0 53.6, 432.0 50.6 L432.0 15.0 C432.0 12.0, 431.0 10.9, 428.0 10.6 Z" />
      </g>
    </svg>
  );
};

export const HairlineDiamondDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-[#E8E2D9] dark:bg-[#2E2924]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[#C59B27]" />
    <span className="h-px w-12 bg-[#E8E2D9] dark:bg-[#2E2924]" />
  </div>
);
