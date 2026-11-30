import { useState, useEffect, useCallback, createContext, useContext } from 'react';

// ═══════════════════════════════════════════════════════════════════════════════
//  THEME DEFINITIONS  (3 palettes)
// ═══════════════════════════════════════════════════════════════════════════════

const THEMES = {
  wood: {
    id: 'wood', label: 'Ahşap',
    swatchDots: ['#d4880a', '#fdf6e8', '#2d5a27'],
    useGrain: true,
    pageBg:      '#d9b87a',
    card:        '#fdf6e8',
    cardAlt:     '#f5e4c8',
    inputBg:     '#fffbf2',
    border:      '#c49a5e',
    borderFocus: '#d4880a',
    brand:       '#2c1500',
    textDark:    '#3d2008',
    textMed:     '#6b3f1e',
    textLight:   '#a07040',
    textFaint:   '#c4956a',
    green:       '#2d5a27',
    greenLight:  '#3d7a35',
    amber:       '#d4880a',
    amberLight:  '#f0b030',
    amberPale:   '#fde68a',
    red:         '#b83c2b',
    navBg:       '#2c1500',
    navActive:   '#d4880a',
    navInactive: '#b08050',
    headerBg:    '#2c1500',
    headerText:  '#f5e4b8',
    headerSub:   '#a07040',
    tagBg:       '#3d2008',
    tagText:     '#f5e4b8',
    heroBg:      'linear-gradient(135deg, #3d2008 0%, #5c3d1e 100%)',
    heroText:    '#f5e4b8',
    heroSub:     'rgba(245,228,184,0.6)',
    plankStroke: '#8b5e3c',
    ringColor:   'rgba(212,136,10,0.18)',
  },
  modern: {
    id: 'modern', label: 'Modern',
    swatchDots: ['#0f172a', '#ffffff', '#059669'],
    useGrain: false,
    pageBg:      '#f1f5f9',
    card:        '#ffffff',
    cardAlt:     '#f8fafc',
    inputBg:     '#f8fafc',
    border:      '#e2e8f0',
    borderFocus: '#10b981',
    brand:       '#1e293b',
    textDark:    '#0f172a',
    textMed:     '#475569',
    textLight:   '#64748b',
    textFaint:   '#94a3b8',
    green:       '#059669',
    greenLight:  '#10b981',
    amber:       '#f59e0b',
    amberLight:  '#fbbf24',
    amberPale:   '#fef9c3',
    red:         '#ef4444',
    navBg:       '#1e293b',
    navActive:   '#10b981',
    navInactive: '#64748b',
    headerBg:    '#1e293b',
    headerText:  '#f1f5f9',
    headerSub:   '#94a3b8',
    tagBg:       '#1e293b',
    tagText:     '#f1f5f9',
    heroBg:      'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
    heroText:    '#f1f5f9',
    heroSub:     'rgba(241,245,249,0.6)',
    plankStroke: '#8b5e3c',
    ringColor:   'rgba(16,185,129,0.15)',
  },
  industrial: {
    id: 'industrial', label: 'Endüstriyel',
    swatchDots: ['#18181b', '#27272a', '#d97706'],
    useGrain: false,
    pageBg:      '#18181b',
    card:        '#27272a',
    cardAlt:     '#1f1f22',
    inputBg:     '#18181b',
    border:      '#3f3f46',
    borderFocus: '#d97706',
    brand:       '#09090b',
    textDark:    '#f4f4f5',
    textMed:     '#a1a1aa',
    textLight:   '#71717a',
    textFaint:   '#52525b',
    green:       '#d97706',
    greenLight:  '#f59e0b',
    amber:       '#fbbf24',
    amberLight:  '#fcd34d',
    amberPale:   '#27272a',
    red:         '#ef4444',
    navBg:       '#09090b',
    navActive:   '#d97706',
    navInactive: '#52525b',
    headerBg:    '#09090b',
    headerText:  '#f4f4f5',
    headerSub:   '#71717a',
    tagBg:       '#27272a',
    tagText:     '#f4f4f5',
    heroBg:      'linear-gradient(135deg, #09090b 0%, #18181b 100%)',
    heroText:    '#f4f4f5',
    heroSub:     'rgba(244,244,245,0.6)',
    plankStroke: '#d97706',
    ringColor:   'rgba(217,119,6,0.18)',
  },
};

const THEME_ORDER = ['wood', 'modern', 'industrial'];

// Wood grain body background strings
const WOOD_BODY_BG_IMAGE = [
  'repeating-linear-gradient(94deg, transparent 0px, transparent 1px, rgba(101,60,20,.045) 1px, rgba(101,60,20,.045) 2px)',
  'repeating-linear-gradient(86deg, transparent 0px, transparent 4px, rgba(101,60,20,.025) 4px, rgba(101,60,20,.025) 5px)',
  'repeating-linear-gradient(91deg, transparent 0px, transparent 18px, rgba(180,120,50,.06) 18px, rgba(180,120,50,.06) 19px)',
  'linear-gradient(170deg, #f2dfa8 0%, #e8c98a 20%, #d9b87a 40%, #eed5a0 60%, #d9b87a 80%, #e4c890 100%)',
].join(',');

const WOOD_CARD_GRAIN = 'repeating-linear-gradient(91.5deg, transparent 0px, transparent 28px, rgba(139,94,60,.022) 28px, rgba(139,94,60,.022) 29px)';

(function initBodyBg() {
  try {
    const saved = JSON.parse(localStorage.getItem('tekereste_theme_v1'));
    const t = THEMES[saved] ?? THEMES.wood;
    if (t.id === 'wood') {
      document.body.style.backgroundImage = WOOD_BODY_BG_IMAGE;
      document.body.style.backgroundColor = '#d9b87a';
    } else {
      document.body.style.backgroundImage = 'none';
      document.body.style.backgroundColor = t.pageBg;
    }
  } catch { /* keep CSS default */ }
})();

// ═══════════════════════════════════════════════════════════════════════════════
//  THEME CONTEXT
// ═══════════════════════════════════════════════════════════════════════════════

const ThemeCtx = createContext(THEMES.wood);
const useTheme = () => useContext(ThemeCtx);

// ═══════════════════════════════════════════════════════════════════════════════
//  UTILITY HELPERS & STORAGE
// ═══════════════════════════════════════════════════════════════════════════════

const fmt      = (n, d = 3) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtPrice = (n)        => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate  = (iso)      => new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const uid      = ()         => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const ORDERS_KEY      = 'tekereste_orders_v2';
const KUTUR_KEY       = 'tekereste_kutur_v1';
const THEME_KEY       = 'tekereste_theme_v1';
const BIRIM_FIYAT_KEY = 'tekereste_birim_fiyat_v1';

const fromStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; }
  catch { return fallback; }
};
const toStorage = (key, val) => localStorage.setItem(key, JSON.stringify(val));

// ═══════════════════════════════════════════════════════════════════════════════
//  SVG BRAND ICONS  (geometry-computed)
// ═══════════════════════════════════════════════════════════════════════════════

function SawBladeIcon({ size = 28 }) {
  const C = useTheme();
  const cx = 24, cy = 24, n = 14, outerR = 21.5, innerR = 15.5;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const p = (frac, r) => {
      const a = (frac / n) * 2 * Math.PI - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    };
    pts.push(p(i, innerR), p(i + 0.38, outerR), p(i + 0.62, outerR), p(i + 1, innerR));
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <polygon points={pts.join(' ')} fill={C.headerText} />
      <circle cx="24" cy="24" r="5.5" fill="none" stroke={C.headerText} strokeWidth="2.5" />
      <circle cx="24" cy="24" r="2.5" fill={C.headerText} />
    </svg>
  );
}

