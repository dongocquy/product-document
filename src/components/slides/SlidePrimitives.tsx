import React from 'react';

interface LancsLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Vector recreation of the LANCS NETWORKS geometric triangle mark and wordmark.
 */
export function LancsLogo({ variant = 'light', compact = false }: LancsLogoProps) {
  const uid = React.useId();
  const textColor = variant === 'dark' ? '#E2E8F0' : '#1E293B';
  const width = compact ? 52 : 66;
  const height = compact ? 42 : 52;

  return (
    <div className="inline-flex flex-col items-center select-none shrink-0">
      <svg
        width={width}
        height={height}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="LANCS NETWORKS"
      >
        <defs>
          <linearGradient id={`${uid}-left`} x1="12" y1="62" x2="44" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1BC5E8" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id={`${uid}-right`} x1="44" y1="6" x2="78" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id={`${uid}-inner`} x1="34" y1="30" x2="64" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        {/* Outer Left Leg */}
        <path d="M44 4L9 62H22.5L44 25.5V4Z" fill={`url(#${uid}-left)`} />
        {/* Outer Right Leg */}
        <path d="M44 4L79 62H65.5L44 25.5V4Z" fill={`url(#${uid}-right)`} />
        {/* Inner Chevron Right */}
        <path d="M44 33L60.5 62H49.5L44 51.5L38.5 62H34L44 33Z" fill={`url(#${uid}-inner)`} />
        {/* Signature Bottom-Left Dot */}
        <circle cx="33.5" cy="57.5" r="4.3" fill="#22C3E8" />
      </svg>
      <span
        style={{
          color: textColor,
          fontSize: compact ? '7.5px' : '8.5px',
          letterSpacing: '0.06em',
          lineHeight: 1.1,
          marginTop: '2px',
          fontWeight: 700,
        }}
      >
        LANCS NETWORKS
      </span>
    </div>
  );
}

/**
 * Geometric monogram and wordmark for Công ty TNHH Công nghệ DSoft.
 */
export function DsoftLogo({ variant = 'light', compact = false }: LancsLogoProps) {
  const uid = React.useId();
  const textColor = variant === 'dark' ? '#E2E8F0' : '#1E293B';
  const width = compact ? 52 : 66;
  const height = compact ? 42 : 52;

  return (
    <div className="inline-flex flex-col items-center select-none shrink-0">
      <svg
        width={width}
        height={height}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="DSoft"
      >
        <defs>
          <linearGradient id={`${uid}-shield`} x1="16" y1="8" x2="72" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id={`${uid}-inner`} x1="28" y1="18" x2="60" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5EEAD4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* Outer Hex-Shield */}
        <path
          d="M44 5L74 17V36.5C74 49.5 61.5 59.5 44 64C26.5 59.5 14 49.5 14 36.5V17L44 5Z"
          fill={`url(#${uid}-shield)`}
        />
        {/* Inner Stylized D Cutout */}
        <path
          d="M32 20H45.5C54.2 20 60 25.4 60 34C60 42.6 54.2 48 45.5 48H32V20ZM40 27.2V40.8H45.2C49.6 40.8 52 38.3 52 34C52 29.7 49.6 27.2 45.2 27.2H40Z"
          fill="#FFFFFF"
        />
        {/* Tech Accent Node */}
        <circle cx="44" cy="34" r="3.4" fill={`url(#${uid}-inner)`} />
      </svg>
      <span
        style={{
          color: textColor,
          fontSize: compact ? '7.5px' : '8.5px',
          letterSpacing: '0.12em',
          lineHeight: 1.1,
          marginTop: '2px',
          fontWeight: 800,
        }}
      >
        DSoft
      </span>
    </div>
  );
}

/**
 * Geometric monogram and wordmark for VibeERP.
 */
