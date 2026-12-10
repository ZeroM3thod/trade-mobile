"use client";

import { PhoneFrame, StatusBar, HomeIndicator, BottomNav } from "@/components/PhoneShell";
import { BarChart, Sparkline } from "@/components/Charts";

export default function HomePage() {
  return (
    <PhoneFrame>
      <div className="absolute inset-0 flex flex-col bg-olive-bg overflow-hidden">
        <StatusBar />

        {/* Header: avatar + bell */}
        <div className="flex items-center justify-between px-7 pt-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5a6b4a] to-[#2a3a20] ring-2 ring-cream/90 flex items-center justify-center text-cream text-sm font-semibold">
            JD
          </div>
          <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-28">

        {/* Balance block */}
        <div className="px-7 pt-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {/* coin icon */}
                <div className="w-6 h-6 rounded-full bg-cream/15 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9F53A">
                    <circle cx="12" cy="12" r="9" opacity="0.25"/>
                    <circle cx="12" cy="12" r="6" fill="none" stroke="#C9F53A" strokeWidth="2"/>
                    <path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke="#232B18" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="text-[12px] text-text-muted font-medium">Total Balance</span>
              </div>
              <div className="text-[36px] leading-none font-bold text-text-primary tabular-nums tracking-tight">
                $18,908.00
              </div>
            </div>
            {/* activity pulse */}
            <button className="w-9 h-9 rounded-full bg-olive-card border border-cream/10 flex items-center justify-center mt-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9F53A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </button>
          </div>

          {/* change badge */}
          <div className="inline-flex items-center gap-1.5 mt-3 bg-olive-card rounded-full pl-2 pr-3 py-1">
            <span className="w-2 h-2 rounded-full bg-volt" />
            <span className="text-[12px] font-semibold text-text-primary tabular-nums">4.78%</span>
            <span className="text-[12px] text-text-muted tabular-nums">(+0.20%)</span>
            <span className="text-[11px] text-text-muted">vs Last week</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="mt-4">
          <BarChart />
        </div>

        {/* Withdraw / Deposit buttons */}
        <div className="px-7 mt-5 flex gap-3">
          <button className="flex-1 bg-volt text-text-dark rounded-2xl py-3.5 flex items-center justify-center gap-2 font-semibold text-[15px] shadow-[0_6px_18px_-4px_rgba(201,245,58,0.4)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <path d="M8 12l3 3 5-5"/>
            </svg>
            Withdraw
          </button>
          <button className="flex-1 bg-cream text-text-dark rounded-2xl py-3.5 flex items-center justify-center gap-2 font-semibold text-[15px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v10M8 11l4-4 4 4"/>
            </svg>
            Deposit
          </button>
        </div>

        {/* Portfolio header */}
        <div className="px-7 mt-6 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-text-primary">Portfolio</h2>
          <button className="text-[12px] text-text-muted font-medium">View all</button>
        </div>

        {/* 2x2 card grid */}
        <div className="px-7 mt-3 grid grid-cols-2 gap-3">
          {/* Starbucks — light card */}
          <PortfolioCard
            variant="cream"
            ticker="Sbux"
            name="Starbucks"
            value="$98,30"
            change="1.78% (+0.11%)"
            up
            logo={
              <div className="w-7 h-7 rounded-full bg-[#00704A] flex items-center justify-center text-white font-bold text-[11px]">
                S
              </div>
            }
          />
          {/* Nike — dark card */}
          <PortfolioCard
            variant="dark"
            ticker="Nke"
            name="Nike, Inc."
            value="$103,05"
            change="-2.90 (-2.74%)"
            up={false}
            logo={
              <div className="w-7 h-7 rounded-full bg-cream flex items-center justify-center">
                <svg width="18" height="10" viewBox="0 0 18 10" fill="#232B18">
                  <path d="M0 8c4-1 7-3 10-5 1.5-1 3-2 5-2 .5 0 .8.3.8.7 0 .6-.5 1.3-1.4 2C12.5 6 8 8 0 8z"/>
                </svg>
              </div>
            }
          />
          {/* Spotify — dark card */}
          <PortfolioCard
            variant="dark"
            ticker="Spt"
            name="Spotify, Inc."
            value="$73,26"
            change="-1.48 (-1.98%)"
            up={false}
            logo={
              <div className="w-7 h-7 rounded-full bg-[#1DB954] flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.62.62 0 0 1-.86.21c-2.35-1.44-5.3-1.76-8.79-.96a.62.62 0 1 1-.28-1.22c3.8-.87 7.1-.5 9.72 1.11.3.18.39.57.21.86zm1.23-2.74a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.15-.56 11.23 1.33.36.22.48.7.26 1.07zm.1-2.85C14.83 8.9 9.4 8.72 6.3 9.65a.93.93 0 1 1-.54-1.79c3.56-1.08 9.56-.87 13.34 1.37a.93.93 0 1 1-.96 1.59z"/>
                </svg>
              </div>
            }
          />
          {/* Amazon — volt green card (highlighted) */}
          <PortfolioCard
            variant="volt"
            ticker="Amzn"
            name="Amazon,Inc"
            value="$84,92"
            change="2.88 (+0.12%)"
            up
            logo={
              <div className="w-7 h-7 rounded-full bg-text-dark flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
                  <path d="M14.5 3.5c1 0 2 .3 2.8 1 .6.5 1 1.3 1 2.1v2.2c0 .8.3 1.4.8 1.9.4.4.6.9.6 1.5v6.5c0 1.2-1 2.2-2.2 2.2H6.5c-1.2 0-2.2-1-2.2-2.2v-12c0-1.4 1.1-2.5 2.5-2.5h7.7zm-2.6 13.2c1.4 0 2.6-.4 3.5-1.1.3-.3.5-.6.5-1 0-.2-.1-.3-.3-.3-.1 0-.3.1-.4.2-.2.2-.4.3-.6.4-.7.5-1.7.7-2.7.6-1.1-.1-1.9-.7-2.4-1.6 0-.1-.1-.2-.2-.2s-.3.1-.3.3c0 .3.2.6.4.9.6.9 1.7 1.5 3 1.6h.5zm-1.1-7.3c0 .4.3.7.7.7h2.8c.4 0 .7-.3.7-.7v-.2c0-.3-.2-.6-.5-.7-.4-.1-.8-.2-1.3-.2-.6 0-1.1.1-1.6.2-.3.1-.5.4-.5.7v.2z" />
                </svg>
              </div>
            }
          />
        </div>

        </div>

        <BottomNav active={0} />
        <HomeIndicator />
      </div>
    </PhoneFrame>
  );
}