function LogSectionIcon({ size = 28 }) {
  const C = useTheme();
  const col = C.headerText;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="25" rx="21"   ry="18"   fill={col} fillOpacity="0.12" stroke={col} strokeWidth="2" />
      <ellipse cx="24" cy="25" rx="14.5" ry="12"   fill="none" stroke={col} strokeWidth="1.8" />
      <ellipse cx="24" cy="25" rx="8.5"  ry="7"    fill="none" stroke={col} strokeWidth="1.5" />
      <ellipse cx="24" cy="25" rx="3.5"  ry="3"    fill={col} fillOpacity="0.5" />
      <path d="M 3.5 25 Q 13.5 16 24 25 Q 34.5 34 44.5 25" stroke={col} strokeWidth="0.9" fill="none" opacity="0.35" />
      <path d="M 3.5 25 Q 13.5 34 24 25 Q 34.5 16 44.5 25" stroke={col} strokeWidth="0.9" fill="none" opacity="0.35" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  TAB & UTILITY ICONS
// ═══════════════════════════════════════════════════════════════════════════════

const IconTabOrder = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <rect x="2" y="8.5" width="20" height="3.5" rx="1.2"/>
    <line x1="5.5" y1="8.5" x2="5.5" y2="6.5"/><line x1="9" y1="8.5" x2="9" y2="7.2"/>
    <line x1="12.5" y1="8.5" x2="12.5" y2="6.5"/><line x1="16" y1="8.5" x2="16" y2="7.2"/>
    <line x1="19.5" y1="8.5" x2="19.5" y2="6.5"/>
    <line x1="6" y1="12" x2="6" y2="19"/><line x1="18" y1="12" x2="18" y2="19"/>
    <path d="M 6 19 L 4.5 22"/><path d="M 18 19 L 19.5 22"/>
  </svg>
);

const IconTabKutur = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="5" opacity="0.5"/>
    <circle cx="12" cy="12" r="2" opacity="0.5"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <polyline points="6.5 9.5 3 12 6.5 14.5"/>
    <polyline points="17.5 9.5 21 12 17.5 14.5"/>
  </svg>
);

const IconTabHistory = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <rect x="3" y="2" width="14" height="20" rx="2"/>
    <line x1="7" y1="2" x2="7" y2="22"/>
    <line x1="10" y1="7" x2="14" y2="7"/><line x1="10" y1="11" x2="14" y2="11"/><line x1="10" y1="15" x2="12" y2="15"/>
    <path d="M 16 16 L 21.5 10.5 L 23.5 12.5 L 18 18 Z"/>
  </svg>
);

// Utility icons
const IconPlus        = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-6 h-6"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconTrash       = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>;
const IconSave        = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-6 h-6"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;
const IconUser        = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconPhone       = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 13a19.79 19.79 0 01-3.07-8.67A2 2 0 013.6 2.18h3a2 2 0 012 1.72c.2.97.48 1.9.7 2.81a2 2 0 01-.45 2.11L7.91 9.91a16 16 0 006.16 6.16l1.02-.99a2 2 0 012.11-.45c.91.22 1.84.5 2.81.7A2 2 0 0122 16.92z"/></svg>;
const IconChevronDown = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-4 h-4"><polyline points="6 9 12 15 18 9"/></svg>;
const IconCube        = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
const IconEdit        = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4z"/></svg>;
const IconCheck       = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>;
const IconTag         = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>;
const IconLog         = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><ellipse cx="12" cy="12.5" rx="10" ry="8.5"/><ellipse cx="12" cy="12.5" rx="6.5" ry="5.5"/><ellipse cx="12" cy="12.5" rx="3" ry="2.5"/><ellipse cx="12" cy="12.5" rx="1" ry="0.9" fill="currentColor"/></svg>;

const IconPalette = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13a1.65 1.65 0 011.24-2.75H16c3.03 0 5.5-2.48 5.5-5.53C21.5 6.07 17.25 2 12 2z"/>
    <circle cx="6.5"  cy="11.5" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="8"    cy="7.5"  r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="12"   cy="6"    r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16"   cy="7.5"  r="1.5" fill="currentColor" stroke="none"/>
  </svg>
);

function PlankIcon() {
  const C = useTheme();
  const s = C.plankStroke;
  return (
    <svg viewBox="0 0 56 22" fill="none" aria-hidden="true" style={{ width: 48, height: 18, flexShrink: 0 }}>
      <rect x="1" y="1.5" width="54" height="19" rx="3" fill={s} fillOpacity="0.13" stroke={s} strokeWidth="1.5"/>
      <line x1="11" y1="1.5" x2="11" y2="20.5" stroke={s} strokeWidth="0.9" opacity="0.4"/>
      <line x1="21" y1="1.5" x2="21" y2="20.5" stroke={s} strokeWidth="0.9" opacity="0.4"/>
      <line x1="31" y1="1.5" x2="31" y2="20.5" stroke={s} strokeWidth="0.9" opacity="0.4"/>
      <line x1="41" y1="1.5" x2="41" y2="20.5" stroke={s} strokeWidth="0.9" opacity="0.4"/>
      <path d="M 1 8 Q 14 6 28 8 Q 42 10 55 8"  stroke={s} strokeWidth="0.5" fill="none" opacity="0.28"/>
      <path d="M 1 15 Q 14 13 28 15 Q 42 17 55 15" stroke={s} strokeWidth="0.5" fill="none" opacity="0.28"/>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SHARED UI ATOMS  — Refined & Modern
// ═══════════════════════════════════════════════════════════════════════════════

function SectionLabel({ icon, children }) {
  const C = useTheme();
  return (
    <div className="flex items-center gap-2.5 mb-4">
      {icon && <span style={{ color: C.green, opacity: 0.85 }}>{icon}</span>}
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: C.textMed, letterSpacing: '0.12em' }}>{children}</span>
      <div className="flex-1 divider-gradient ml-1" style={{ '--divider-color': C.border }} />
    </div>
  );
}

