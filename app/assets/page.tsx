"use client";

import { PhoneFrame, StatusBar, HomeIndicator, BottomNav } from "@/components/PhoneShell";
import { Sparkline } from "@/components/Charts";

export default function AssetsPage() {
  return (
    <PhoneFrame>
      <div className="absolute inset-0 flex flex-col bg-olive-bg overflow-hidden">
        <StatusBar />

        {/* Header: back / search / wallet */}
        <div className="flex items-center justify-between px-7 pt-3">
          <a href="/" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </a>
          <div className="flex gap-2.5">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7"/>
                <path d="M21 21l-4.3-4.3"/>
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="6" width="18" height="13" rx="2"/>
                <path d="M3 10h18M8 15h2"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Balance block */}
        <div className="px-7 pt-4 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-full bg-cream/15 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" fill="#C9F53A" opacity="0.25"/>
                  <circle cx="12" cy="12" r="6" fill="none" stroke="#C9F53A" strokeWidth="2"/>
                  <path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke="#232B18" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-[12px] text-text-muted font-medium">Portfolio Balance</span>
            </div>
            <div className="text-[36px] leading-none font-bold text-text-primary tabular-nums tracking-tight">
              $18,908.00
            </div>
          </div>
          {/* November dropdown */}
          <button className="bg-volt text-text-dark rounded-full pl-3 pr-2 py-1.5 flex items-center gap-1.5 text-[12px] font-semibold mt-2">
            November
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        {/* Action panel */}
        <div className="px-5 mt-5">
          <div className="bg-olive-card2 rounded-[18px] py-4 flex items-center">
            <ActionButton
              label="Buy / Sell"
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1F4EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9"/>
                  <path d="M8 12h8M12 8v8"/>
                </svg>
              }
            />
            <Divider />
            <ActionButton
              label="Transfers"
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1F4EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12l7-7 7 7"/>
                </svg>
              }
            />
            <Divider />
            <ActionButton
              label="Exchange"
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1F4EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>
                </svg>
              }
            />
          </div>
        </div>

        {/* Your Assets header */}
        <div className="px-7 mt-5 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-text-primary">Your Assets</h2>
          <button className="text-[12px] text-text-muted font-medium">View all</button>
        </div>

        {/* Asset cards */}
        <div className="px-5 mt-3 flex flex-col gap-3 overflow-y-auto no-scrollbar pb-24">
          {/* AAPL — volt green card */}
          <AssetCard
            variant="volt"
            ticker="AAPL"
            shares="0.6789 shares"
            change="+4,56%"
            period="Per year"
            value="$149.66"
            profit="$66.20"
            logo={
              <div className="w-9 h-9 rounded-full bg-text-dark flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.05 12.04c-.03 3.07 2.5 4.27 2.52 4.28-.02.07-.4 1.37-1.32 2.71-.8 1.16-1.62 2.32-2.93 2.34-1.28.02-1.69-.75-3.15-.75-1.46 0-1.92.73-3.13.77-1.26.05-2.22-1.24-3.03-2.4-1.65-2.39-2.91-6.76-1.22-9.71.84-1.46 2.35-2.38 3.98-2.4 1.24-.02 2.41.83 3.16.83.75 0 2.17-1.03 3.65-.88.62.03 2.37.25 3.49 1.89-.09.06-2.08 1.22-2.06 3.62M14.63 7.6c.68-.83 1.14-1.97 1.01-3.12-.98.04-2.18.66-2.89 1.48-.63.73-1.19 1.9-1.04 3.02 1.1.08 2.23-.56 2.92-1.38"/>
                </svg>
              </div>
            }
          />

          {/* SBUX — cream card */}
          <AssetCard
            variant="cream"
            ticker="SBUX"
            shares="0.4567 shares"
            change="+8.88%"
            period="Per year"
            value="$562.00"
            profit="$88.80"
            logo={
              <div className="w-9 h-9 rounded-full bg-[#00704A] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                  <circle cx="12" cy="12" r="10" opacity="0.9"/>
                  <path d="M12 6c-2 0-3.5 1.5-3.5 3.5 0 1 .4 1.8 1 2.3-1 .5-1.7 1.4-1.7 2.5 0 1.6 1.5 3 3.5 3" stroke="#00704A" strokeWidth="1.4" fill="none"/>
                </svg>
              </div>
            }
          />
        </div>

        <BottomNav active={2} />
        <HomeIndicator />
      </div>
    </PhoneFrame>
  );
}

function Divider() {
  return <div className="w-px h-8 bg-cream/10" />;
}

function ActionButton({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <button className="flex-1 flex flex-col items-center gap-1.5">
      <div className="w-9 h-9 rounded-full bg-cream/8 border border-cream/10 flex items-center justify-center">
        {icon}
      </div>
      <span className="text-[11px] font-medium text-text-primary">{label}</span>
    </button>
  );
}

function AssetCard({
  variant,
  ticker,
  shares,
  change,
  period,
  value,
  profit,
  logo,
}: {
  variant: "volt" | "cream";
  ticker: string;
  shares: string;
  change: string;
  period: string;
  value: string;
  profit: string;
  logo: React.ReactNode;
}) {
  const cardBg = variant === "volt" ? "bg-volt" : "bg-cream";
  const textMain = variant === "volt" ? "text-text-dark" : "text-text-dark";
  const textSub = variant === "volt" ? "text-text-dark/70" : "text-text-dark/70";
  const labelColor = variant === "volt" ? "text-text-dark/60" : "text-text-dark/60";
  const sparkVariant = variant === "volt" ? "dark" : "light";

  return (
    <div className={`${cardBg} rounded-[18px] p-4`}>
      {/* header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {logo}
          <div className="leading-tight">
            <div className="text-[15px] font-bold text-text-dark">{ticker}</div>
            <div className="text-[11px] text-text-dark/70 tabular-nums">{shares}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[15px] font-bold text-text-dark tabular-nums">{change}</div>
          <div className="text-[10px] text-text-dark/60">{period}</div>
        </div>
      </div>

      {/* divider */}
      <div className="h-px bg-text-dark/10 my-3" />

      {/* value / profit row */}
      <div className="flex items-center justify-between">
        <div>
          <div className={`text-[10px] ${labelColor}`}>Portfolio value</div>
          <div className="text-[16px] font-bold text-text-dark tabular-nums">{value}</div>
        </div>
        <div className="text-right">
          <div className={`text-[10px] ${labelColor}`}>Profits</div>
          <div className="text-[16px] font-bold text-text-dark tabular-nums">{profit}</div>
        </div>
      </div>

      {/* mini sparkline */}
      <div className="mt-3">
        <Sparkline variant={sparkVariant} className="w-full h-8" />
      </div>
    </div>
  );
}