export function VibeErpLogo({ variant = 'light', compact = false }: LancsLogoProps) {
  const uid = React.useId();
  const textColor = variant === 'dark' ? '#E2E8F0' : '#1E293B';
  const width = compact ? 52 : 66;
  const height = compact ? 42 : 52;

  return (
    <div className="inline-flex flex-col items-center select-none shrink-0">
      <svg
        width={width}
        height={height}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="VibeERP"
      >
        <defs>
          <linearGradient id={`${uid}-left`} x1="14" y1="10" x2="48" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id={`${uid}-right`} x1="44" y1="60" x2="74" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* Modular V-Blocks */}
        <path d="M14 12H28L44 48L37 62L14 12Z" fill={`url(#${uid}-left)`} />
        <path d="M74 12H60L44 48L51 62L74 12Z" fill={`url(#${uid}-right)`} />
        {/* Center Schema Cube */}
        <path d="M44 12L54 18V29L44 35L34 29V18L44 12Z" fill="#38BDF8" fillOpacity="0.9" />
        <path d="M44 12L54 18L44 24L34 18L44 12Z" fill="#BAE6FD" />
      </svg>
      <span
        style={{
          color: textColor,
          fontSize: compact ? '7.5px' : '8.5px',
          letterSpacing: '0.1em',
          lineHeight: 1.1,
          marginTop: '2px',
          fontWeight: 800,
        }}
      >
        VIBEERP
      </span>
    </div>
  );
}

/**
 * Geometric flag-and-course emblem and wordmark for AloGolf.
 */
export function AloGolfLogo({ variant = 'light', compact = false }: LancsLogoProps) {
  const uid = React.useId();
  const textColor = variant === 'dark' ? '#E2E8F0' : '#1E293B';
  const width = compact ? 52 : 66;
  const height = compact ? 42 : 52;

  return (
    <div className="inline-flex flex-col items-center select-none shrink-0">
      <svg
        width={width}
        height={height}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="AloGolf"
      >
        <defs>
          <linearGradient id={`${uid}-flag`} x1="34" y1="8" x2="72" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id={`${uid}-arc`} x1="14" y1="54" x2="74" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* Flagpole */}
        <rect x="31" y="9" width="4.5" height="42" rx="2.25" fill="#14B8A6" />
        {/* Dynamic Pennant Flag */}
        <path d="M35.5 10.5L70 21.5L35.5 32.5V10.5Z" fill={`url(#${uid}-flag)`} />
        {/* Fairway Contour Arc */}
        <path
          d="M14 55C23 47.5 38 45 55 48C63 49.4 69 51.8 74 55C64 59.5 50 62 35 61C25 60.3 18.5 58 14 55Z"
          fill={`url(#${uid}-arc)`}
        />
        {/* Golf Cup Accent */}
        <circle cx="33.25" cy="52" r="4" fill="#FFFFFF" fillOpacity="0.92" />
      </svg>
      <span
        style={{
          color: textColor,
          fontSize: compact ? '7.5px' : '8.5px',
          letterSpacing: '0.1em',
          lineHeight: 1.1,
          marginTop: '2px',
          fontWeight: 800,
        }}
      >
        ALOGOLF
      </span>
    </div>
  );
}

/**
 * Geometric local-core & approval-gate emblem and wordmark for Dila.
 */