function PortfolioCard({
  variant,
  ticker,
  name,
  value,
  change,
  up,
  logo,
}: {
  variant: "cream" | "dark" | "volt";
  ticker: string;
  name: string;
  value: string;
  change: string;
  up: boolean;
  logo: React.ReactNode;
}) {
  const cardBg =
    variant === "cream" ? "bg-cream"
    : variant === "volt" ? "bg-volt"
    : "bg-olive-card border border-cream/5";
  const textMain = variant === "dark" ? "text-text-primary" : "text-text-dark";
  const textSub = variant === "dark" ? "text-text-muted" : "text-text-dark/70";
  const badgeBg = variant === "dark" ? "bg-olive-bg/60" : "bg-text-dark/10";
  const badgeText = variant === "dark" ? (up ? "text-volt" : "text-red-loss") : (up ? "text-[#3a7a00]" : "text-[#a33]");
  const sparkVariant = variant === "dark" ? "dark" : "light";

  return (
    <div className={`${cardBg} rounded-[18px] p-3 flex flex-col gap-2`}>
      <div className="flex items-center gap-2">
        {logo}
        <div className="leading-tight">
          <div className={`text-[12px] font-semibold ${textMain}`}>{ticker}</div>
          <div className={`text-[10px] ${textSub}`}>{name}</div>
        </div>
      </div>
      <div className={`text-[18px] font-bold tabular-nums ${textMain}`}>{value}</div>
      <div className="flex items-center justify-between">
        <span className={`text-[9px] px-2 py-0.5 rounded-full ${badgeBg} ${badgeText} tabular-nums font-medium`}>
          {up ? "▲" : "▼"} {change}
        </span>
        <Sparkline variant={sparkVariant} className="w-12 h-4" />
      </div>
    </div>
  );
}
