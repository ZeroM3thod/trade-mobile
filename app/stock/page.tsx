"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Search, Star, TrendingDown, TrendingUp } from "lucide-react";
import { AppShell, PageSkeleton } from "@/components/AppShell";
import { TradeChart, type Timeframe } from "@/components/TradeChart";
import { TradeResultSheet } from "@/components/TradeResultSheet";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { AnimatedBadge } from "@/components/motion/animated-badge";
import { useStore, fmtMoney, fmtPrice, fmtCountdown, fmtTime, fmtDate, type Direction, type Duration, type Trade } from "@/lib/store";

export default function TradePage() {
  return (
    <Suspense fallback={null}>
      <TradeInner />
    </Suspense>
  );
}

const DURATIONS: Duration[] = [5, 10, 20];
const AMOUNT_CHIPS = [5, 10, 25, 50];

function TradeInner() {
  const s = useStore();
  const params = useSearchParams();
  const [assetId, setAssetId] = useState("BTCUSD");
  const [timeframe, setTimeframe] = useState<Timeframe>("5m");
  const [chartStyle, setChartStyle] = useState<"line" | "candles">("line");
  const [duration, setDuration] = useState<Duration>(s.settings.defaultDuration);
  const [amount, setAmount] = useState(s.settings.defaultAmount);
  const [tab, setTab] = useState<"form" | "open" | "history">("form");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState("");
  const [confirmDir, setConfirmDir] = useState<Direction | null>(null);
  const [resultTrade, setResultTrade] = useState<Trade | null>(null);
  const [now, setNow] = useState(Date.now());
  const formRef = useRef<HTMLDivElement>(null);

  /* tick every second for countdowns */
  useEffect(() => {
    const iv = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(iv);
  }, []);

  /* deep links: ?asset / ?tab / ?trade */
  useEffect(() => {
    const asset = params.get("asset");
    const tradeId = params.get("trade");
    const t = params.get("tab");
    if (asset) setAssetId(asset);
    if (tradeId) {
      const tr = s.trades.find((x) => x.id === tradeId);
      if (tr) {
        setAssetId(tr.assetId);
        if (tr.status === "open") setTab("open");
        else setResultTrade(tr);
      }
      window.history.replaceState(null, "", "/stock");
    } else if (t === "open" || t === "history") {
      setTab(t);
      window.history.replaceState(null, "", "/stock");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const asset = s.assets.find((a) => a.id === assetId)!;
  const assetOpenTrades = s.openTrades.filter((t) => t.assetId === assetId);
  const payoutProfit = amount * (asset.payout / 100);
  const hide = s.balanceHidden;
  const m = (v: number) => (hide ? "••••" : `$${fmtMoney(v)}`);

  /* validation */
  const minStake = 1;
  const maxStake = 1000;
  let amountError = "";
  if (amount < minStake) amountError = "Minimum is $1";
  else if (amount > maxStake) amountError = "Maximum is $1,000 per trade";
  else if (amount > s.available) amountError = "Insufficient balance";

  const disabledReason = !s.connected
    ? "Prices delayed — reconnecting"
    : !asset.marketOpen
      ? "Market closed"
      : amountError
        ? amount === 0
          ? "Enter an amount"
          : amountError
        : null;

  const history = s.settledTrades;
  const historyStats = useMemo(() => {
    const wins = history.filter((t) => t.status === "won").length;
    const net = history.reduce((sum, t) => sum + (t.profit ?? 0), 0);
    return { wins, net, count: history.length, winRate: history.length ? Math.round((wins / history.length) * 100) : 0 };
  }, [history]);
  const [resultFilter, setResultFilter] = useState<"all" | "won" | "lost" | "draw">("all");
  const filteredHistory = history.filter((t) => resultFilter === "all" || t.status === resultFilter);

  const place = (dir: Direction) => {
    const res = s.placeTrade({ assetId, direction: dir, stake: amount, duration });
    if (!res.ok) {
      s.showToast(res.reason ?? "Order rejected", "error");
      return;
    }
    s.showToast(`Trade placed · ${asset.symbol} ${dir === "up" ? "Up ▲" : "Down ▼"} ${m(amount)}`, "success");
    setTab("open");
  };

  const onUp = () => (s.settings.tradeConfirmation ? setConfirmDir("up") : place("up"));
  const onDown = () => (s.settings.tradeConfirmation ? setConfirmDir("down") : place("down"));

  const pickerAssets = s.assets.filter(
    (a) => a.symbol.toLowerCase().includes(pickerQuery.toLowerCase()) || a.name.toLowerCase().includes(pickerQuery.toLowerCase()),
  );

  const scrollToForm = () => {
    setTab("form");
    window.setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
  };

  if (!s.ready) {
    return (
      <AppShell active={2} headerSubtitle="Trade">
        <PageSkeleton rows={6} />
      </AppShell>
    );
  }

  return (
    <AppShell active={2} headerSubtitle="Trade">
      {/* 1 — Asset header (tap → picker) */}
      <button onClick={() => setPickerOpen(true)} className="w-full px-5">
        <div className="flex items-center gap-3 rounded-[18px] bg-olive-card border border-cream/8 px-4 py-3">
          <div className="w-9 h-9 rounded-full bg-volt/15 flex items-center justify-center text-[11px] font-bold text-volt shrink-0">
            {asset.symbol.split("/")[0].slice(0, 3)}
          </div>
          <div className="text-left min-w-0 flex-1">
            <div className="text-[14px] font-bold text-text-primary leading-tight">{asset.symbol}</div>
            <div className="text-[10px] text-text-muted truncate">{asset.name}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[15px] font-bold text-text-primary tabular-nums">{fmtPrice(s.priceOf(assetId))}</div>
            <div className={`text-[10px] font-medium tabular-nums ${asset.change24h >= 0 ? "text-volt" : "text-red-loss"}`}>
              {asset.change24h >= 0 ? "+" : ""}{asset.change24h.toFixed(2)}% 24h
            </div>
          </div>
          <div className="text-center shrink-0 rounded-full bg-volt/15 text-volt text-[12px] font-bold px-2.5 py-1.5 tabular-nums">
            {asset.payout}%
          </div>
          <ChevronDown size={15} className="text-text-dim shrink-0" />
        </div>
      </button>

      {/* chart controls */}
      <div className="px-5 mt-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          {(["1m", "5m", "15m"] as Timeframe[]).map((tf) => (
            <button key={tf} onClick={() => setTimeframe(tf)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold border ${timeframe === tf ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
              {tf}
            </button>
          ))}
        </div>
        <div className="flex rounded-full border border-border overflow-hidden">
          {(["line", "candles"] as const).map((st) => (
            <button key={st} onClick={() => setChartStyle(st)}
              className={`px-3 py-1 text-[11px] font-semibold capitalize ${chartStyle === st ? "bg-olive-card2 text-text-primary" : "text-text-dim"}`}>
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* 2 — Live chart */}
      <div className="mt-2">
        <TradeChart asset={asset} timeframe={timeframe} openTrades={assetOpenTrades} style={chartStyle} height={230} />
      </div>

      {/* 3+4+5 — Order form */}
      <div ref={formRef} className="px-5 mt-4">
        {/* duration */}
        <p className="text-[11px] text-text-muted mb-2">Duration</p>
        <div className="flex gap-2">
          {DURATIONS.map((d) => (
            <button key={d} onClick={() => setDuration(d)}
              className={`flex-1 rounded-2xl py-2.5 text-[13px] font-bold border ${duration === d ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
              {d} min
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-[10px] text-text-dim tabular-nums">Expires at {fmtTime(now + duration * 60000)}</p>

        {/* amount */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-[11px] text-text-muted">Amount</p>
          <p className="text-[11px] text-text-muted">Available {m(s.available)}</p>
        </div>
        <div className="mt-1.5 flex items-center gap-2 rounded-2xl bg-olive-card border border-border px-3 py-2.5">
          <button onClick={() => setAmount((a) => Math.max(minStake, +(a - 5).toFixed(2)))} className="w-9 h-9 rounded-full bg-olive-bg text-text-primary font-bold text-[16px]">−</button>
          <span className="flex-1 text-center text-[22px] font-bold text-text-primary tabular-nums">
            $<input
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value.replace(/[^0-9.]/g, "")) || 0)}
              inputMode="decimal"
              className="w-24 bg-transparent text-center outline-none tabular-nums"
              aria-label="Trade amount"
            />
          </span>
          <button onClick={() => setAmount((a) => Math.min(maxStake, +(a + 5).toFixed(2)))} className="w-9 h-9 rounded-full bg-olive-bg text-text-primary font-bold text-[16px]">+</button>
        </div>
        <div className="flex gap-2 mt-2">
          {AMOUNT_CHIPS.map((c) => (
            <button key={c} onClick={() => setAmount(c)} className={`flex-1 rounded-full py-1.5 text-[12px] font-semibold border ${amount === c ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
              ${c}
            </button>
          ))}
          <button onClick={() => setAmount(Math.min(maxStake, Math.floor(s.available)))} className={`flex-1 rounded-full py-1.5 text-[12px] font-semibold border ${amount === Math.min(maxStake, Math.floor(s.available)) ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
            Max
          </button>
        </div>
        {amountError && (
          <p className="mt-1.5 text-[11px] text-red-loss">
            {amountError}{" "}
            {amountError === "Insufficient balance" && <Link href="/assets?flow=deposit" className="underline">Deposit</Link>}
          </p>
        )}

        {/* 5 — payout summary */}
        <div className="mt-3 rounded-2xl bg-olive-card border border-cream/8 divide-y divide-border/40 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[12px] text-text-muted">Payout rate</span>
            <span className="text-[13px] font-bold text-volt tabular-nums">{asset.payout}%</span>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[12px] text-text-muted">Profit if won</span>
            <span className="text-[13px] font-bold text-volt tabular-nums">{hide ? "••" : `+$${fmtMoney(payoutProfit)}`}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[12px] text-text-muted">Total return</span>
            <span className="text-[13px] font-semibold text-text-primary tabular-nums">{hide ? "••" : `$${fmtMoney(amount + payoutProfit)}`}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[12px] text-text-muted">If lost</span>
            <span className="text-[12px] font-semibold text-red-loss tabular-nums">You lose {hide ? "••" : `$${fmtMoney(amount)}`}</span>
          </div>
        </div>

        {/* 6 — Up / Down */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={onUp}
            disabled={!!disabledReason}
            className="rounded-2xl bg-volt text-text-dark py-4 flex flex-col items-center gap-0.5 font-bold text-[16px] shadow-[0_8px_22px_-6px_rgba(201,245,58,0.55)] disabled:opacity-40 disabled:shadow-none"
          >
            <span className="flex items-center gap-1.5"><TrendingUp size={17} /> Up</span>
            <span className="text-[9px] font-semibold opacity-70">{disabledReason ?? "Buy · payout " + asset.payout + "%"}</span>
          </button>
          <button
            onClick={onDown}
            disabled={!!disabledReason}
            className="rounded-2xl bg-red-loss text-white py-4 flex flex-col items-center gap-0.5 font-bold text-[16px] shadow-[0_8px_22px_-6px_rgba(229,88,88,0.5)] disabled:opacity-40 disabled:shadow-none"
          >
            <span className="flex items-center gap-1.5"><TrendingDown size={17} /> Down</span>
            <span className="text-[9px] font-semibold opacity-70">{disabledReason ?? "Sell · payout " + asset.payout + "%"}</span>
          </button>
        </div>
        <p className="mt-2 text-[10px] text-text-dim text-center">
          Entry price locks at server tick. Win = stake + {asset.payout}% · Draw refunds stake.
        </p>
      </div>

      {/* 7+8 — Open / History tabs */}
      <div className="px-5 mt-5 mb-6">
        <div className="flex gap-2 mb-3">
          {(["open", "history"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t === "open" ? "open" : "history")}
              className={`flex-1 rounded-full py-2 text-[12px] font-bold border capitalize ${tab === t ? "bg-olive-card2 text-text-primary border-cream/20" : "bg-olive-card/60 text-text-dim border-transparent"}`}>
              {t === "open" ? `Open (${s.openTrades.length})` : "History"}
            </button>
          ))}
        </div>

        {tab === "open" && (
          s.openTrades.length === 0 ? (
            <div className="rounded-[18px] bg-olive-card border border-cream/8 px-4 py-8 text-center">
              <p className="text-[13px] text-text-muted">No open trades right now</p>
              <button onClick={scrollToForm} className="mt-3 rounded-full bg-volt text-text-dark text-[12px] font-bold px-5 py-2">Place a trade</button>
            </div>
          ) : (
            <div className="space-y-2">
              {s.openTrades.map((t) => {
                const a = s.assets.find((x) => x.id === t.assetId)!;
                const up = t.direction === "up";
                const live = s.priceOf(t.assetId);
                const winning = up ? live > t.entryPrice : live < t.entryPrice;
                const progress = Math.min(1, Math.max(0, (now - t.openedAt) / (t.expiresAt - t.openedAt)));
                return (
                  <button key={t.id} onClick={() => { setAssetId(t.assetId); setTab("form"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="w-full rounded-[18px] bg-olive-card border border-cream/8 px-4 py-3 text-left active:bg-olive-card2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-bold ${up ? "text-volt" : "text-red-loss"}`}>{up ? "▲" : "▼"}</span>
                      <span className="text-[13px] font-semibold text-text-primary">{a.symbol}</span>
                      <span className="text-[12px] text-text-muted tabular-nums">{m(t.stake)}</span>
                      <AnimatedBadge status={winning ? "success" : "danger"} size="sm" className="ml-auto">{winning ? "Winning" : "Losing"}</AnimatedBadge>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-text-muted tabular-nums">
                      <span>Entry {fmtPrice(t.entryPrice)}</span>
                      <span>Live {fmtPrice(live)}</span>
                      <span>{fmtCountdown(t.expiresAt - now)} left</span>
                    </div>
                    <div className="mt-1.5 h-1 rounded-full bg-olive-bg overflow-hidden">
                      <div className="h-full bg-volt" style={{ width: `${progress * 100}%` }} />
                    </div>
                    <div className="mt-1.5 text-[10px] text-text-dim tabular-nums">
                      Potential payout {hide ? "••" : `$${fmtMoney(t.stake * (1 + t.payoutPct / 100))}`} · expires {fmtTime(t.expiresAt)}
                    </div>
                  </button>
                );
              })}
            </div>
          )
        )}

        {tab === "history" && (
          <>
            {/* summary bar */}
            <div className="rounded-2xl bg-olive-card border border-cream/8 grid grid-cols-3 gap-1 p-3 text-center mb-3">
              <div>
                <div className="text-[16px] font-bold text-text-primary tabular-nums">{historyStats.count}</div>
                <div className="text-[9px] text-text-muted">Trades</div>
              </div>
              <div>
                <div className="text-[16px] font-bold text-text-primary tabular-nums">{historyStats.winRate}%</div>
                <div className="text-[9px] text-text-muted">Win rate</div>
              </div>
              <div>
                <div className={`text-[16px] font-bold tabular-nums ${historyStats.net >= 0 ? "text-volt" : "text-red-loss"}`}>
                  {hide ? "••" : `${historyStats.net >= 0 ? "+" : "−"}$${fmtMoney(Math.abs(historyStats.net))}`}
                </div>
                <div className="text-[9px] text-text-muted">Net P/L</div>
              </div>
            </div>

            {/* filters */}
            <div className="flex gap-2 mb-3">
              {(["all", "won", "lost", "draw"] as const).map((r) => (
                <button key={r} onClick={() => setResultFilter(r)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold border capitalize ${resultFilter === r ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                  {r}
                </button>
              ))}
            </div>

            {filteredHistory.length === 0 ? (
              <div className="rounded-[18px] bg-olive-card border border-cream/8 px-4 py-8 text-center">
                <p className="text-[13px] text-text-muted">No trades yet</p>
                <button onClick={scrollToForm} className="mt-3 rounded-full bg-volt text-text-dark text-[12px] font-bold px-5 py-2">Place your first trade</button>
              </div>
            ) : (
              <div className="rounded-[18px] bg-olive-card border border-cream/8 divide-y divide-border/40">
                {filteredHistory.slice(0, 20).map((t) => {
                  const a = s.assets.find((x) => x.id === t.assetId)!;
                  const up = t.direction === "up";
                  return (
                    <button key={t.id} onClick={() => setResultTrade(t)} className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-olive-card2">
                      <span className={`text-[12px] font-bold ${up ? "text-volt" : "text-red-loss"}`}>{up ? "▲" : "▼"}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-medium text-text-primary">{a.symbol} · {m(t.stake)}</div>
                        <div className="text-[10px] text-text-muted">{Math.round((t.expiresAt - t.openedAt) / 60000)} min · {fmtDate(t.expiresAt)}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className={`text-[12px] font-bold tabular-nums ${t.status === "won" ? "text-volt" : t.status === "draw" ? "text-cream" : "text-red-loss"}`}>
                          {t.status === "won" ? `+${hide ? "••" : fmtMoney(t.profit!)}` : t.status === "draw" ? "Refund" : `−${hide ? "••" : fmtMoney(t.stake)}`}
                        </div>
                        <div className="text-[10px] text-text-muted capitalize">{t.status}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Asset picker sheet */}
      <BottomSheet open={pickerOpen} onOpenChange={setPickerOpen} snapPoints={[0.8]} title="Select asset" description="Search or pick from your favourites">
        <div className="px-1">
          <div className="flex items-center gap-2 rounded-2xl bg-olive-card/60 border border-border px-3 py-2.5 mb-3">
            <Search size={15} className="text-text-dim" />
            <input
              value={pickerQuery}
              onChange={(e) => setPickerQuery(e.target.value)}
              placeholder="Search symbol or name"
              className="flex-1 bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-dim"
            />
          </div>
          <div className="space-y-1.5 max-h-[46vh] overflow-y-auto no-scrollbar">
            {pickerAssets.map((a) => (
              <button key={a.id} onClick={() => { setAssetId(a.id); setPickerOpen(false); }}
                className={`w-full flex items-center gap-3 rounded-2xl border px-4 py-3 text-left ${a.id === assetId ? "border-volt/50 bg-volt/10" : "border-border bg-olive-card/60"}`}>
                <div className="w-8 h-8 rounded-full bg-olive-bg/60 flex items-center justify-center text-[10px] font-bold text-text-primary shrink-0">
                  {a.symbol.split("/")[0].slice(0, 3)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-text-primary flex items-center gap-1.5">
                    {a.symbol} {a.favourite && <Star size={11} className="text-volt fill-volt" />}
                  </div>
                  <div className="text-[10px] text-text-muted truncate">{a.name}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[12px] font-semibold text-text-primary tabular-nums">{fmtPrice(s.priceOf(a.id))}</div>
                  <div className={`text-[10px] tabular-nums ${a.change24h >= 0 ? "text-volt" : "text-red-loss"}`}>{a.change24h >= 0 ? "+" : ""}{a.change24h.toFixed(2)}%</div>
                </div>
                <span className="rounded-full bg-volt/15 text-volt text-[10px] font-bold px-2 py-1 tabular-nums shrink-0">{a.payout}%</span>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      {/* Confirmation sheet */}
      <BottomSheet
        open={!!confirmDir}
        onOpenChange={(v) => !v && setConfirmDir(null)}
        snapPoints={[0.72]}
        title="Confirm trade"
        description="Payout locks at acceptance"
      >
        {confirmDir && (
          <div className="px-1">
            <div className={`rounded-2xl px-4 py-4 text-center mb-4 ${confirmDir === "up" ? "bg-volt/10 border border-volt/30" : "bg-red-loss/10 border border-red-loss/30"}`}>
              <div className={`text-[26px] font-bold ${confirmDir === "up" ? "text-volt" : "text-red-loss"}`}>
                {confirmDir === "up" ? "▲ UP" : "▼ DOWN"}
              </div>
              <div className="text-[11px] text-text-muted">{confirmDir === "up" ? "Wins if close is above entry" : "Wins if close is below entry"}</div>
            </div>
            <div className="rounded-2xl bg-olive-card/60 border border-cream/5 divide-y divide-border/40">
              <CRow k="Asset" v={`${asset.symbol} · ${asset.name}`} />
              <CRow k="Direction" v={confirmDir === "up" ? "Up (Buy)" : "Down (Sell)"} />
              <CRow k="Amount" v={m(amount)} />
              <CRow k="Duration" v={`${duration} min`} />
              <CRow k="Payout" v={`${asset.payout}%`} />
              <CRow k="Potential return" v={hide ? "••" : `$${fmtMoney(amount + payoutProfit)}`} />
              <CRow k="Expires at" v={fmtTime(now + duration * 60000)} />
            </div>
            <button
              onClick={() => { const d = confirmDir; setConfirmDir(null); place(d); }}
              className={`mt-4 w-full rounded-2xl py-3.5 text-[14px] font-bold ${confirmDir === "up" ? "bg-volt text-text-dark" : "bg-red-loss text-white"}`}
            >
              Confirm {confirmDir === "up" ? "Up" : "Down"} · {m(amount)}
            </button>
            <button onClick={() => setConfirmDir(null)} className="mt-2 w-full rounded-2xl bg-olive-card/60 border border-border text-text-muted py-3 text-[13px] font-medium">
              Cancel
            </button>
            <p className="mt-2 text-[10px] text-text-dim text-center">You can turn off confirmation in Profile › Trading settings.</p>
          </div>
        )}
      </BottomSheet>

      <TradeResultSheet trade={resultTrade} open={!!resultTrade} onOpenChange={(v) => !v && setResultTrade(null)} />
    </AppShell>
  );
}

function CRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5">
      <span className="text-[12px] text-text-muted">{k}</span>
      <span className="text-[12px] font-medium text-text-primary tabular-nums">{v}</span>
    </div>
  );
}
