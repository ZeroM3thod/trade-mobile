"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * PhoneFrame — wraps page content in a mobile-phone shell with a status bar.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d0f0a] py-6 px-4">
      <div className="relative w-[390px] h-[844px] bg-[#1C1A24] rounded-[55px] p-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
        {/* Side buttons */}
        <div className="absolute -left-[3px] top-[120px] w-[3px] h-[32px] rounded-l bg-[#0f0d14]" />
        <div className="absolute -left-[3px] top-[180px] w-[3px] h-[60px] rounded-l bg-[#0f0d14]" />
        <div className="absolute -left-[3px] top-[260px] w-[3px] h-[60px] rounded-l bg-[#0f0d14]" />
        <div className="absolute -right-[3px] top-[200px] w-[3px] h-[100px] rounded-r bg-[#0f0d14]" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[42px] overflow-hidden bg-olive-bg">
          {/* Dynamic island */}
          <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-full z-50" />
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * StatusBar — iOS-style status bar (9:41, signal/wifi/battery).
 */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "text-[#232B18]" : "text-text-primary";
  return (
    <div className={`flex items-center justify-between px-7 pt-[14px] pb-1 text-[15px] font-semibold ${color}`}>
      <span className="tracking-tight">9:41</span>
      <div className="flex items-center gap-[6px]">
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2" width="3" height="10" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.5c2.1 0 4 .8 5.5 2.2.3.3.3.7 0 1l-.7.7c-.3.3-.7.3-1 0-1-.9-2.3-1.4-3.8-1.4s-2.8.5-3.8 1.4c-.3.3-.7.3-1 0L2.5 5.7c-.3-.3-.3-.7 0-1C4 3.3 5.9 2.5 8 2.5zm0 3c1.2 0 2.3.4 3.2 1.2.3.3.3.7 0 1l-.8.8c-.3.3-.6.3-.9 0-.4-.4-1-.6-1.5-.6s-1.1.2-1.5.6c-.3.3-.6.3-.9 0l-.8-.8c-.3-.3-.3-.7 0-1 .9-.8 2-1.2 3.2-1.2zm0 3c.5 0 1 .2 1.4.6.3.3.3.7 0 1L8.7 11.3c-.3.3-.8.3-1.1 0l-1-1.1c-.3-.3-.3-.7 0-1 .4-.4.9-.6 1.4-.6z"/>
        </svg>
        {/* battery */}
        <div className="flex items-center">
          <div className="w-[24px] h-[12px] rounded-[3px] border border-current/40 relative p-[1.5px]">
            <div className="absolute inset-[1.5px] right-[6px] bg-current rounded-[1px]" />
          </div>
          <div className="w-[1.5px] h-[4px] bg-current/40 rounded-r ml-[0.5px]" />
        </div>
      </div>
    </div>
  );
}

/**
 * HomeIndicator — bottom iOS home bar.
 */
export function HomeIndicator({ dark = false }: { dark?: boolean }) {
  return (
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[135px] h-[5px] rounded-full bg-current"
         style={{ color: dark ? "#232B18" : "#F1F4EB", opacity: dark ? 0.9 : 0.85 }} />
  );
}

/**
 * BottomNav — floating white pill nav with 5 icons.
 * active = 0..4
 */
export function BottomNav({ active = 0 }: { active?: number }) {
  const icons = [
    // home
    <svg key="home" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H4a1 1 0 0 1-1-1v-9.5z" fill="currentColor"/>
    </svg>,
    // document/list
    <svg key="doc" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/>
      <path d="M14 3v5h5M9 13h6M9 17h6"/>
    </svg>,
    // pie chart
    <svg key="pie" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 3a9 9 0 1 0 9 9h-9V3z" fill="currentColor"/>
      <path d="M14 3.2v6.8h6.8A9 9 0 0 0 14 3.2z" fill="currentColor" opacity="0.5"/>
    </svg>,
    // columns chart
    <svg key="cols" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="11" width="4" height="9" rx="1" fill="currentColor" stroke="none"/>
      <rect x="10" y="6" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>
      <rect x="17" y="13" width="4" height="7" rx="1" fill="currentColor" stroke="none"/>
    </svg>,
    // settings gear
    <svg key="gear" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>,
  ];

  const links = ["/", "/stock", "/assets", "/", "/"];

  return (
    <div className="absolute bottom-[28px] left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-2 bg-cream rounded-full px-2.5 py-2.5 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.4)]">
        {icons.map((icon, i) => {
          const isActive = i === active;
          const cls = isActive
            ? "w-10 h-10 rounded-full bg-olive-bg text-cream flex items-center justify-center"
            : "w-10 h-10 flex items-center justify-center text-[#3A442F]";
          if (i < 3) {
            return (
              <Link key={i} href={links[i]} className={cls}>
                {icon}
              </Link>
            );
          }
          return (
            <div key={i} className={cls}>{icon}</div>
          );
        })}
      </div>
    </div>
  );
}