function Card({ children, className = '', style = {} }) {
  const C = useTheme();
  return (
    <div
      className={`rounded-2xl p-5 card-elevated ${className}`}
      style={{
        backgroundColor: C.card,
        backgroundImage: C.useGrain ? WOOD_CARD_GRAIN : 'none',
        border: `1px solid ${C.border}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function NumericInput({ id, label, value, onChange, unit = '', placeholder = '0' }) {
  const C = useTheme();
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed, letterSpacing: '0.08em' }}>{label}</label>}
      <div className="relative">
        <input
          id={id} type="number" inputMode="decimal" pattern="[0-9]*"
          value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full text-2xl font-black rounded-xl outline-none input-modern"
          style={{
            backgroundColor: C.inputBg,
            border: `2px solid ${C.border}`,
            color: C.textDark,
            padding: '14px 16px',
            paddingRight: unit ? (unit.length > 3 ? '5rem' : '3.6rem') : '16px',
            '--ring-color': C.ringColor,
          }}
          onFocus={e => { e.currentTarget.style.borderColor = C.borderFocus; }}
          onBlur={e => { e.currentTarget.style.borderColor = C.border; }}
        />
        {unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold pointer-events-none" style={{ color: C.textLight }}>{unit}</span>}
      </div>
    </div>
  );
}

function StyledTextInput({ id, label, value, onChange, placeholder = '', type = 'text', inputMode, leadIcon }) {
  const C = useTheme();
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed, letterSpacing: '0.08em' }}>{label}</label>}
      <div className="relative flex items-center">
        {leadIcon && <span className="absolute left-4 z-10" style={{ color: C.textLight }}>{leadIcon}</span>}
        <input
          id={id} type={type} inputMode={inputMode}
          value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full text-lg font-semibold rounded-xl outline-none input-modern"
          style={{
            backgroundColor: C.inputBg,
            border: `2px solid ${C.border}`,
            color: C.textDark,
            padding: '14px 16px',
            paddingLeft: leadIcon ? '3rem' : '16px',
            '--ring-color': C.ringColor,
          }}
          onFocus={e => { e.currentTarget.style.borderColor = C.borderFocus; }}
          onBlur={e => { e.currentTarget.style.borderColor = C.border; }}
        />
      </div>
    </div>
  );
}

function GreenButton({ id, onClick, children, disabled = false }) {
  const C = useTheme();
  return (
    <button id={id} onClick={onClick} disabled={disabled}
      className="w-full flex items-center justify-center gap-2.5 rounded-xl font-bold text-lg text-white btn-modern"
      style={{
        backgroundColor: disabled ? C.textFaint : C.green,
        padding: '14px 20px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: disabled ? 'none' : `0 4px 14px ${C.green}40`,
      }}>
      {children}
    </button>
  );
}

function Toast({ message, type = 'success', onClose }) {
  const C = useTheme();
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  const bg    = type === 'success' ? C.green : type === 'error' ? C.red : C.textMed;
  const emoji = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  return (
    <div className="fixed top-5 z-50 toast-in flex items-center gap-3 rounded-2xl"
      style={{
        left: '50%', transform: 'translateX(-50%)',
        backgroundColor: bg, color: '#fff',
        padding: '14px 24px', fontWeight: 700, fontSize: '0.95rem',
        minWidth: 260, maxWidth: 'calc(100vw - 32px)',
        boxShadow: `0 8px 32px ${bg}50, 0 2px 8px rgba(0,0,0,0.15)`,
        backdropFilter: 'blur(8px)',
      }}>
      <span style={{ fontSize: '1.2rem' }}>{emoji}</span>
      {message}
    </div>
  );
}

// ─── Theme Switcher Dropdown ──────────────────────────────────────────────────
function ThemeSwitcher({ themeId, onThemeChange }) {
  const C = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex-shrink-0">
      <button
        id="btn-theme-switcher"
        onClick={() => setOpen(p => !p)}
        className="w-10 h-10 flex items-center justify-center rounded-xl btn-subtle"
        style={{
          backgroundColor: open ? `${C.navActive}25` : 'rgba(255,255,255,0.08)',
          color: C.headerText,
          border: `1px solid ${open ? C.navActive + '40' : 'rgba(255,255,255,0.1)'}`,
        }}
        aria-label="Tema değiştir"
      >
        <IconPalette />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 z-50 rounded-2xl p-3 flex flex-col gap-1.5 pop-in card-elevated"
            style={{
              top: 'calc(100% + 10px)',
              backgroundColor: C.card,
              backgroundImage: C.useGrain ? WOOD_CARD_GRAIN : 'none',
              border: `1px solid ${C.border}`,
              minWidth: 200,
              boxShadow: '0 12px 40px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)',
            }}
          >
            <p className="text-xs font-bold uppercase tracking-widest px-2 mb-1.5" style={{ color: C.textMed, letterSpacing: '0.12em' }}>Tema Seç</p>
            {THEME_ORDER.map(tid => {
              const t = THEMES[tid];
              const isActive = tid === themeId;
              return (
                <button key={tid} id={`theme-opt-${tid}`}
                  onClick={() => { onThemeChange(tid); setOpen(false); }}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl btn-subtle"
                  style={{
                    backgroundColor: isActive ? `${C.green}12` : 'transparent',
                    border: `1.5px solid ${isActive ? C.green + '50' : 'transparent'}`,
                  }}
                >
                  <div className="flex gap-1.5 items-center flex-shrink-0">
                    {t.swatchDots.map((dot, i) => (
                      <span key={i} className="rounded-full" style={{
                        width: 13, height: 13, backgroundColor: dot,
                        border: '1.5px solid rgba(0,0,0,0.12)',
                        display: 'inline-block',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                      }} />
                    ))}
                  </div>
                  <span className="font-semibold text-sm flex-1 text-left" style={{ color: C.textDark }}>{t.label}</span>
                  {isActive && <span style={{ color: C.green }}><IconCheck /></span>}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  BRAND HEADER  — Modern with subtle depth
// ═══════════════════════════════════════════════════════════════════════════════

function BrandHeader({ themeId, onThemeChange }) {
  const C = useTheme();
  
  useEffect(() => {
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.name = 'theme-color';
      document.head.appendChild(metaTheme);
    }
    metaTheme.setAttribute('content', C.headerBg);
  }, [C.headerBg]);

  return (
    <header className="w-full sticky top-0 z-20 header-modern"
      style={{
        backgroundColor: `${C.headerBg}f2`,
        boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 20px rgba(0,0,0,0.35)',
      }}>
      <div className="max-w-lg mx-auto px-4 py-3.5 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-black leading-tight truncate"
            style={{ fontFamily: "'Arvo', Georgia, serif", color: C.headerText, fontSize: '1.1rem', letterSpacing: '0.06em' }}>
            TEKİN KERESTECİLİK
          </p>
          <p className="text-xs tracking-widest mt-0.5" style={{ color: C.headerSub, letterSpacing: '0.2em', fontSize: '0.65rem' }}>KALİTELİ · GÜVENİLİR</p>
        </div>
        <ThemeSwitcher themeId={themeId} onThemeChange={onThemeChange} />
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  NEW ORDER VIEW
//  Boy in METRES. Item volume: (T_cm/10)*(W_cm/10)*(L_m*10)*Q  → dm³
//  Pricing: round totalDm3 to integer → ExactPrice = roundedDm3 * birimFiyat
//           then ceil to nearest 50: Math.ceil(ExactPrice / 50) * 50
// ═══════════════════════════════════════════════════════════════════════════════

function NewOrderView({ onSave, showToast, birimFiyat, onBirimFiyatChange }) {
  const C = useTheme();
  const [customer,  setCustomer]  = useState({ name: '', surname: '', phone: '' });
  const [dims,      setDims]      = useState({ thickness: '', width: '', length: '', quantity: '' });
  const [items,     setItems]     = useState([]);
  const [shakeForm, setShakeForm] = useState(false);
  const [shakeCust, setShakeCust] = useState(false);
  const [isPaid,    setIsPaid]    = useState(true);

  const setCust = key => val => setCustomer(p => ({ ...p, [key]: val }));
  const setDim  = key => val => setDims(p => ({ ...p, [key]: val }));

  const { thickness: t, width: w, length: l, quantity: q } = dims;
  const allFilled = +t > 0 && +w > 0 && +l > 0 && +q > 0;

  // Boy in metres → (T/10)*(W/10)*(L_m*10)*Q dm³
  const previewVol    = allFilled ? (+t / 10) * (+w / 10) * (+l * 10) * +q : null;
  const totalVol      = items.reduce((s, i) => s + i.volume, 0);
  const roundedVolDm3 = Math.round(totalVol); // whole-integer dm³ used for pricing

  // Price: roundedDm3 × birimFiyat, then ceil to nearest 50
  const birimN     = parseFloat(birimFiyat) || 0;
  const rawPrice   = roundedVolDm3 * birimN;
  const totalPrice = Math.ceil(rawPrice / 50) * 50;

  const triggerShake = setter => { setter(true); setTimeout(() => setter(false), 450); };

  const handleAddItem = () => {
    if (!allFilled) { triggerShake(setShakeForm); showToast('Lütfen tüm ölçü alanlarını doldurun!', 'error'); return; }
    const vol = (+t / 10) * (+w / 10) * (+l * 10) * +q;
    setItems(prev => [{ id: uid(), thickness: +t, width: +w, length: +l, quantity: +q, volume: vol }, ...prev]);
    setDims({ thickness: '', width: '', length: '', quantity: '' });
  };

  const handleSave = () => {
    if (!customer.name.trim() || !customer.surname.trim()) { triggerShake(setShakeCust); showToast('Ad ve Soyad alanları zorunludur!', 'error'); return; }
    if (items.length === 0) { showToast('Sipariş listesi boş! Ürün ekleyin.', 'error'); return; }
    onSave({
      id: uid(), date: new Date().toISOString(), status: 'pending',
      customer: { ...customer }, items: [...items],
      birimFiyat: birimN, totalVolume: totalVol, roundedVolDm3, totalPrice, isPaid,
    });
    setCustomer({ name: '', surname: '', phone: '' });
    setDims({ thickness: '', width: '', length: '', quantity: '' });
    setItems([]);
    setIsPaid(true);
  };

  return (
    <div className="flex flex-col gap-5 pb-36">
      <div className="pt-5 px-1">
        <h1 className="text-2xl font-black" style={{ color: C.textDark, fontFamily: "'Arvo', serif" }}>Yeni Sipariş</h1>
        <p className="text-sm mt-1" style={{ color: C.textLight }}>Kereste ölçü ve müşteri bilgisi</p>
      </div>

      {/* ── 1. Kereste Ölçüleri + Listeye Ekle ── */}
      <Card>
        <SectionLabel icon={<IconCube />}>Kereste Ölçüleri</SectionLabel>
        <div className={`flex flex-col gap-3.5 ${shakeForm ? 'shake' : ''}`}>
          <div className="grid grid-cols-2 gap-3">
            <NumericInput id="dim-t" label="Kalınlık" value={dims.thickness} onChange={setDim('thickness')} unit="cm" />
            <NumericInput id="dim-w" label="En"       value={dims.width}     onChange={setDim('width')}     unit="cm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <NumericInput id="dim-l" label="Boy"  value={dims.length}   onChange={setDim('length')}   unit="m" />
            <NumericInput id="dim-q" label="Adet" value={dims.quantity} onChange={setDim('quantity')} unit="ad" />
          </div>

          {previewVol !== null && (
            <div className="flex items-center justify-between rounded-xl px-4 py-3.5 slide-in"
              style={{ backgroundColor: C.amberPale, border: `1.5px solid ${C.amber}30` }}>
              <span className="text-sm font-semibold" style={{ color: C.textMed }}>Ön İzleme:</span>
              <span className="text-xl font-black" style={{ color: C.amber }}>
                {previewVol.toFixed(1)} <span className="text-sm font-semibold" style={{ color: C.textLight }}>dm³</span>
              </span>
            </div>
          )}

          <button id="btn-add-item" onClick={handleAddItem}
            className="w-full flex items-center justify-center gap-2.5 rounded-xl font-bold text-lg btn-modern mt-1"
            style={{
              backgroundColor: C.headerBg, color: C.headerText,
              padding: '15px 20px',
              boxShadow: `0 4px 16px rgba(0,0,0,0.25)`,
            }}>
            <IconPlus /> Listeye Ekle
          </button>
        </div>
      </Card>

      {/* ── 2. Sipariş Listesi ── */}
      {items.length > 0 && (
        <Card>
          <SectionLabel>Sipariş Listesi — {items.length} kalem</SectionLabel>
          <div className="flex flex-col gap-2.5">
            {items.map((item, idx) => (
              <div key={item.id} className="rounded-xl p-3.5 flex items-center gap-3 slide-up"
                style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
                <div className="flex flex-col items-center gap-0.5" style={{ minWidth: 48 }}>
                  <PlankIcon />
                  <span className="text-xs font-bold" style={{ color: C.textFaint }}>#{items.length - idx}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-base leading-tight" style={{ color: C.textDark }}>
                    {item.thickness}×{item.width}<span className="font-normal text-sm" style={{ color: C.textLight }}> cm</span>
                    <span className="mx-1 text-sm" style={{ color: C.textFaint }}>×</span>
                    {item.length}<span className="font-normal text-sm" style={{ color: C.textLight }}> m</span>
                    <span className="ml-2 font-semibold text-sm" style={{ color: C.textMed }}>× {item.quantity} ad</span>
                  </p>
                  <p className="font-black text-lg mt-0.5" style={{ color: C.amber }}>
                    {item.volume.toFixed(1)} <span className="text-sm font-semibold ml-0.5" style={{ color: C.textLight }}>dm³</span>
                  </p>
                </div>
                <button onClick={() => setItems(p => p.filter(i => i.id !== item.id))}
                  className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl btn-subtle"
                  style={{ backgroundColor: `${C.red}12`, color: C.red }} aria-label="Sil">
                  <IconTrash />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* ── 3. Müşteri Bilgisi ── */}
      <Card>
        <SectionLabel icon={<IconUser />}>Müşteri Bilgisi</SectionLabel>
        <div className={`flex flex-col gap-3.5 ${shakeCust ? 'shake' : ''}`}>
          <div className="grid grid-cols-2 gap-3">
            <StyledTextInput id="cust-name"    label="Ad"    value={customer.name}    onChange={setCust('name')}    placeholder="Ad" />
            <StyledTextInput id="cust-surname" label="Soyad" value={customer.surname} onChange={setCust('surname')} placeholder="Soyad" />
          </div>
          <StyledTextInput id="cust-phone" label="Telefon" type="tel" inputMode="tel"
            value={customer.phone} onChange={setCust('phone')} placeholder="5XX XXX XX XX" leadIcon={<IconPhone />} />

          {/* Tahsilat Durumu toggle */}
          <div className="flex items-center justify-between rounded-xl px-4 py-3.5"
            style={{
              backgroundColor: isPaid ? `${C.green}0c` : `${C.amber}0c`,
              border: `1.5px solid ${isPaid ? C.green + '35' : C.amber + '35'}`,
            }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: isPaid ? C.green : C.amber, letterSpacing: '0.08em' }}>Tahsilat Durumu</p>
              <p className="font-black text-base mt-0.5" style={{ color: C.textDark }}>
                {isPaid ? 'Alındı' : 'Alınacak'}
              </p>
            </div>
            <button
              onClick={() => setIsPaid(p => !p)}
              className="relative w-14 h-7 rounded-full toggle-track"
              style={{ backgroundColor: isPaid ? C.green : C.border }}
              aria-label="Tahsilat durumu"
            >
              <span
                className="absolute top-0.5 w-6 h-6 rounded-full bg-white toggle-thumb"
                style={{ left: isPaid ? '1.75rem' : '0.125rem' }}
              />
            </button>
          </div>
        </div>
      </Card>

      {/* ── 4. Özet & Fiyat ── */}
      <Card>
        <SectionLabel icon={<IconTag />}>Özet &amp; Fiyat</SectionLabel>

        {/* Editable Birim Fiyat */}
        <div className="mb-4">
          <NumericInput
            id="birim-fiyat"
            label="Birim Fiyat"
            value={birimFiyat}
            onChange={onBirimFiyatChange}
            unit="TL/dm³"
          />
        </div>

        {/* Volume row */}
        <div className="flex items-center justify-between rounded-xl px-4 py-3.5 mb-4"
          style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed }}>Toplam Hacim</p>
            <p className="text-xl font-black mt-0.5" style={{ color: C.textDark }}>
              {totalVol.toFixed(1)} <span className="text-sm font-semibold" style={{ color: C.textLight }}>dm³</span>
            </p>
            <p className="text-xs mt-0.5" style={{ color: C.textFaint }}>
              ≈ <span className="font-bold">{roundedVolDm3.toFixed(1)}</span> dm³ (yuvarlandı)
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed }}>Hesap</p>
            <p className="text-sm font-semibold mt-0.5" style={{ color: C.textMed }}>
              {roundedVolDm3} × {birimN}
            </p>
            <p className="text-xs" style={{ color: C.textFaint }}>TL/dm³</p>
          </div>
        </div>

        {/* Total price hero — shows raw + rounded */}
        <div className="rounded-2xl px-5 py-5 mb-4 price-hero"
          style={{
            background: `linear-gradient(135deg, ${C.green} 0%, ${C.greenLight} 100%)`,
            boxShadow: `0 6px 24px ${C.green}45`,
          }}>
          {rawPrice > 0 && Math.abs(rawPrice - totalPrice) > 0.01 && (
            <p className="text-sm font-semibold text-white opacity-45 line-through mb-1">
              {fmtPrice(rawPrice)} TL (ham)
            </p>
          )}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white opacity-70">Toplam Tutar</p>
              <p className="text-3xl font-black text-white mt-1">{fmtPrice(totalPrice)}</p>
            </div>
            <span className="text-2xl font-black text-white opacity-75 mb-0.5">TL</span>
          </div>
        </div>

        <button id="btn-save-order" onClick={handleSave}
          className="w-full flex items-center justify-center gap-3 rounded-2xl font-black text-xl text-white btn-modern pulse-green"
          style={{
            backgroundColor: C.green,
            padding: '18px 24px',
            boxShadow: `0 6px 24px ${C.green}50`,
          }}>
          <IconSave /> Siparişi Kaydet
        </button>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  KUTUR HESAPLA VIEW  — List-based, with history persistence
// ═══════════════════════════════════════════════════════════════════════════════

function calcKuturItem(capN, boyN, adetN) {
  const volume    = Math.PI * Math.pow(capN / 200, 2) * boyN * adetN; // m³
  const volumeDm3 = volume * 1000;                                    // dm³
  const waste     = volumeDm3 * 0.25;                                 // %25 zayiat (dm³)
  const dese      = volumeDm3 * 0.75;                                 // net kalas desesi (dm³)
  return { volume, volumeDm3, waste, dese };
}

function KuturView({ kuturHistory, onKuturSave, onKuturDelete, showToast }) {
  const C = useTheme();
  const [cap,       setCap]       = useState('');
  const [boy,       setBoy]       = useState('');
  const [adet,      setAdet]      = useState('');
  const [items,     setItems]     = useState([]);
  const [shakeForm, setShakeForm] = useState(false);

  const capN  = parseFloat(cap)  || 0;
  const boyN  = parseFloat(boy)  || 0;
  const adetN = parseFloat(adet) || 0;
  const allFilled = capN > 0 && boyN > 0 && adetN > 0;

  const preview     = allFilled ? calcKuturItem(capN, boyN, adetN) : null;
  const totalVolume = items.reduce((s, i) => s + i.volume, 0);
  const totalDese   = items.reduce((s, i) => s + i.dese,   0);

  const triggerShake = () => { setShakeForm(true); setTimeout(() => setShakeForm(false), 450); };

  const handleAdd = () => {
    if (!allFilled) { triggerShake(); return; }
    const calc = calcKuturItem(capN, boyN, adetN);
    setItems(prev => [{ id: uid(), diameter: capN, length: boyN, quantity: adetN, ...calc }, ...prev]);
    setCap(''); setBoy(''); setAdet('');
  };

  const handleSaveList = () => {
    if (items.length === 0) { showToast('Listede tomruk yok!', 'error'); return; }
    onKuturSave({
      id: uid(), date: new Date().toISOString(),
      items: [...items],
      totalVolume: parseFloat(totalVolume.toFixed(3)),
      totalDese:   parseFloat(totalDese.toFixed(2)),
    });
    setItems([]);
    setCap(''); setBoy(''); setAdet('');
    showToast('Kutur hesabı kaydedildi!', 'success');
  };

  return (
    <div className="flex flex-col gap-5 pb-36">
      <div className="pt-5 px-1">
        <h1 className="text-2xl font-black" style={{ color: C.textDark, fontFamily: "'Arvo', serif" }}>Kutur Hesapla</h1>
        <p className="text-sm mt-1" style={{ color: C.textLight }}>Tomruk hacim ve kalas verimi</p>
      </div>

      {/* ── Input form ── */}
      <Card>
        <SectionLabel>Tomruk Ölçüsü</SectionLabel>
        <div className={`flex flex-col gap-3.5 ${shakeForm ? 'shake' : ''}`}>
          <NumericInput id="ktr-cap"  label="Kutur (Çap)" value={cap}  onChange={setCap}  unit="cm" />
          <div className="grid grid-cols-2 gap-3">
            <NumericInput id="ktr-boy"  label="Boy"  value={boy}  onChange={setBoy}  unit="m" />
            <NumericInput id="ktr-adet" label="Adet" value={adet} onChange={setAdet} unit="ad" />
          </div>

          {preview && (
            <div className="rounded-xl px-4 py-3 slide-in flex items-center justify-between"
              style={{ backgroundColor: C.amberPale, border: `1.5px solid ${C.amber}30` }}>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.textMed }}>Ön İzleme</span>
                <span className="text-sm font-black" style={{ color: C.amber }}>{preview.volumeDm3.toFixed(2)} dm³</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold" style={{ color: C.textMed }}>%25 zayiat düşüldü</span>
                <span className="text-sm font-black" style={{ color: C.amber }}>{preview.dese.toFixed(2)} dm³ dese</span>
              </div>
            </div>
          )}

          <button id="btn-ktr-add" onClick={handleAdd}
            className="w-full flex items-center justify-center gap-2.5 rounded-xl font-bold text-lg btn-modern mt-1"
            style={{
              backgroundColor: C.headerBg, color: C.headerText,
              padding: '15px 20px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
            }}>
            <IconPlus /> Listeye Ekle
          </button>
        </div>
      </Card>

      {/* ── Item list ── */}
      {items.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <SectionLabel style={{ marginBottom: 0 }}>Tomruk Listesi — {items.length} kalem</SectionLabel>
            <button onClick={() => setItems([])}
              className="text-xs font-bold px-3 py-1.5 rounded-lg btn-subtle"
              style={{ backgroundColor: `${C.red}12`, color: C.red }}>Temizle</button>
          </div>
          <div className="flex flex-col gap-3">
            {items.map((item, idx) => (
              <div key={item.id} className="rounded-xl p-3.5 flex flex-col gap-2.5 slide-up"
                style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm flex-shrink-0"
                    style={{ backgroundColor: C.tagBg, color: C.tagText }}>#{items.length - idx}</div>
                  <div className="flex-1">
                    <p className="font-bold text-base" style={{ color: C.textDark }}>
                      ⌀{item.diameter} cm × {item.length} m
                      <span className="ml-2 font-semibold text-sm" style={{ color: C.textMed }}>× {item.quantity} ad</span>
                    </p>
                  </div>
                  <button onClick={() => setItems(p => p.filter(i => i.id !== item.id))}
                    className="w-9 h-9 flex items-center justify-center rounded-lg btn-subtle flex-shrink-0"
                    style={{ backgroundColor: `${C.red}12`, color: C.red }} aria-label="Sil">
                    <IconTrash />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg px-2 py-2 flex flex-col items-center gap-0.5"
                    style={{ backgroundColor: `${C.green}0c`, border: `1px solid ${C.green}25` }}>
                    <span className="text-xs font-bold uppercase" style={{ color: C.green }}>Hacim</span>
                    <span className="font-black text-sm text-center" style={{ color: C.textDark }}>{item.volume.toFixed(3)}</span>
                    <span className="text-xs" style={{ color: C.textLight }}>m³</span>
                  </div>
                  <div className="rounded-lg px-2 py-2 flex flex-col items-center gap-0.5"
                    style={{ backgroundColor: C.amberPale, border: `1px solid ${C.amber}25` }}>
                    <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.amber }}>Zayiat</span>
                    <span className="font-black text-sm text-center" style={{ color: C.textDark }}>%25</span>
                    <span className="text-xs" style={{ color: C.textLight }}>-{(item.waste ?? item.volume * 1000 * 0.25).toFixed(2)} dm³</span>
                  </div>
                  <div className="rounded-lg px-2 py-2 flex flex-col items-center gap-0.5"
                    style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
                    <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.textMed }}>Dese</span>
                    <span className="font-black text-sm text-center" style={{ color: C.textDark }}>{item.dese.toFixed(2)}</span>
                    <span className="text-xs" style={{ color: C.textLight }}>dm³</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* ── Summary + Save ── */}
      {items.length > 0 && (
        <Card className="slide-up">
          <SectionLabel>Genel Özet</SectionLabel>
          <div className="rounded-2xl px-5 py-4 flex items-center justify-between mb-3 price-hero"
            style={{ background: `linear-gradient(135deg, ${C.green} 0%, ${C.greenLight} 100%)`, boxShadow: `0 6px 24px ${C.green}45` }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white opacity-70">Toplam Tomruk Hacmi</p>
              <p className="text-3xl font-black text-white mt-1">{totalVolume.toFixed(3)}</p>
            </div>
            <span className="text-xl font-black text-white opacity-75">m³</span>
          </div>
          <div className="rounded-xl px-4 py-4 flex items-center justify-between mb-4"
            style={{ backgroundColor: C.amberPale, border: `1.5px solid ${C.amber}30` }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed }}>Toplam Tahmini Kalas Desesi</p>
              <p className="text-3xl font-black mt-0.5" style={{ color: C.amber }}>{totalDese.toFixed(2)}</p>
              <p className="text-xs mt-0.5" style={{ color: C.textLight }}>%25 zayiat düşülmüş net verim</p>
            </div>
            <span className="text-xl font-black" style={{ color: C.textLight }}>dm³</span>
          </div>
          <button id="btn-ktr-save" onClick={handleSaveList}
            className="w-full flex items-center justify-center gap-3 rounded-2xl font-black text-xl text-white btn-modern"
            style={{ backgroundColor: C.green, padding: '18px 24px', boxShadow: `0 6px 24px ${C.green}50` }}>
            <IconSave /> Kaydet
          </button>
        </Card>
      )}

      {/* ── Kutur Geçmişi — always rendered at bottom ── */}
      {kuturHistory.length > 0 && (
        <Card>
          <SectionLabel>Kutur Geçmişi</SectionLabel>
          <div className="flex flex-col gap-2.5">
            {[...kuturHistory].reverse().map(rec => (
              <div key={rec.id} className="rounded-xl p-3.5 flex items-start gap-3 slide-up"
                style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold" style={{ color: C.textLight }}>{fmtDate(rec.date)}</p>
                  <p className="font-bold text-base mt-0.5" style={{ color: C.textDark }}>
                    {rec.items.length} kalem &nbsp;·&nbsp;
                    <span style={{ color: C.green }}>{(rec.totalVolume || 0).toFixed(3)} m³</span>
                    &nbsp;·&nbsp;
                    <span style={{ color: C.amber }}>{(rec.totalDese || 0).toFixed(2)} dm³</span>
                  </p>
                </div>
                <button onClick={() => onKuturDelete(rec.id)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg flex-shrink-0 btn-subtle"
                  style={{ backgroundColor: `${C.red}12`, color: C.red }}>
                  <IconTrash />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  HISTORY VIEW  — Pending / Completed sections
// ═══════════════════════════════════════════════════════════════════════════════

const IconCheckCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>
);

function OrderCard({ order, onDelete, onComplete, onTogglePaid, showToast }) {
  const C = useTheme();
  const [expanded,   setExpanded]   = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const isPending = (order.status ?? 'pending') === 'pending';
  const isPaid    = order.isPaid ?? false;

  const handleDelete = () => {
    if (confirmDel) {
      onDelete(order.id);
      showToast('Sipariş silindi.', 'info');
    } else {
      setConfirmDel(true);
      setTimeout(() => setConfirmDel(false), 3200);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden card-elevated slide-up"
      style={{
        backgroundColor: C.card,
        backgroundImage: C.useGrain ? WOOD_CARD_GRAIN : 'none',
        border: `1px solid ${isPending ? C.border : C.green + '50'}`,
        opacity: isPending ? 1 : 0.88,
      }}>

      <button id={`order-card-${order.id}`} onClick={() => setExpanded(p => !p)}
        className="w-full flex items-center gap-3 p-4 text-left active:opacity-80 transition-opacity">
        <div className="flex-shrink-0 rounded-xl flex items-center justify-center"
          style={{
            minWidth: 52, minHeight: 52,
            backgroundColor: isPending ? C.cardAlt : `${C.green}10`,
            border: `1.5px solid ${isPending ? C.border : C.green + '30'}`,
          }}>
          {isPending
            ? <span style={{ fontSize: '1.5rem' }}>🪵</span>
            : <span style={{ color: C.green, fontSize: '1.5rem' }}>✅</span>}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-black text-lg leading-tight" style={{ color: C.textDark }}>
            {order.customer.name} {order.customer.surname}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
            {!isPending && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ backgroundColor: `${C.green}15`, color: C.green }}>Tamamlandı</span>
            )}
            {/* Payment badge */}
            <span onClick={(e) => { e.stopPropagation(); onTogglePaid(order.id); }}
              className="text-xs font-bold px-2 py-0.5 rounded-md cursor-pointer btn-subtle"
              style={{ backgroundColor: isPaid ? `${C.green}15` : `${C.amber}15`, color: isPaid ? C.green : C.amber }}
              title="Tahsilat durumunu değiştir">
              {isPaid ? 'Alındı' : 'Alınacak'}
            </span>
            {/* Date */}
            <p className="text-xs" style={{ color: C.textLight }}>{fmtDate(order.date)}</p>
          </div>
        </div>
        <div className="flex-shrink-0 text-right mr-1">
          {/* Paid: faded + strikethrough. Unpaid: accent amber. */}
          {isPaid ? (
            <p className="font-black text-lg line-through" style={{ color: C.textFaint, opacity: 0.5 }}>
              {fmtPrice(order.totalPrice)} TL
            </p>
          ) : (
            <p className="font-black text-lg" style={{ color: C.amber }}>
              {fmtPrice(order.totalPrice)} TL
            </p>
          )}
          <p className="text-xs" style={{ color: C.textLight }}>{order.totalVolume.toFixed(1)} dm³</p>
        </div>
        <span style={{
          color: C.textFaint,
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: expanded ? 'rotate(180deg)' : 'none',
        }}>
          <IconChevronDown />
        </span>
      </button>

      {expanded && (
        <div className="flex flex-col gap-3 px-4 pb-4 fade-in" style={{ borderTop: `1px solid ${C.border}` }}>
          {/* Customer */}
          <div className="rounded-xl p-3.5 mt-3 flex flex-col gap-1" style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
            <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: C.textMed }}>Müşteri</p>
            <p className="font-bold text-base" style={{ color: C.textDark }}>{order.customer.name} {order.customer.surname}</p>
            {order.customer.phone && (
              <a href={`tel:${order.customer.phone.replace(/\s/g, '')}`}
                className="text-sm flex items-center gap-1.5 mt-0.5" style={{ color: C.green }}>
                <IconPhone />{order.customer.phone}
              </a>
            )}
            {/* Payment status row */}
            <div className="flex items-center gap-3 mt-2.5 pt-2.5 cursor-pointer btn-subtle rounded-lg px-1 py-1"
              style={{ borderTop: `1px dashed ${C.border}50` }}
              onClick={(e) => { e.stopPropagation(); onTogglePaid(order.id); }}
              title="Tahsilat durumunu değiştir">
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.textMed }}>Tahsilat:</span>
              
              {/* Visual Toggle Switch */}
              <button
                className="relative w-12 h-6 rounded-full toggle-track pointer-events-none flex-shrink-0"
                style={{ backgroundColor: isPaid ? C.green : C.border }}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white toggle-thumb"
                  style={{ left: isPaid ? '1.625rem' : '0.125rem' }}
                />
              </button>

              <span className="text-sm font-black" style={{ color: isPaid ? C.green : C.amber }}>
                {isPaid ? 'Alındı' : 'Alınacak'}
              </span>
            </div>
          </div>
          {/* Items */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.textMed }}>Ürünler ({order.items.length} kalem)</p>
            {order.items.map((item, idx) => (
              <div key={idx} className="rounded-xl px-3.5 py-3 flex items-center gap-3" style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
                <PlankIcon />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-base" style={{ color: C.textDark }}>
                    {item.thickness}×{item.width}
                    <span className="font-normal text-sm" style={{ color: C.textLight }}> cm</span>
                    <span className="mx-1" style={{ color: C.textFaint }}>×</span>
                    {item.length}<span className="font-normal text-sm" style={{ color: C.textLight }}> m</span>
                    <span className="ml-2 font-semibold text-sm" style={{ color: C.textMed }}>× {item.quantity} ad</span>
                  </p>
                </div>
                <p className="font-black text-base flex-shrink-0" style={{ color: C.amber }}>
                  {item.volume.toFixed(1)} <span className="text-xs font-normal" style={{ color: C.textLight }}>dm³</span>
                </p>
              </div>
            ))}
          </div>
          {/* Totals */}
          <div className="rounded-xl p-3.5 flex flex-col gap-2.5" style={{ backgroundColor: C.cardAlt, border: `1px solid ${C.border}` }}>
            <div className="flex justify-between text-sm">
              <span style={{ color: C.textLight }}>Birim Fiyat</span>
              <span className="font-bold" style={{ color: C.textDark }}>{order.birimFiyat ?? order.multiplier ?? '-'} TL/m³</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: C.textLight }}>Toplam Hacim</span>
              <span className="font-bold" style={{ color: C.textDark }}>{order.totalVolume.toFixed(1)} dm³</span>
            </div>
            <div className="divider-gradient" style={{ '--divider-color': C.border }} />
            <div className="flex justify-between">
              <span className="font-bold text-base" style={{ color: isPaid ? C.green : C.amber }}>Toplam Tutar</span>
              <span className="font-black text-lg" style={{ color: isPaid ? C.green : C.amber }}>{fmtPrice(order.totalPrice)} TL</span>
            </div>
          </div>

          {/* Action buttons row */}
          <div className={`grid gap-2.5 ${isPending ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {isPending && (
              <button id={`btn-complete-${order.id}`} onClick={() => onComplete(order.id)}
                className="py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 btn-modern text-white"
                style={{ backgroundColor: C.green, boxShadow: `0 4px 14px ${C.green}40` }}>
                <IconCheckCircle /> Tamamla
              </button>
            )}
            <button id={`btn-delete-${order.id}`} onClick={handleDelete}
              className="py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 btn-modern"
              style={{
                backgroundColor: confirmDel ? C.red : `${C.red}10`,
                color: confirmDel ? '#fff' : C.red,
                boxShadow: confirmDel ? `0 4px 14px ${C.red}40` : 'none',
              }}>
              <IconTrash />
              {confirmDel ? 'Onaylamak için tekrar dokun' : 'Siparişi Sil'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HistoryView({ orders, onDelete, onComplete, onTogglePaid, showToast }) {
  const C = useTheme();

  const pending   = orders.filter(o => (o.status ?? 'pending') === 'pending');
  const completed = orders.filter(o => o.status === 'completed');

  const SectionDivider = ({ emoji, label, count, accent }) => (
    <div className="flex items-center gap-3 mt-3 mb-2">
      <span style={{ fontSize: '1.3rem' }}>{emoji}</span>
      <span className="font-black text-base" style={{ color: accent }}>{label}</span>
      <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: `${accent}15`, color: accent }}>{count}</span>
      <div className="flex-1 divider-gradient" style={{ '--divider-color': accent + '40' }} />
    </div>
  );

  return (
    <div className="flex flex-col gap-3 pb-36">
      <div className="pt-5 px-1 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-black" style={{ color: C.textDark, fontFamily: "'Arvo', serif" }}>Sipariş Geçmişi</h1>
          <p className="text-sm mt-1" style={{ color: C.textLight }}>
            {pending.length} bekleyen · {completed.length} tamamlanan
          </p>
        </div>
        {orders.length > 0 && (
          <span className="text-xs font-bold px-3.5 py-1.5 rounded-full" style={{
            backgroundColor: C.tagBg, color: C.tagText,
            boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
          }}>
            {orders.length} toplam
          </span>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-5">
          <div className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ backgroundColor: C.card, border: `2px solid ${C.border}`, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
            <span style={{ fontSize: '2.8rem' }}>📋</span>
          </div>
          <p className="text-lg font-semibold text-center" style={{ color: C.textLight }}>
            Henüz kayıtlı sipariş yok.<br />Yeni Sipariş ekleyin.
          </p>
        </div>
      ) : (
        <>
          <SectionDivider emoji="⏳" label="Bekleyen İşler" count={pending.length} accent={C.amber} />
          {pending.length === 0 ? (
            <div className="rounded-2xl flex items-center justify-center py-8"
              style={{ backgroundColor: C.card, backgroundImage: C.useGrain ? WOOD_CARD_GRAIN : 'none', border: `1.5px dashed ${C.border}` }}>
              <p className="font-semibold text-base" style={{ color: C.textLight }}>Bekleyen iş bulunmuyor.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {[...pending].reverse().map(order => (
                <OrderCard key={order.id} order={order} onDelete={onDelete} onComplete={onComplete} onTogglePaid={onTogglePaid} showToast={showToast} />
              ))}
            </div>
          )}

          {completed.length > 0 && (
            <>
              <SectionDivider emoji="✅" label="Tamamlanan İşler" count={completed.length} accent={C.green} />
              <div className="flex flex-col gap-3">
                {[...completed].reverse().map(order => (
                  <OrderCard key={order.id} order={order} onDelete={onDelete} onComplete={onComplete} onTogglePaid={onTogglePaid} showToast={showToast} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  BOTTOM NAVIGATION  — 3 tabs, frosted glass
// ═══════════════════════════════════════════════════════════════════════════════

const TABS = [
  { id: 'new',     label: 'Sipariş', Icon: IconTabOrder   },
  { id: 'kutur',   label: 'Kutur',   Icon: IconTabKutur   },
  { id: 'history', label: 'Geçmiş',  Icon: IconTabHistory },
];

function BottomNav({ activeTab, onTabChange }) {
  const C = useTheme();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 nav-frosted"
      style={{
        backgroundColor: `${C.navBg}f0`,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 -2px 24px rgba(0,0,0,0.3)',
      }}>
      <div className="max-w-lg mx-auto flex items-stretch">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button key={id} id={`nav-tab-${id}`} onClick={() => onTabChange(id)}
              className="relative flex-1 flex flex-col items-center justify-center gap-1.5 py-3 nav-item"
              style={{ color: isActive ? C.navActive : C.navInactive }}>
              {isActive && <span className="tab-indicator" />}
              <span style={{
                transform: isActive ? 'scale(1.12)' : 'scale(1)',
                transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}>
                <Icon />
              </span>
              <span className="text-xs font-bold" style={{
                opacity: isActive ? 1 : 0.7,
                transition: 'opacity 0.2s ease',
              }}>{label}</span>
            </button>
          );
        })}
      </div>
      <div style={{ height: 'env(safe-area-inset-bottom, 0px)', backgroundColor: C.navBg }} />
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SPLASH SCREEN
// ═══════════════════════════════════════════════════════════════════════════════

const IconSpokedWheel = ({ className = '' }) => {
  const C = useTheme();
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="35" stroke={C.headerText} strokeWidth="8"/>
      <circle cx="50" cy="50" r="10" stroke={C.headerText} strokeWidth="6"/>
      <g stroke={C.headerText} strokeWidth="5" strokeLinecap="round">
        <line x1="50" y1="15" x2="50" y2="40"/>
        <line x1="50" y1="60" x2="50" y2="85"/>
        <line x1="15" y1="50" x2="40" y2="50"/>
        <line x1="60" y1="50" x2="85" y2="50"/>
        <line x1="57.07" y1="57.07" x2="74.75" y2="74.75"/>
        <line x1="42.93" y1="42.93" x2="25.25" y2="25.25"/>
        <line x1="42.93" y1="57.07" x2="25.25" y2="74.75"/>
        <line x1="57.07" y1="42.93" x2="74.75" y2="25.25"/>
      </g>
    </svg>
  );
};

function SplashScreen({ fading }) {
  const C = useTheme();
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: C.headerBg,
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div className="mb-8 flex items-center justify-center" style={{ opacity: 0.5 }}>
        <IconSpokedWheel className="w-24 h-24 animate-spin" />
      </div>

      <div className="splash-in text-center px-6">
        <p style={{ fontFamily: "'Arvo', Georgia, serif", color: C.headerText, fontSize: 'clamp(1.6rem, 6vw, 2.2rem)', fontWeight: 900, letterSpacing: '0.12em', lineHeight: 1.15 }}>
          TEKİN
        </p>
        <p style={{ fontFamily: "'Arvo', Georgia, serif", color: C.headerText, fontSize: 'clamp(1.6rem, 6vw, 2.2rem)', fontWeight: 900, letterSpacing: '0.12em', lineHeight: 1.15 }}>
          KERESTECİLİK
        </p>
      </div>

      <p className="splash-in-sub mt-4" style={{ color: C.headerSub, fontSize: '0.68rem', letterSpacing: '0.35em', fontWeight: 600 }}>
        KALİTELİ · GÜVENİLİR
      </p>

      <div className="flex gap-2.5 mt-10">
        {[0, 1, 2].map(i => (
          <span key={i} className="splash-dot" style={{ backgroundColor: C.headerSub, animationDelay: `${i * 0.22}s` }} />
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════

export default function App() {
  const [activeTab,    setActiveTab]    = useState('new');
  const [orders,       setOrders]       = useState(() => fromStorage(ORDERS_KEY, []));
  const [kuturHistory, setKuturHistory] = useState(() => fromStorage(KUTUR_KEY, []));
  const [birimFiyat,   setBirimFiyat]   = useState(() => fromStorage(BIRIM_FIYAT_KEY, '5000'));
  const [themeId,      setThemeId]      = useState(() => fromStorage(THEME_KEY, 'wood'));
  const [toast,        setToast]        = useState(null);
  const [showSplash,   setShowSplash]   = useState(true);
  const [splashFading, setSplashFading] = useState(false);

  const activeTheme = THEMES[themeId] ?? THEMES.wood;

  // Splash timing
  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashFading(true), 2000);
    const hideTimer = setTimeout(() => setShowSplash(false),  2700);
    return () => { clearTimeout(fadeTimer); clearTimeout(hideTimer); };
  }, []);

  // Sync body background on theme change
  useEffect(() => {
    const body = document.body;
    if (themeId === 'wood') {
      body.style.backgroundImage = WOOD_BODY_BG_IMAGE;
      body.style.backgroundColor = '#d9b87a';
    } else {
      body.style.backgroundImage = 'none';
      body.style.backgroundColor = activeTheme.pageBg;
    }
  }, [themeId, activeTheme.pageBg]);

  const handleThemeChange = useCallback(id => {
    setThemeId(id); toStorage(THEME_KEY, id);
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: uid() });
  }, []);

  // Birim fiyat (TL/m³) — persisted
  const handleBirimFiyatChange = useCallback(val => {
    setBirimFiyat(val); toStorage(BIRIM_FIYAT_KEY, val);
  }, []);

  // Orders
  const handleSaveOrder = useCallback(order => {
    setOrders(prev => {
      const next = [...prev, order];
      toStorage(ORDERS_KEY, next);
      return next;
    });
    showToast(`${order.customer.name} ${order.customer.surname} – sipariş kaydedildi!`, 'success');
    setActiveTab('history');
  }, [showToast]);

  const handleDeleteOrder = useCallback(id => {
    setOrders(prev => {
      const next = prev.filter(o => o.id !== id);
      toStorage(ORDERS_KEY, next);
      return next;
    });
  }, []);

  const handleCompleteOrder = useCallback(id => {
    setOrders(prev => {
      const next = prev.map(o => o.id === id ? { ...o, status: 'completed' } : o);
      toStorage(ORDERS_KEY, next);
      return next;
    });
    showToast('Sipariş tamamlandı ve arşive taşındı! ✓', 'success');
  }, [showToast]);

  const handleTogglePaid = useCallback(id => {
    setOrders(prev => {
      const next = prev.map(o => o.id === id ? { ...o, isPaid: !(o.isPaid ?? false) } : o);
      toStorage(ORDERS_KEY, next);
      return next;
    });
    showToast('Tahsilat durumu güncellendi.', 'success');
  }, [showToast]);

  // Kutur history
  const handleKuturSave = useCallback(record => {
    setKuturHistory(prev => {
      const next = [record, ...prev];
      toStorage(KUTUR_KEY, next);
      return next;
    });
  }, []);

  const handleKuturDelete = useCallback(id => {
    setKuturHistory(prev => {
      const next = prev.filter(r => r.id !== id);
      toStorage(KUTUR_KEY, next);
      return next;
    });
    showToast('Kayıt silindi.', 'info');
  }, [showToast]);

  return (
    <ThemeCtx.Provider value={activeTheme}>
      {showSplash && <SplashScreen fading={splashFading} />}
      <div style={{ minHeight: '100dvh' }}>
        {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        <BrandHeader themeId={themeId} onThemeChange={handleThemeChange} />
        <main className="max-w-lg mx-auto px-4">
          {activeTab === 'new'     && <NewOrderView onSave={handleSaveOrder} showToast={showToast} birimFiyat={birimFiyat} onBirimFiyatChange={handleBirimFiyatChange} />}
          {activeTab === 'kutur'   && <KuturView kuturHistory={kuturHistory} onKuturSave={handleKuturSave} onKuturDelete={handleKuturDelete} showToast={showToast} />}
          {activeTab === 'history' && <HistoryView orders={orders} onDelete={handleDeleteOrder} onComplete={handleCompleteOrder} onTogglePaid={handleTogglePaid} showToast={showToast} />}
        </main>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </ThemeCtx.Provider>
  );
}
