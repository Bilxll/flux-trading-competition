
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Trophy,
  ShieldCheck,
  Activity,
  ChartNoAxesCombined,
  Menu,
  X,
  Zap,
  Globe2,
  Clock3,
  Users,
} from "lucide-react";

const prizes = [
  { rank: "01", title: "CHAMPION", amount: "PKR 5,000,000", detail: "GRAND PRIZE" },
  { rank: "02", title: "RUNNER UP", amount: "PKR 2,500,000", detail: "SECOND PRIZE" },
  { rank: "03", title: "THIRD PLACE", amount: "PKR 1,000,000", detail: "THIRD PRIZE" },
];

const features = [
  {
    icon: Activity,
    title: "REAL MARKET MOVEMENT",
    text: "Trade using live market pricing in a simulated trading environment.",
  },
  {
    icon: ShieldCheck,
    title: "DEMO CAPITAL",
    text: "Every participant starts with $1,000 in virtual trading capital.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "PRO-LEVEL TERMINAL",
    text: "A custom multi-chart trading experience inspired by professional platforms.",
  },
  {
    icon: Trophy,
    title: "PERFORMANCE WINS",
    text: "Compete through your trading performance and climb the leaderboard.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="page-shell">
      <header className="flex items-center justify-between py-6 border-b border-white/10">
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ccff00] text-black flex items-center justify-center font-black text-xl">
            F
          </div>
          <div>
            <div className="font-bold tracking-[0.16em] text-sm">FLUX</div>
            <div className="font-mono text-[9px] tracking-[0.2em] text-white/40">
              TRADING COMPETITION
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest text-white/60">
          <a href="#competition" className="hover:text-[#ccff00]">COMPETITION</a>
          <a href="#prizes" className="hover:text-[#ccff00]">PRIZES</a>
          <a href="#how-it-works" className="hover:text-[#ccff00]">HOW IT WORKS</a>
          <a href="#markets" className="hover:text-[#ccff00]">MARKETS</a>
        </nav>

        <a href="#register" className="hidden md:flex btn btn-primary items-center gap-2">
          ENTER COMPETITION <ArrowUpRight size={15} />
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-5 py-6 border-b border-white/10 text-sm">
          <a href="#competition" onClick={() => setMenuOpen(false)}>COMPETITION</a>
          <a href="#prizes" onClick={() => setMenuOpen(false)}>PRIZES</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>HOW IT WORKS</a>
          <a href="#markets" onClick={() => setMenuOpen(false)}>MARKETS</a>
          <a href="#register" onClick={() => setMenuOpen(false)} className="text-[#ccff00]">ENTER COMPETITION ↗</a>
        </nav>
      )}

      <section className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center py-24 md:py-32">
        <div>
          <div className="eyebrow mb-7">
            <span className="inline-block w-2 h-2 rounded-full bg-[#ccff00] mr-2 animate-pulse" />
            THE NEXT GENERATION OF TRADING COMPETITION
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-[-0.07em]">
            TRADE.
            <br />
            COMPETE.
            <br />
            <span className="text-[#ccff00]">DOMINATE.</span>
          </h1>

          <p className="text-white/50 max-w-xl mt-8 text-base md:text-lg leading-8">
            One arena. One virtual account. Fifteen days to prove your trading
            skills and compete for life-changing prizes.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#register" className="btn btn-primary flex items-center gap-3">
              JOIN THE COMPETITION <ArrowUpRight size={17} />
            </a>
            <a href="#competition" className="btn btn-secondary">
              EXPLORE THE ARENA
            </a>
          </div>

          <div className="flex flex-wrap gap-8 mt-14">
            <div>
              <div className="text-2xl font-bold text-[#ccff00]">$1</div>
              <div className="font-mono text-[10px] text-white/40 tracking-widest mt-1">ENTRY FEE</div>
            </div>
            <div>
              <div className="text-2xl font-bold">15 DAYS</div>
              <div className="font-mono text-[10px] text-white/40 tracking-widest mt-1">COMPETITION</div>
            </div>
            <div>
              <div className="text-2xl font-bold">$1,000</div>
              <div className="font-mono text-[10px] text-white/40 tracking-widest mt-1">DEMO CAPITAL</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 bg-[#ccff00]/10 blur-[90px] rounded-full" />
          <div className="glass-card relative p-6 md:p-8">
            <div className="flex justify-between items-center mb-10">
              <div className="eyebrow">CHAMPIONSHIP OVERVIEW</div>
              <span className="text-[10px] font-mono text-[#ccff00]">FLUX / 001</span>
            </div>

            <div className="font-mono text-xs text-white/40 tracking-widest">TOTAL PRIZE POOL</div>
            <div className="text-4xl md:text-5xl font-bold tracking-tight mt-3">
              PKR 8.5M<span className="text-[#ccff00]">+</span>
            </div>
            <div className="text-xs text-white/40 mt-2">PLUS 10 FUNDED ACCOUNT AWARDS</div>

            <div className="h-px bg-white/10 my-8" />

            <div className="space-y-5">
              {prizes.map((prize) => (
                <div key={prize.rank} className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-xs text-[#ccff00]">{prize.rank}</div>
                    <div>
                      <div className="text-sm font-bold">{prize.title}</div>
                      <div className="font-mono text-[9px] text-white/35 mt-1">{prize.detail}</div>
                    </div>
                  </div>
                  <div className="font-mono text-sm md:text-base">{prize.amount}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-[#ccff00]/[0.07] border border-[#ccff00]/20 p-4 flex items-center gap-3">
              <Trophy className="text-[#ccff00]" size={20} />
              <div>
                <div className="text-sm font-bold">10 FUNDED ACCOUNTS</div>
                <div className="text-xs text-white/45 mt-1">$50,000 each for selected runner-ups</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="competition" className="section">
        <div className="eyebrow mb-4">01 / THE CHALLENGE</div>
        <div className="grid md:grid-cols-2 gap-10 items-end">
          <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.06em] leading-tight">
            THIS IS NOT
            <br />
            JUST ANOTHER
            <br />
            <span className="text-[#ccff00]">TRADING GAME.</span>
          </h2>
          <p className="text-white/50 leading-8 max-w-lg">
            FLUX is a demo trading championship built to test your strategy,
            discipline and decision-making. Compete in a simulated environment
            using live market pricing — without risking real trading capital.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div className="glass-card p-6" key={feature.title}>
                <Icon className="text-[#ccff00] mb-7" size={25} />
                <h3 className="font-bold text-sm tracking-wide">{feature.title}</h3>
                <p className="text-white/45 text-sm leading-6 mt-3">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="prizes" className="section">
        <div className="eyebrow mb-4">02 / THE REWARDS</div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.06em]">
          EARN YOUR <span className="text-[#ccff00]">PLACE.</span>
        </h2>
        <p className="text-white/45 mt-5 max-w-xl leading-7">
          Compete for a total advertised prize pool of PKR 8.5 million,
          alongside funded account awards for ten additional participants.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-10">
          {prizes.map((prize, index) => (
            <div key={prize.rank} className={`glass-card p-7 ${index === 0 ? "border-[#ccff00]/40" : ""}`}>
              <div className="font-mono text-xs text-[#ccff00]">RANK / {prize.rank}</div>
              <div className="text-lg font-bold mt-8">{prize.title}</div>
              <div className="text-2xl md:text-3xl font-bold mt-3">{prize.amount}</div>
              <div className="text-[10px] font-mono text-white/35 mt-3 tracking-widest">{prize.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="eyebrow mb-4">03 / YOUR JOURNEY</div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.06em]">
          FOUR STEPS. <span className="text-[#ccff00]">ONE ARENA.</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {[
            ["01", "REGISTER", "Submit your participant details and preferred trading profile."],
            ["02", "GET VERIFIED", "Complete the entry process and wait for manual approval."],
            ["03", "ENTER THE TERMINAL", "Receive your demo trading account access."],
            ["04", "COMPETE", "Trade, manage risk and pursue the championship."],
          ].map(([number, title, text]) => (
            <div key={number} className="glass-card p-6">
              <div className="font-mono text-3xl text-[#ccff00]/70">{number}</div>
              <h3 className="font-bold mt-7">{title}</h3>
              <p className="text-sm text-white/45 leading-6 mt-3">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="markets" className="section">
        <div className="eyebrow mb-4">04 / THE MARKETS</div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.06em]">
          ONE TERMINAL. <span className="text-[#ccff00]">GLOBAL MARKETS.</span>
        </h2>
        <p className="text-white/45 mt-5 max-w-xl leading-7">
          Explore multiple asset classes through the FLUX trading terminal.
          Available instruments and trading conditions will be published
          before the competition opens.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {[
            ["FOREX", "Currency pairs"],
            ["COMMODITIES", "Metals and energy"],
            ["CRYPTO", "Digital assets"],
            ["INDICES", "Global indices"],
          ].map(([title, detail]) => (
            <div key={title} className="glass-card p-6">
              <Globe2 className="text-[#ccff00] mb-5" size={22} />
              <div className="font-bold text-sm">{title}</div>
              <div className="text-xs text-white/40 mt-2">{detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="register" className="section">
        <div className="glass-card p-8 md:p-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#ccff00]/10 blur-[80px]" />
          <div className="relative max-w-3xl">
            <div className="eyebrow mb-5">05 / YOUR NEXT MOVE</div>
            <h2 className="text-4xl md:text-7xl font-bold tracking-[-0.06em] leading-tight">
              YOUR STRATEGY.
              <br />
              YOUR MOMENT.
              <br />
              <span className="text-[#ccff00]">YOUR FLUX.</span>
            </h2>
            <p className="text-white/50 leading-7 mt-6 max-w-xl">
              Participant registration is currently being prepared. The
              registration portal will open once the competition rules,
              payment process and trading environment are finalized.
            </p>
            <div className="inline-flex items-center gap-3 mt-8 px-5 py-3 rounded-xl border border-[#ccff00]/25 bg-[#ccff00]/[0.06] text-[#ccff00] text-xs font-mono tracking-widest">
              <Clock3 size={16} /> REGISTRATION OPENING SOON
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 mt-16 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="font-bold tracking-[0.2em]">FLUX TRADING COMPETITION</div>
            <div className="font-mono text-[10px] text-white/35 mt-2 tracking-widest">
              TRADE. COMPETE. PROVE YOUR EDGE.
            </div>
          </div>
          <div className="text-xs text-white/35 leading-6 max-w-md">
            FLUX is a simulated trading competition. Trading accounts use
            virtual funds and do not represent real brokerage accounts.
            Participation is subject to the official competition rules.
          </div>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/25 mt-10">
          <span>© 2026 FLUX</span>
          <span>BUILT FOR THE COMPETITIVE EDGE.</span>
        </div>
      </footer>
    </main>
  );
}
