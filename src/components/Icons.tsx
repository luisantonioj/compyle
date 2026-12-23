// compyle — SVG icon library

interface IconProps { size?: number; stroke?: string; fill?: string; }

export const Icons = {
  check: ({ size = 14, stroke = '#fff' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  plus: ({ size = 20, stroke = '#fff' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 4v12M4 10h12" stroke={stroke} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  chevR: ({ size, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={8} height={14} viewBox="0 0 8 14" fill="none">
      <path d="M1 1L7 7L1 13" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  chevL: ({ size, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={8} height={14} viewBox="0 0 8 14" fill="none">
      <path d="M7 1L1 7L7 13" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  pencil: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M10 2l2 2M1.5 10.5L1.5 12.5L3.5 12.5L11.5 4.5L9.5 2.5L1.5 10.5Z" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trash: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M2 3.5h10M5 3.5V2h4v1.5M3.5 3.5l.6 8.5h5.8l.6-8.5M5.5 6v3.5M8.5 6v3.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  eye: ({ stroke = 'currentColor' }: IconProps = {}) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke={stroke} strokeWidth="1.4"/>
      <circle cx="8" cy="8" r="2" stroke={stroke} strokeWidth="1.4"/>
    </svg>
  ),
  eyeOff: ({ stroke = 'currentColor' }: IconProps = {}) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 2l12 12M5.5 5.5a3 3 0 014 4M1 8s2.5-5 7-5c1.3 0 2.4.4 3.4 1M9.5 13a7 7 0 01-1.5.2c-4.5 0-7-5-7-5a13 13 0 011.8-2.4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  fire: () => (
    <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
      <path d="M5.5 1S3 4 3 6.5C3 8.4 4.1 10 5.5 10S8 8.4 8 6.5C8 5.5 7 5 7 4c0-.8.5-1.5.5-1.5S5.5 3 5.5 1z" fill="#8f1d2b"/>
      <path d="M2 8c0 2.5 1.6 4 3.5 4S9 10.5 9 8c0-1-.5-1.7-.5-1.7S8 8 5.5 8 2.5 6.3 2.5 6.3 2 7 2 8z" fill="#c04059"/>
    </svg>
  ),
  lock: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <rect x="3" y="6" width="8" height="6" rx="1.2" stroke={stroke} strokeWidth="1.4"/>
      <path d="M5 6V4a2 2 0 014 0v2" stroke={stroke} strokeWidth="1.4"/>
    </svg>
  ),
  swap: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 5h10M2 5l2-2M2 5l2 2M12 9H2M12 9l-2-2M12 9l-2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  settings: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.4 1.4M11.55 11.55l1.4 1.4M3.05 12.95l1.4-1.4M11.55 4.45l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  sliders: ({ size = 16, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  ),
  heart: ({ size = 12, fill = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill={fill}>
      <path d="M6 10.5S1 7.5 1 4.2C1 2.4 2.4 1 4 1c1 0 1.7.5 2 1 .3-.5 1-1 2-1 1.6 0 3 1.4 3 3.2 0 3.3-5 6.3-5 6.3z"/>
    </svg>
  ),
  bell: ({ stroke = 'currentColor' }: IconProps = {}) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 5.5a4 4 0 018 0v3l1 2H2l1-2v-3z" stroke={stroke} strokeWidth="1.3"/>
      <path d="M5.5 12a1.5 1.5 0 003 0" stroke={stroke} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  download: ({ size = 16, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
    </svg>
  ),
  info: ({ size = 16, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" /><path d="M12 11.5v4.5M12 8v.01" />
    </svg>
  ),
  close: ({ size = 16, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  ),
  archive: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <rect x="1" y="2" width="12" height="2.5" rx="0.7" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M2 4.5V11.5a1 1 0 001 1h8a1 1 0 001-1V4.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5.5 8h3" stroke={stroke} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  restore: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M2 7a5 5 0 105-5H5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 2L3 4l2 2" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  unlink: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <path d="M8 12a4 4 0 005.66 0l2-2a4 4 0 00-5.66-5.66L8.88 5.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M14 10a4 4 0 00-5.66 0l-2 2a4 4 0 005.66 5.66l1.12-1.12" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="4" y1="4" x2="18" y2="18" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  dragHandle: ({ size = 14, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="4" cy="3" r="1" fill={stroke}/><circle cx="10" cy="3" r="1" fill={stroke}/>
      <circle cx="4" cy="7" r="1" fill={stroke}/><circle cx="10" cy="7" r="1" fill={stroke}/>
      <circle cx="4" cy="11" r="1" fill={stroke}/><circle cx="10" cy="11" r="1" fill={stroke}/>
    </svg>
  ),
  wifiOff: ({ size = 16, stroke = 'currentColor' }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 8.8A15.8 15.8 0 015.2 7M8.5 5.2A16 16 0 0122 8.8M5 12.6a10.5 10.5 0 012.2-1.3M10.7 10.6a10.5 10.5 0 018.3 2M8.5 16.4a5.2 5.2 0 017 0M12 20h.01M3 3l18 18" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// Tab bar icons
export const TabIcons = {
  today: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="7.5" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4}/>
      <circle cx="11" cy="11" r="2" fill="currentColor" opacity={active ? 1 : 0.5}/>
    </svg>
  ),
  cal: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="3" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4}/>
      <path d="M3 9h16" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4}/>
      <path d="M7 3v3M15 3v3" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round"/>
    </svg>
  ),
  habits: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path
        d="M11 2C8 5.5 5 9 5 13a6 6 0 0012 0c0-4-3-7.5-6-11z"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <path
        d="M11 13c-1 1.5-1 3.5 0 4.5 1-1 1-3 0-4.5z"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
        strokeLinecap="round"
        fill={active ? 'currentColor' : 'none'}
      />
    </svg>
  ),
  money: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="2.5" y="6" width="17" height="11" rx="2" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4}/>
      <path d="M2.5 10h17" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4}/>
      <circle cx="11" cy="13.5" r="1.5" fill="currentColor" opacity={active ? 1 : 0.5}/>
    </svg>
  ),
  links: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M9 13a4 4 0 005.66 0l2-2a4 4 0 00-5.66-5.66L9.88 6.5" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round"/>
      <path d="M13 9a4 4 0 00-5.66 0l-2 2a4 4 0 005.66 5.66l1.12-1.12" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round"/>
    </svg>
  ),
  notes: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path
        d="M5 3h9l3 3v13a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.1 : 0}
      />
      <path d="M14 3v4h4" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 9h8M7 12h8M7 15h5" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round"/>
    </svg>
  ),
  focus: (active: boolean) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.1 : 0} />
      <path d="M11 6v5l3 3" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 2h4" stroke="currentColor" strokeWidth={active ? 1.8 : 1.4} strokeLinecap="round" />
    </svg>
  ),
};