export function DilaLogo({ variant = 'light', compact = false }: LancsLogoProps) {
  const uid = React.useId();
  const textColor = variant === 'dark' ? '#E2E8F0' : '#1E293B';
  const width = compact ? 52 : 66;
  const height = compact ? 42 : 52;

  return (
    <div className="inline-flex flex-col items-center select-none shrink-0">
      <svg
        width={width}
        height={height}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Dila"
      >
        <defs>
          <linearGradient id={`${uid}-body`} x1="16" y1="8" x2="72" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id={`${uid}-spark`} x1="36" y1="20" x2="56" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="100%" stopColor="#5EEAD4" />
          </linearGradient>
        </defs>
        {/* Rounded Local Device Core */}
        <rect x="14" y="8" width="60" height="52" rx="16" fill={`url(#${uid}-body)`} />
        {/* Stylized D Loop */}
        <path
          d="M29 20H43.5C52.5 20 58.5 25.6 58.5 34C58.5 42.4 52.5 48 43.5 48H29V20ZM37 27.2V40.8H43C47.5 40.8 50.2 38.2 50.2 34C50.2 29.8 47.5 27.2 43 27.2H37Z"
          fill="#FFFFFF"
        />
        {/* Intelligent Assistant Spark */}
        <path
          d="M44 29L45.6 32.4L49 34L45.6 35.6L44 39L42.4 35.6L39 34L42.4 32.4L44 29Z"
          fill={`url(#${uid}-spark)`}
        />
      </svg>
      <span
        style={{
          color: textColor,
          fontSize: compact ? '7.5px' : '8.5px',
          letterSpacing: '0.14em',
          lineHeight: 1.1,
          marginTop: '2px',
          fontWeight: 800,
        }}
      >
        DILA
      </span>
    </div>
  );
}

type SlideBrand = 'lancs' | 'dsoft' | 'vibeerp' | 'alogolf' | 'dila';

interface SlideFrameLightProps {
  title: string;
  subtitle?: string;
  footerLeft?: string;
  footerRight?: string;
  brand?: SlideBrand;
  children: React.ReactNode;
}

/**
 * Canonical 1280x720 light slide master shared across product decks with brand switching.
 */
