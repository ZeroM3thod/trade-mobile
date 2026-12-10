"use client";

import { PhoneFrame, StatusBar, HomeIndicator } from "@/components/PhoneShell";
import { LineChart } from "@/components/Charts";

export default function StockDetailPage() {
  return (
    <PhoneFrame>
      <div className="absolute inset-0 flex flex-col bg-olive-bg overflow-hidden">
        <StatusBar />

        {/* Header: back / bookmark / share */}
        <div className="flex items-center justify-between px-7 pt-3">
          <a href="/" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </a>
          <div className="flex gap-2.5">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#232B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
                <path d="M16 6l-4-4-4 4M12 2v13"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Stock header */}
        <div className="px-7 pt-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-cream flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#232B18">
                <path d="M14.5 3.5c1 0 2 .3 2.8 1 .6.5 1 1.3 1 2.1v2.2c0 .8.3 1.4.8 1.9.4.4.6.9.6 1.5v6.5c0 1.2-1 2.2-2.2 2.2H6.5c-1.2 0-2.2-1-2.2-2.2v-12c0-1.4 1.1-2.5 2.5-2.5h7.7zm-2.6 13.2c1.4 0 2.6-.4 3.5-1.1.3-.3.5-.6.5-1 0-.2-.1-.3-.3-.3-.1 0-.3.1-.4.2-.2.2-.4.3-.6.4-.7.5-1.7.7-2.7.6-1.1-.1-1.9-.7-2.4-1.6 0-.1-.1-.2-.2-.2s-.3.1-.3.3c0 .3.2.6.4.9.6.9 1.7 1.5 3 1.6h.5zm-1.1-7.3c0 .4.3.7.7.7h2.8c.4 0 .7-.3.7-.7v-.2c0-.3-.2-.6-.5-.7-.4-.1-.8-.2-1.3-.2-.6 0-1.1.1-1.6.2-.3.1-.5.4-.5.7v.2z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[20px] font-bold text-text-primary">Amazon,Inc</div>
              <div className="text-[12px] text-text-muted">Multinational technology</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[22px] font-bold text-text-primary tabular-nums leading-none">$84,92</div>
            <div className="inline-flex items-center gap-1 mt-1 text-[11px] tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-volt" />
              <span className="text-volt font-semibold">+0.12%</span>
            </div>
          </div>
        </div>

        {/* Line chart */}
        <div className="mt-3">
          <LineChart />
        </div>

        {/* Time-range pills */}
        <div className="px-7 mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { l: "24H", active: true },
            { l: "7D", active: false },
            { l: "1M", active: false },
            { l: "3M", active: false },
            { l: "1Y", active: false },
            { l: "ALL", active: false },
          ].map((p) => (
            <button
              key={p.l}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                p.active ? "bg-volt text-text-dark" : "bg-olive-card text-text-muted"
              }`}
            >
              {p.l}
            </button>
          ))}
        </div>

        {/* Tab chips */}
        <div className="px-7 mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { l: "Overview", active: true },
            { l: "Statistics", active: false },
            { l: "History Data", active: false },
          ].map((t) => (
            <button
              key={t.l}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                t.active ? "bg-volt text-text-dark" : "bg-cream/90 text-text-dark"
              }`}
            >
              {t.l}
            </button>
          ))}
        </div>

        {/* Data rows */}
        <div className="px-7 mt-4 rounded-2xl bg-olive-card/60 divide-y divide-cream/5">
          <DataRow label="Previous Close" value="17.32" />
          <DataRow label="Open" value="16.80" />
          <DataRow label="Bid" value="16.61 x 1000" />
          <DataRow label="Ask" value="16.60 x 800" />
        </div>

        {/* Buy / Sell buttons */}
        <div className="px-7 mt-auto pb-8 flex gap-3">
          <button className="flex-1 bg-volt text-text-dark rounded-2xl py-3.5 flex items-center justify-center gap-2 font-semibold text-[15px] shadow-[0_6px_18px_-4px_rgba(201,245,58,0.4)]">
            Buy Amzn
          </button>
          <button className="flex-1 bg-cream text-text-dark rounded-2xl py-3.5 flex items-center justify-center gap-2 font-semibold text-[15px]">
            Sell Amzn
          </button>
        </div>

        <HomeIndicator />
      </div>
    </PhoneFrame>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 px-1">
      <span className="text-[13px] text-text-muted">{label}</span>
      <span className="text-[14px] font-semibold text-text-primary tabular-nums">{value}</span>
    </div>
  );
}
