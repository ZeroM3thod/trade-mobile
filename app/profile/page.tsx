"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck, BellRing, ChevronRight, CircleHelp, FileText, Gift,
  Landmark, Languages, LogOut, ScrollText, ShieldCheck, SlidersHorizontal, UserRound,
} from "lucide-react";
import { AppShell, PageSkeleton } from "@/components/AppShell";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { Switch } from "@/components/motion/switch";
import { CopyButton } from "@/components/motion/copy-button";
import { OTPInput } from "@/components/motion/otp-input";
import { AnimatedBadge } from "@/components/motion/animated-badge";
import { useStore, fmtMoney, type Duration } from "@/lib/store";

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfileInner />
    </Suspense>
  );
}

type SheetId =
  | null | "kyc" | "security" | "personal" | "payments" | "trading"
  | "notifications" | "app" | "help" | "legal" | "logout" | "refer";

const MEMBER_SINCE = "March 2025";
const USER_ID = "TX-88412-JD";

function ProfileInner() {
  const s = useStore();
  const params = useSearchParams();
  const [sheet, setSheet] = useState<SheetId>(null);
  const [period, setPeriod] = useState<"7d" | "30d" | "all">("30d");

  /* deep links: ?sheet=kyc | security */
  useEffect(() => {
    const sh = params.get("sheet");
    if (sh && ["kyc", "security"].includes(sh)) {
      setSheet(sh as SheetId);
      window.history.replaceState(null, "", "/profile");
    }
  }, [params]);

  /* trading statistics — active account only */
  const stats = useMemo(() => {
    const cutoff = period === "all" ? 0 : Date.now() - (period === "7d" ? 7 : 30) * 24 * 3600_000;
    const trades = s.settledTrades.filter((t) => t.expiresAt >= cutoff);
    const wins = trades.filter((t) => t.status === "won").length;
    const net = trades.reduce((sum, t) => sum + (t.profit ?? 0), 0);
    const volume = trades.reduce((sum, t) => sum + t.stake, 0);
    const avgStake = trades.length ? volume / trades.length : 0;
    const byAsset: Record<string, number> = {};
    trades.forEach((t) => (byAsset[t.assetId] = (byAsset[t.assetId] ?? 0) + 1));
    const favourite = Object.entries(byAsset).sort((a, b) => b[1] - a[1])[0]?.[0];
    const durWin = (d: Duration) => {
      const list = trades.filter((t) => Math.round((t.expiresAt - t.openedAt) / 60000) === d);
      const w = list.filter((t) => t.status === "won").length;
      return list.length ? { rate: Math.round((w / list.length) * 100), n: list.length } : { rate: 0, n: 0 };
    };
    return {
      count: trades.length,
      winRate: trades.length ? Math.round((wins / trades.length) * 100) : 0,
      net,
      volume,
      avgStake,
      favourite: s.assets.find((a) => a.id === favourite)?.symbol ?? "—",
      dur5: durWin(5), dur10: durWin(10), dur20: durWin(20),
    };
  }, [s.settledTrades, s.assets, period]);

  const hide = s.balanceHidden;
  const m = (v: number) => (hide ? "••••" : `$${fmtMoney(Math.abs(v))}`);

  const kycBadge = s.settings.kycVerified
    ? { status: "success" as const, label: "Verified" }
    : { status: "warning" as const, label: "Not verified" };

  const MENU: { id: SheetId; label: string; icon: React.ReactNode; hint?: string; warn?: boolean }[] = [    { id: "personal", label: "Personal information", icon: <UserRound size={16} className="text-volt" />, hint: "Name, DOB, country, phone, email" },
    { id: "kyc", label: "Identity verification (KYC)", icon: <BadgeCheck size={16} className="text-volt" />, hint: s.settings.kycVerified ? "Verified" : "Required for withdrawals" },
    { id: "payments", label: "Payment methods", icon: <Landmark size={16} className="text-volt" />, hint: "3 saved destinations" },
    { id: "refer", label: "Referral program", icon: <Gift size={16} className="text-volt" />, hint: `${s.referral.users.length} friends · ${m(s.referral.lifetimeEarned)} earned` },
    { id: "security", label: "Account security", icon: <ShieldCheck size={16} className="text-volt" />, hint: s.settings.twofaEnabled ? "2FA enabled" : "2FA is off", warn: !s.settings.twofaEnabled },
    { id: "trading", label: "Trading settings", icon: <SlidersHorizontal size={16} className="text-volt" />, hint: "Defaults, confirmation, sound" },
    { id: "notifications", label: "Notifications", icon: <BellRing size={16} className="text-volt" />, hint: "Trade results, money, promos" },
    { id: "app", label: "App settings", icon: <Languages size={16} className="text-volt" />, hint: "Language, theme, currency" },
    { id: "help", label: "Help & support", icon: <CircleHelp size={16} className="text-volt" />, hint: "FAQ, live chat" },
    { id: "legal", label: "Legal", icon: <ScrollText size={16} className="text-volt" />, hint: "Terms, privacy, risk disclosure" },
  ];

  return (
    <AppShell active={4} headerSubtitle="Profile">
      {s.ready ? null : <PageSkeleton rows={8} />}
      {s.ready && (
      <>
      {/* 1 — Profile header */}
      <div className="px-5">
        <div className="rounded-[22px] bg-olive-card border border-cream/8 p-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5a6b4a] to-[#2a3a20] ring-2 ring-volt flex items-center justify-center text-cream text-[16px] font-bold shrink-0">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[17px] font-bold text-text-primary">Jayed Hasan</span>
                <AnimatedBadge status={kycBadge.status} size="sm">{kycBadge.label}</AnimatedBadge>
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[11px] text-text-muted tabular-nums">ID {USER_ID}</span>
                <CopyButton value={USER_ID} aria-label="Copy user ID" showLabel={false} className="text-text-dim hover:text-volt" />
              </div>
              <div className="text-[10px] text-text-dim">Member since {MEMBER_SINCE} · {s.accountId === "demo" ? "Demo" : "Real"} account active</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2 — Trading statistics card */}
      <div className="px-5 mt-4">
        <div className="rounded-[22px] bg-olive-card border border-cream/8 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-bold text-text-primary">Trading statistics</h2>
            <div className="flex rounded-full border border-border overflow-hidden">
              {(["7d", "30d", "all"] as const).map((p) => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-2.5 py-1 text-[10px] font-semibold ${period === p ? "bg-volt text-text-dark" : "text-text-dim"}`}>
                  {p === "all" ? "All" : p === "7d" ? "7D" : "30D"}
                </button>
              ))}
            </div>
          </div>

          {stats.count === 0 ? (
            <div className="py-4 text-center">
              <p className="text-[12px] text-text-muted">No settled trades in this period</p>
              <Link href="/stock" className="mt-2 inline-flex rounded-full bg-volt text-text-dark text-[12px] font-bold px-4 py-2">Start trading</Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-2 text-center">
                <Stat v={String(stats.count)} l="Trades" />
                <Stat v={`${stats.winRate}%`} l="Win rate" />
                <Stat v={hide ? "••" : `${stats.net >= 0 ? "+" : "−"}$${m(stats.net)}`} l="Net P/L" tone={stats.net >= 0 ? "text-volt" : "text-red-loss"} />
                <Stat v={hide ? "••" : `$${m(stats.volume)}`} l="Volume" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <Stat v={stats.favourite} l="Favourite" small />
                <Stat v={hide ? "••" : `$${fmtMoney(stats.avgStake, 0)}`} l="Avg stake" small />
                <Stat v={s.accountId === "demo" ? "Demo" : "Real"} l="Account" small />
              </div>
              {/* result split per duration */}
              <div className="mt-3 rounded-2xl bg-olive-bg/50 p-3">
                <div className="text-[10px] text-text-muted mb-2">Win rate by duration</div>
                {([stats.dur5, stats.dur10, stats.dur20] as const).map((d, i) => (
                  <div key={i} className="flex items-center gap-2 py-1">
                    <span className="text-[10px] text-text-muted w-10">{[5, 10, 20][i]} min</span>
                    <div className="flex-1 h-1.5 rounded-full bg-olive-card overflow-hidden">
                      <div className="h-full rounded-full bg-volt" style={{ width: `${d.rate}%` }} />
                    </div>
                    <span className="text-[10px] text-text-primary tabular-nums w-16 text-right">{d.rate}% · {d.n} trades</span>
                  </div>
                ))}
              </div>
              <Link href="/stock?tab=history" className="mt-3 block text-center rounded-2xl bg-olive-card2 border border-border text-text-primary text-[13px] font-semibold py-2.5">
                Open trade history ›
              </Link>
            </>
          )}
        </div>
      </div>

      {/* 3 — Menu list */}
      <div className="px-5 mt-4 mb-6">
        <div className="rounded-[18px] bg-olive-card border border-cream/8 divide-y divide-border/40 overflow-hidden">
          {MENU.map((item) =>
            item.id === "refer" ? (
              <Link key={item.id} href="/refer" className="flex items-center gap-3 px-4 py-3.5 active:bg-olive-card2">
                <div className="w-8 h-8 rounded-full bg-olive-bg/60 flex items-center justify-center shrink-0">{item.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-text-primary">{item.label}</div>
                  {item.hint && <div className="text-[10px] text-text-muted truncate">{item.hint}</div>}
                </div>
                <ChevronRight size={14} className="text-text-dim shrink-0" />
              </Link>
            ) : (
              <button key={item.id} onClick={() => setSheet(item.id)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-olive-card2">
                <div className="w-8 h-8 rounded-full bg-olive-bg/60 flex items-center justify-center shrink-0">{item.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-text-primary flex items-center gap-2">
                    {item.label}
                    {item.warn && <span className="w-2 h-2 rounded-full bg-red-loss animate-pulse" />}
                  </div>
                  {item.hint && <div className="text-[10px] text-text-muted truncate">{item.hint}</div>}
                </div>
                <ChevronRight size={14} className="text-text-dim shrink-0" />
              </button>
            ),
          )}
        </div>

        <button onClick={() => setSheet("logout")} className="mt-4 w-full rounded-2xl bg-olive-card border border-red-loss/30 text-red-loss py-3.5 flex items-center justify-center gap-2 text-[14px] font-semibold">
          <LogOut size={15} /> Log out
        </button>
        <p className="mt-3 text-center text-[10px] text-text-dim">TradeX v1.0 · Fixed-time trading · 18+ only</p>
      </div>
      </>
      )}
      <Sheets sheet={sheet} setSheet={setSheet} />
    </AppShell>
  );
}

function Stat({ v, l, tone, small }: { v: string; l: string; tone?: string; small?: boolean }) {
  return (
    <div>
      <div className={`${small ? "text-[13px]" : "text-[16px]"} font-bold tabular-nums ${tone ?? "text-text-primary"}`}>{v}</div>
      <div className="text-[9px] text-text-muted">{l}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* All profile sheets                                                  */
/* ------------------------------------------------------------------ */

function Sheets({ sheet, setSheet }: { sheet: SheetId; setSheet: (s: SheetId) => void }) {
  const s = useStore();
  const close = () => setSheet(null);
  const set = s.updateSettings;

  const [otp, setOtp] = useState("");
  const [otpStatus, setOtpStatus] = useState<"idle" | "error" | "success">("idle");

  return (
    <>
      {/* Personal information */}
      <BottomSheet open={sheet === "personal"} onOpenChange={(v) => !v && close()} snapPoints={[0.8]} title="Personal information">
        <div className="px-1 space-y-2">
          <PRow label="Full name" value="Jayed Hasan" locked={s.settings.kycVerified} note={s.settings.kycVerified ? "Locked after KYC" : undefined} />
          <PRow label="Date of birth" value="1996-04-18" locked={s.settings.kycVerified} note={s.settings.kycVerified ? "Locked after KYC" : undefined} />
          <PRow label="Country" value="Bangladesh" />
          <PRow label="Phone" value="+880 1***442" action="Change" note="Changing requires an OTP" onAction={() => { s.showToast("OTP sent to your phone (demo)", "info"); }} />
          <PRow label="Email" value="j***@gmail.com" action="Change" note="Changing requires an OTP" onAction={() => { s.showToast("OTP sent to your email (demo)", "info"); }} />
          {otpStatus !== "idle" && (
            <div className="pt-2">
              <OTPInput
                length={6}
                value={otp}
                mask
                onChange={(v) => { setOtp(v); setOtpStatus("idle"); }}
                onComplete={() => setOtpStatus("success")}
                status={otpStatus}
                successMessage="Contact updated (demo)"
                errorMessage="Wrong code"
              />
            </div>
          )}
        </div>
      </BottomSheet>

      {/* KYC */}
      <BottomSheet open={sheet === "kyc"} onOpenChange={(v) => !v && close()} snapPoints={[0.8]} title="Identity verification (KYC)">
        <div className="px-1">
          {s.settings.kycVerified ? (
            <div className="text-center py-6">
              <BadgeCheck size={34} className="text-volt mx-auto" />
              <p className="mt-2 text-[15px] font-bold text-text-primary">Verified</p>
              <p className="mt-1 text-[12px] text-text-muted">Your identity is confirmed. Withdrawals are unlocked.</p>
            </div>
          ) : (
            <>
              <p className="text-[12px] text-text-muted mb-3">
                Upload both sides of a government ID and a short selfie video. Verification usually completes within 24 hours. Required for withdrawals.
              </p>
              {[
                { t: "ID — front side", d: "Photo or PDF, max 8 MB" },
                { t: "ID — back side", d: "Photo or PDF, max 8 MB" },
                { t: "Selfie", d: "Hold your ID next to your face" },
              ].map((f) => (
                <button key={f.t} onClick={() => s.showToast(`${f.t} — picker opens here (demo)`, "info")}
                  className="w-full flex items-center gap-3 rounded-2xl border border-dashed border-border bg-olive-card/60 px-4 py-3.5 mb-2 text-left">
                  <FileText size={16} className="text-volt shrink-0" />
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-text-primary">{f.t}</div>
                    <div className="text-[10px] text-text-muted">{f.d}</div>
                  </div>
                  <ChevronRight size={14} className="text-text-dim" />
                </button>
              ))}
              <button
                onClick={() => { set({ kycVerified: true }); s.showToast("KYC submitted — verified (demo)", "success"); }}
                className="mt-2 w-full rounded-2xl bg-volt text-text-dark py-3.5 text-[14px] font-semibold"
              >
                Submit for verification
              </button>
            </>
          )}
        </div>
      </BottomSheet>

      {/* Payment methods */}
      <BottomSheet open={sheet === "payments"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Payment methods" description="Withdrawal destinations">
        <div className="px-1 space-y-2">
          {["bKash · 01***442", "Nagad · 01***773", "City Bank ****8841"].map((p) => (
            <div key={p} className="flex items-center gap-3 rounded-2xl border border-border bg-olive-card/60 px-4 py-3.5">
              <Landmark size={16} className="text-volt shrink-0" />
              <span className="flex-1 text-[13px] font-semibold text-text-primary">{p}</span>
              <button
                onClick={() => s.showToast(p.startsWith("bKash") ? "Default destination" : "Set as default in the real flow (demo)", "info")}
                className="text-[11px] font-bold text-volt"
              >
                Default
              </button>
              <button onClick={() => s.showToast("Removal requires 2FA (demo)", "info")} className="text-[11px] font-bold text-red-loss">
                Remove
              </button>
            </div>
          ))}
          <button onClick={() => s.showToast("Adding a destination requires 2FA (demo)", "info")} className="w-full rounded-2xl bg-volt/15 border border-volt/30 text-volt py-3 text-[13px] font-bold">
            + Add destination
          </button>
          <p className="text-[10px] text-text-dim">Adding or removing destinations requires a 2FA confirmation.</p>
        </div>
      </BottomSheet>

      {/* Account security */}
      <BottomSheet open={sheet === "security"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Account security">
        <div className="px-1">
          {!s.settings.twofaEnabled && (
            <div className="mb-3 flex items-center gap-2 rounded-2xl bg-red-loss/10 border border-red-loss/30 px-4 py-3">
              <span className="w-2 h-2 rounded-full bg-red-loss animate-pulse" />
              <span className="text-[12px] text-red-loss font-semibold">Two-factor authentication is off — withdrawals stay locked.</span>
            </div>
          )}
          <div className="rounded-2xl border border-border bg-olive-card/60 divide-y divide-border/40">
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-text-primary">Two-factor authentication (2FA)</div>
                <div className="text-[10px] text-text-muted">OTP app codes for withdrawals & sensitive changes</div>
              </div>
              <Switch
                checked={s.settings.twofaEnabled}
                sound
                onCheckedChange={(v) => { set({ twofaEnabled: v }); s.showToast(v ? "2FA enabled (demo)" : "2FA disabled", v ? "success" : "error"); }}
                ariaLabel="Two factor authentication"
              />
            </div>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-text-primary">Login alerts</div>
                <div className="text-[10px] text-text-muted">Always on — new device sign-ins email you</div>
              </div>
              <span className="text-[11px] font-bold text-volt">On</span>
            </div>
          </div>
          <p className="mt-3 text-[10px] text-text-dim">A 24-hour withdrawal lock applies after any password or 2FA change.</p>
        </div>
      </BottomSheet>

      {/* Trading settings */}
      <BottomSheet open={sheet === "trading"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Trading settings">
        <div className="px-1">
          <p className="text-[11px] text-text-muted mb-2">Default amount</p>
          <div className="flex gap-2 mb-4">
            {[5, 10, 25, 50].map((v) => (
              <button key={v} onClick={() => set({ defaultAmount: v })}
                className={`flex-1 rounded-full py-2 text-[12px] font-bold border ${s.settings.defaultAmount === v ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                ${v}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-text-muted mb-2">Default duration</p>
          <div className="flex gap-2 mb-4">
            {([5, 10, 20] as Duration[]).map((d) => (
              <button key={d} onClick={() => set({ defaultDuration: d })}
                className={`flex-1 rounded-full py-2 text-[12px] font-bold border ${s.settings.defaultDuration === d ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                {d} min
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-olive-card/60 divide-y divide-border/40">
            <ToggleRow
              label="Trade confirmation"
              hint="Ask before placing every trade"
              checked={s.settings.tradeConfirmation}
              onChange={(v) => set({ tradeConfirmation: v })}
            />
            <ToggleRow
              label="Sound on settle"
              hint="Play a chime when a trade settles"
              checked={s.settings.soundOnSettle}
              onChange={(v) => set({ soundOnSettle: v })}
              sound
            />
          </div>
        </div>
      </BottomSheet>

      {/* Notifications */}
      <BottomSheet open={sheet === "notifications"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Notifications">
        <div className="px-1 rounded-2xl border border-border bg-olive-card/60 divide-y divide-border/40">
          <ToggleRow label="Trade results" hint="Won, lost and draw updates" checked={s.settings.notifyTradeResults} onChange={(v) => set({ notifyTradeResults: v })} sound />
          <ToggleRow label="Deposits & withdrawals" hint="Money in and out" checked={s.settings.notifyMoney} onChange={(v) => set({ notifyMoney: v })} sound />
          <ToggleRow label="Referral earnings" hint="Commissions credited" checked={s.settings.notifyReferral} onChange={(v) => set({ notifyReferral: v })} sound />
          <ToggleRow label="Promotions" hint="Offers and campaigns" checked={s.settings.notifyPromotions} onChange={(v) => set({ notifyPromotions: v })} sound />
          <div className="flex items-center gap-3 px-4 py-3.5">
            <div className="flex-1">
              <div className="text-[13px] font-semibold text-text-primary">Security alerts</div>
              <div className="text-[10px] text-text-muted">New logins, password and 2FA changes</div>
            </div>
            <span className="text-[11px] font-bold text-volt">Always on</span>
          </div>
        </div>
      </BottomSheet>

      {/* App settings */}
      <BottomSheet open={sheet === "app"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="App settings">
        <div className="px-1 space-y-3">
          <div>
            <p className="text-[11px] text-text-muted mb-2">Language</p>
            <div className="flex gap-2">
              {[{ id: "en", label: "English" }, { id: "bn", label: "বাংলা" }].map((l) => (
                <button key={l.id} onClick={() => { set({ language: l.id as "en" | "bn" }); s.showToast(l.id === "bn" ? "বাংলা ভাষা নির্বাচিত (demo)" : "Language set to English", "success"); }}
                  className={`flex-1 rounded-2xl py-2.5 text-[13px] font-bold border ${s.settings.language === l.id ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] text-text-muted mb-2">Theme</p>
            <div className="flex gap-2">
              {(["light", "dark", "system"] as const).map((t) => (
                <button key={t} onClick={() => set({ theme: t })}
                  className={`flex-1 rounded-2xl py-2.5 text-[12px] font-bold border capitalize ${s.settings.theme === t ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                  {t}
                </button>
              ))}
            </div>
            {s.settings.theme !== "dark" && <p className="mt-1.5 text-[10px] text-text-dim">This demo ships with the dark olive theme; light renders as dark for now.</p>}
          </div>
          <div>
            <p className="text-[11px] text-text-muted mb-2">Currency display</p>
            <div className="flex gap-2">
              {["USD", "BDT"].map((c) => (
                <button key={c} onClick={() => s.showToast(`Balances show in ${c} (demo)`, "info")}
                  className={`flex-1 rounded-2xl py-2.5 text-[12px] font-bold border ${c === "USD" ? "bg-volt text-text-dark border-volt" : "bg-olive-card text-text-muted border-border"}`}>
                  {c === "USD" ? "$ USD" : "৳ BDT"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </BottomSheet>

      {/* Help & support */}
      <BottomSheet open={sheet === "help"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Help & support">
        <div className="px-1 space-y-2">
          {[
            { t: "FAQ", d: "Top questions about trades, payouts and limits" },
            { t: "How fixed-time trading works", d: "Entry, expiry, payout and draw rules explained" },
            { t: "Contact support", d: "Reply within a few hours, any day" },
            { t: "Live chat", d: "Typical wait under 2 minutes" },
          ].map((f) => (
            <button key={f.t} onClick={() => s.showToast(`${f.t} opens here (demo)`, "info")}
              className="w-full flex items-center gap-3 rounded-2xl border border-border bg-olive-card/60 px-4 py-3.5 text-left">
              <CircleHelp size={16} className="text-volt shrink-0" />
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-text-primary">{f.t}</div>
                <div className="text-[10px] text-text-muted">{f.d}</div>
              </div>
              <ChevronRight size={14} className="text-text-dim" />
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Legal */}
      <BottomSheet open={sheet === "legal"} onOpenChange={(v) => !v && close()} snapPoints={[0.72]} title="Legal">
        <div className="px-1 space-y-2">
          {[
            { t: "Terms of service", d: "Effective March 2025" },
            { t: "Privacy policy", d: "How your data is stored and used" },
            { t: "Risk disclosure", d: "Fixed-time trading can lose your full stake" },
          ].map((f) => (
            <button key={f.t} onClick={() => s.showToast(`${f.t} opens here (demo)`, "info")}
              className="w-full flex items-center gap-3 rounded-2xl border border-border bg-olive-card/60 px-4 py-3.5 text-left">
              <ScrollText size={16} className="text-volt shrink-0" />
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-text-primary">{f.t}</div>
                <div className="text-[10px] text-text-muted">{f.d}</div>
              </div>
              <ChevronRight size={14} className="text-text-dim" />
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Logout */}
      <BottomSheet open={sheet === "logout"} onOpenChange={(v) => !v && close()} snapPoints={[0.55]} title="Log out">
        <div className="px-1 text-center py-2">
          <LogOut size={30} className="text-red-loss mx-auto" />
          <p className="mt-3 text-[15px] font-bold text-text-primary">Log out of TradeX?</p>
          <p className="mt-1 text-[12px] text-text-muted">Open Demo trades keep running and settle on schedule.</p>
          <button onClick={() => { close(); s.showToast("Logged out (demo) — see you soon!", "info"); }}
            className="mt-4 w-full rounded-2xl bg-red-loss text-white py-3.5 text-[14px] font-bold">
            Log out
          </button>
          <button onClick={close} className="mt-2 w-full rounded-2xl bg-olive-card/60 border border-border text-text-muted py-3 text-[13px] font-medium">
            Stay signed in
          </button>
        </div>
      </BottomSheet>
    </>
  );
}

function PRow({ label, value, action, note, onAction, locked }: {
  label: string; value: string; action?: string; note?: string; onAction?: () => void; locked?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-olive-card/60 px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-text-muted">{label}</span>
        {action && !locked && (
          <button onClick={onAction} className="text-[11px] font-bold text-volt">{action}</button>
        )}
        {locked && <span className="text-[10px] font-semibold text-text-dim">🔒 Locked</span>}
      </div>
      <div className="text-[14px] font-semibold text-text-primary">{value}</div>
      {note && <div className="mt-0.5 text-[10px] text-text-dim">{note}</div>}
    </div>
  );
}

function ToggleRow({ label, hint, checked, onChange, sound }: {
  label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void; sound?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="flex-1">
        <div className="text-[13px] font-semibold text-text-primary">{label}</div>
        {hint && <div className="text-[10px] text-text-muted">{hint}</div>}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} sound={sound} ariaLabel={label} />
    </div>
  );
}
