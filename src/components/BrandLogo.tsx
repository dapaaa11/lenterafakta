interface BrandLogoProps {
  iconOnly?: boolean;
  showSubtitle?: boolean;
  className?: string;
  iconClassName?: string;
}

export default function BrandLogo({
  iconOnly = false,
  showSubtitle = true,
  className = '',
  iconClassName = 'h-10 w-10',
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconClassName} shrink-0`}
        aria-hidden="true"
      >
        {/* Latar badge navy kontras tinggi */}
        <rect width="32" height="32" rx="8" fill="#1E3A8A" />

        {/* Cincin & tutup atas lentera klasik */}
        <circle cx="16" cy="4.75" r="1.75" stroke="#F59E0B" strokeWidth="1.6" />
        <path
          d="M11 8.5C11 7.4 13.2 6.5 16 6.5C18.8 6.5 21 7.4 21 8.5H11Z"
          fill="#0D9488"
        />
        <rect x="9.5" y="8.5" width="13" height="2" rx="1" fill="#F59E0B" />

        {/* Rangka kaca lentera */}
        <path
          d="M10.5 10.5H21.5L20 22.5H12L10.5 10.5Z"
          fill="#0F2557"
          stroke="#0D9488"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Alas lentera */}
        <rect x="9.5" y="22.5" width="13" height="2.4" rx="1.2" fill="#0D9488" />
        <rect x="11" y="25" width="10" height="2" rx="1" fill="#F59E0B" />

        {/* Nyala api di tengah lentera */}
        <path
          d="M16 12C16 12 19 14.7 19 17.2C19 18.85 17.65 20.2 16 20.2C14.35 20.2 13 18.85 13 17.2C13 14.7 16 12 16 12Z"
          fill="#F59E0B"
        />
        <path
          d="M16 14.8C16 14.8 17.4 16.1 17.4 17.4C17.4 18.2 16.77 18.8 16 18.8C15.23 18.8 14.6 18.2 14.6 17.4C14.6 16.1 16 14.8 16 14.8Z"
          fill="#FEF3C7"
        />

        {/* Kaca pembesar di bagian tengah nyala api */}
        <circle
          cx="16"
          cy="16.8"
          r="4.4"
          stroke="#FFFFFF"
          strokeWidth="1.75"
        />
        <circle
          cx="16"
          cy="16.8"
          r="4.4"
          stroke="#0D9488"
          strokeWidth="0.9"
        />
        <path
          d="M19.3 20.1L23.2 24"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M19.3 20.1L23.2 24"
          stroke="#0D9488"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {!iconOnly && (
        <span className="flex flex-col leading-tight">
          <span className="text-lg font-extrabold tracking-tight text-blue-950">
            LenteraFakta
          </span>
          {showSubtitle && (
            <span className="text-xs font-medium text-slate-600">
              Cek Fakta &amp; Literasi Digital
            </span>
          )}
        </span>
      )}
    </span>
  );
}