export function SlideFrameLight({
  title,
  subtitle,
  footerLeft,
  footerRight = '',
  brand = 'lancs',
  children,
}: SlideFrameLightProps) {
  const resolvedFooterLeft =
    footerLeft ??
    (brand === 'dsoft'
      ? 'Công ty TNHH Công nghệ DSoft · DOmniGuard · Tài liệu Giải pháp Kỹ thuật'
      : brand === 'vibeerp'
        ? 'Công ty TNHH Công nghệ DSoft · VibeERP · Bộ slide giới thiệu sản phẩm'
        : brand === 'alogolf'
          ? 'Công ty TNHH Công nghệ DSoft · AloGolf · Bộ slide giới thiệu sản phẩm'
          : brand === 'dila'
            ? 'Công ty TNHH Công nghệ DSoft · Dila · Bộ slide giới thiệu sản phẩm'
            : 'Công ty TNHH Công nghệ DSoft · Tài liệu Giải pháp Kỹ thuật');

  return (
    <div
      className="slide-canvas flex flex-col justify-between"
      style={{
        backgroundColor: '#F7F8FA',
        color: '#1E293B',
        padding: '30px 44px 22px 44px',
      }}
    >
      {/* Top Header */}
      <div className="shrink-0">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 pt-1">
            <h1
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '31px',
                fontWeight: 800,
                color: '#1A2464',
                lineHeight: 1.2,
                letterSpacing: '-0.015em',
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#64748B',
                  marginTop: '8px',
                  lineHeight: 1.35,
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
          <div className="-mt-2 shrink-0">
            {brand === 'dsoft' ? (
              <DsoftLogo variant="light" />
            ) : brand === 'vibeerp' ? (
              <VibeErpLogo variant="light" />
            ) : brand === 'alogolf' ? (
              <AloGolfLogo variant="light" />
            ) : brand === 'dila' ? (
              <DilaLogo variant="light" />
            ) : (
              <LancsLogo variant="light" />
            )}
          </div>
        </div>
        {/* Hairline Divider */}
        <div
          style={{
            height: '2px',
            backgroundColor: '#5B6E8C',
            marginTop: subtitle ? '14px' : '16px',
            width: '100%',
            opacity: 0.85,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0 flex flex-col justify-center py-3">{children}</div>

      {/* Footer */}
      <div
        className="shrink-0 flex items-center justify-between pt-1"
        style={{
          fontSize: '11.5px',
          fontStyle: 'italic',
          color: '#64748B',
        }}
      >
        <span>{resolvedFooterLeft}</span>
        <span className="tabular-nums">{footerRight}</span>
      </div>
    </div>
  );
}

interface SlideFrameDarkProps {
  children: React.ReactNode;
  showTopBrand?: boolean;
  brand?: SlideBrand;
  rightPanel?: React.ReactNode;
}

/**
 * Canonical 1280x720 dark navy cover / divider slide master with concentric glowing arcs.
 */
export function SlideFrameDark({
  children,
  showTopBrand = true,
  brand = 'lancs',
  rightPanel,
}: SlideFrameDarkProps) {
  const companyName =
    brand === 'dsoft'
      ? 'Công ty TNHH Công nghệ DSoft'
      : brand === 'vibeerp'
        ? 'Công ty TNHH Công nghệ DSoft · VibeERP'
        : brand === 'alogolf'
          ? 'Công ty TNHH Công nghệ DSoft · AloGolf'
          : brand === 'dila'
            ? 'Công ty TNHH Công nghệ DSoft · Dila'
            : 'Công ty TNHH Công nghệ DSoft';

  return (
    <div
      className="slide-canvas relative flex"
      style={{
        backgroundColor: '#0C1427',
        color: '#F8FAFC',
      }}
    >
      {/* Concentric glowing blue circles backdrop */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="lancs-ring-glow-1" cx="76%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#1D6FA5" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#0E3768" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0C1427" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lancs-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F1C36" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#13345F" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#1E6CA6" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="#0C1427" />
        {/* Large concentric rings */}
        <circle
          cx="625"
          cy="360"
          r="465"
          fill="none"
          stroke="url(#lancs-arc-stroke)"
          strokeWidth="126"
          opacity="0.7"
        />
        <circle
          cx="625"
          cy="360"
          r="270"
          fill="none"
          stroke="url(#lancs-arc-stroke)"
          strokeWidth="88"
          opacity="0.48"
        />
        <circle cx="625" cy="360" r="145" fill="url(#lancs-ring-glow-1)" opacity="0.32" />
      </svg>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        {showTopBrand && (
          <div className="flex items-center gap-3 px-6 pt-5">
            {brand === 'dsoft' ? (
              <DsoftLogo variant="dark" compact />
            ) : brand === 'vibeerp' ? (
              <VibeErpLogo variant="dark" compact />
            ) : brand === 'alogolf' ? (
              <AloGolfLogo variant="dark" compact />
            ) : brand === 'dila' ? (
              <DilaLogo variant="dark" compact />
            ) : (
              <LancsLogo variant="dark" compact />
            )}
            <div className="flex flex-col gap-1.5">
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  letterSpacing: '0.01em',
                }}
              >
                {companyName}
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {['#6084D8', '#5B88E5', '#519DF0', '#48BCEE', '#2A5985', '#1B3A5C'].map((c, i) => (
                  <span
                    key={i}
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '9999px',
                      backgroundColor: c,
                      opacity: i >= 4 ? (i === 4 ? 0.55 : 0.3) : 1,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="flex-1 flex flex-col justify-center min-h-0">{children}</div>
      </div>

      {/* Optional Right Panel (Closing Slide) */}
      {rightPanel && <div className="relative z-10 shrink-0">{rightPanel}</div>}
    </div>
  );
}

export interface DemoSlideConfig {
  id: number;
  title: string;
  imageSrc: string;
  caption: string;
  pageLabel: string;
  useCaseTitle: string;
  useCaseSubtitle?: string;
  resultText?: string;
  afterResultBullets?: string[];
  body: React.ReactNode;
}

/**
 * Shared faithful layout for all 16 Demo & Use Case slides (Pages 12–27).
 */
export function DemoSlideLayout({
  title,
  imageSrc,
  caption,
  pageLabel,
  useCaseTitle,
  useCaseSubtitle,
  resultText,
  afterResultBullets,
  body,
}: DemoSlideConfig) {
  return (
    <SlideFrameLight
      title={title}
      footerLeft="LANCS PMS · Tài liệu Giải pháp Kỹ thuật · Demo - Giao diện thực tế & Usecase nghiệp vụ"
      footerRight={pageLabel}
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Real App Screenshot + Italic Caption */}
        <div className="col-span-7 flex flex-col items-center justify-center">
          <div
            className="w-full rounded-2xl overflow-hidden bg-white"
            style={{
              boxShadow: '0 14px 36px -8px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)',
              border: '1px solid #E2E8F0',
            }}
          >
            <img
              src={imageSrc}
              alt={caption}
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-cover"
              style={{ maxHeight: '395px' }}
            />
          </div>
          <p
            style={{
              marginTop: '18px',
              fontSize: '18px',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5B687C',
              textAlign: 'center',
            }}
          >
            {caption}
          </p>
        </div>

        {/* Right: Iconic Use Case Card */}
        <div className="col-span-5 h-full flex items-center">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: '#F3F6FA',
              border: '1px solid #93C5FD',
              boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
              minHeight: '395px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Left Vertical Gradient Accent Bar */}
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: '10px',
                background: 'linear-gradient(180deg, #1E3A8A 0%, #0284C7 55%, #38BDF8 100%)',
              }}
            />

            {/* Top-left Pin Connector Dot */}
            <div
              className="absolute flex items-center"
              style={{ top: '28px', left: '10px' }}
              aria-hidden="true"
            >
              <div style={{ width: '24px', height: '3px', backgroundColor: '#1E2A78' }} />
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '9999px',
                  backgroundColor: '#1E2A78',
                  marginLeft: '-2px',
                }}
              />
            </div>

            {/* Inner Content */}
            <div className="flex-1 flex flex-col justify-between pl-14 pr-6 py-5">
              <div>
                <h2
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '17.5px',
                    fontWeight: 800,
                    color: '#0284C7',
                    lineHeight: 1.3,
                    textTransform: 'uppercase',
                    letterSpacing: '0.01em',
                  }}
                >
                  {useCaseTitle}
                </h2>
                {useCaseSubtitle && (
                  <p
                    style={{
                      marginTop: '6px',
                      fontSize: '13.5px',
                      fontStyle: 'italic',
                      color: '#3B82F6',
                      fontWeight: 500,
                    }}
                  >
                    {useCaseSubtitle}
                  </p>
                )}

                <div className="mt-4">{body}</div>
              </div>

              {(resultText || (afterResultBullets && afterResultBullets.length > 0)) && (
                <div className="mt-4">
                  {resultText && (
                    <div
                      className="rounded-xl px-4 py-2.5 text-center"
                      style={{
                        background:
                          'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                        border: '1.5px solid #B45309',
                        color: '#9A3412',
                        fontSize: '14.5px',
                        fontWeight: 700,
                        lineHeight: 1.35,
                      }}
                    >
                      {resultText}
                    </div>
                  )}
                  {afterResultBullets && afterResultBullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 pl-4">
                      {afterResultBullets.map((item, idx) => (
                        <li
                          key={idx}
                          className="list-disc"
                          style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.4 }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Reusable section heading with sky-blue dot inside Use Case cards.
 */
export function UseCaseSection({
  title,
  bullets,
}: {
  title: string;
  bullets: string[];
}) {
  return (
    <div className="mb-3.5 last:mb-0">
      <div className="flex items-center gap-2.5 mb-1.5">
        <span
          className="shrink-0"
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '9999px',
            backgroundColor: '#0284C7',
            display: 'inline-block',
          }}
        />
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>{title}</span>
      </div>
      <ul className="space-y-1 pl-6">
        {bullets.map((b, i) => (
          <li
            key={i}
            className="list-disc"
            style={{ fontSize: '13.8px', color: '#475569', lineHeight: 1.42 }}
          >
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
