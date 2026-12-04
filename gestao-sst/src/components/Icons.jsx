const base = (path, extra = {}) =>
  function Icon({ size = 20, className = '', ...rest }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...extra} {...rest}>
        {path}
      </svg>
    );
  };

export const IconHome = base(<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />);
export const IconUser = base(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></>);
export const IconLayers = base(<><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 12.5 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>);
export const IconAlert = base(<><path d="M12 3 2 20h20z" /><path d="M12 10v4" /><path d="M12 17.5v.01" /></>);
export const IconGear = base(<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>);
export const IconCalendar = base(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>);
export const IconCheckCircle = base(<><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16.5 9.5" /></>);
export const IconUsers = base(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16.5 14.2c2.8.3 5 2.3 5 5.3" /></>);
export const IconChevronRight = base(<path d="m9 6 6 6-6 6" />);
export const IconChevronLeft = base(<path d="m15 6-6 6 6 6" />);
export const IconChevronDown = base(<path d="m6 9 6 6 6-6" />);
export const IconSearch = base(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IconBell = base(<><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10.3 20a2 2 0 0 0 3.4 0" /></>);
export const IconCap = base(<><path d="m2 9 10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" /></>);
export const IconClipboard = base(<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1" /><path d="M9 10h6M9 14h6M9 18h3" /></>);
export const IconBadge = base(<><path d="M12 2.5 14.3 4l2.7-.2.9 2.6 2.3 1.4-.7 2.6 1 2.5-2 1.8-.4 2.7-2.7.4L13.6 20 12 18.5 10.4 20l-1.8-2.2-2.7-.4-.4-2.7-2-1.8 1-2.5-.7-2.6 2.3-1.4.9-2.6 2.7.2z" /><path d="m9 11.5 2 2 4-4" /></>);
export const IconHistory = base(<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3.5 2" /></>);
export const IconEye = base(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12" /><circle cx="12" cy="12" r="3" /></>);
export const IconDots = base(<><circle cx="12" cy="5" r="1.3" fill="currentColor" /><circle cx="12" cy="12" r="1.3" fill="currentColor" /><circle cx="12" cy="19" r="1.3" fill="currentColor" /></>);
export const IconChart = base(<><path d="M4 20V10M10 20V4M16 20v-7M21 20H3" /></>);
export const IconPlus = base(<path d="M12 5v14M5 12h14" />);
export const IconPrinter = base(<><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M6 14h12v7H6z" /></>);
export const IconIdCard = base(<><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="11" r="2" /><path d="M5 16c.5-1.5 1.6-2.2 3-2.2s2.5.7 3 2.2M14 10h5M14 14h4" /></>);
export const IconX = base(<path d="M6 6l12 12M18 6 6 18" />);
export const IconCheck = base(<path d="m5 12.5 4.5 4.5L19 7.5" />, { strokeWidth: 2.4 });
export const IconEdit = base(<><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>);
export const IconTrash = base(<><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>);
export const IconDownload = base(<><path d="M12 4v11M7 10l5 5 5-5" /><path d="M4 20h16" /></>);
export const IconMenu = base(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IconStar = base(<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.4l-5.5 3 1-6.3L3 9.7l6.2-.9z" />);

export function HeartLogo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 44" aria-hidden="true">
      <defs>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00BAFF" />
          <stop offset="1" stopColor="#0072c6" />
        </linearGradient>
      </defs>
      <path d="M24 42S2 28.5 2 14.5C2 7.5 7.4 2 14 2c4.3 0 7.6 2.3 10 5.6C26.4 4.3 29.7 2 34 2c6.6 0 12 5.5 12 12.5C46 28.5 24 42 24 42z" fill="url(#hl)" />
      <path d="M24 34s-12-8-12-17c0-3.3 2.4-6 5.6-6 3 0 5 2.2 6.4 4.8C25.4 13.2 27.4 11 30.4 11c3.2 0 5.6 2.7 5.6 6 0 9-12 17-12 17z" fill="#fff" />
    </svg>
  );
}
