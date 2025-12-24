import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import {
  Workflow,
  Zap,
  Mail,
  Database,
  Globe,
  MessageSquare,
  Code2,
  Cpu,
  Layers,
  Box,
  Cloud,
  CheckCircle2,
  Lock,
  ArrowRight,
  Bot,
  Brain,
  Sparkles,
  Terminal,
  FileJson,
  Webhook,
  Plus,
  Play,
  Settings,
  MoreHorizontal,
  CreditCard,
  User,
  LogIn,
  ChevronRight,
  ShieldCheck,
  Server,
  GitBranch,
  Split,
  Activity,
  BarChart3,
  Wifi,
  AlertCircle,
  ThumbsUp,
} from "lucide-react";

// --- GLOBAL STYLES ---
const COLORS = {
  black: "#050505",
  zinc: "#18181b",
  accent: "#22d3ee", // Cyan
};

const NOISE_OVERLAY =
  "url('https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png')";

// --- COMPONENT: NAVBAR ---
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800">
          <Workflow className="text-[#23b5b5] h-5 w-5" />
        </div>
        <span className="flex items-center gap-1 text-[22px] font-extrabold text-white tracking-[-0.3px]">
          8x8
        </span>
        <a href="https://explified.com/">
          <span className="text-xs md:text-sm font-semibold text-[#23b5b5] tracking-normal">
            by Explified
          </span>
        </a>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <a href="#" className="hover:text-white transition-colors">
          Features
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Templates
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Pricing
        </a>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
          Log In
        </button>
        <a href="https://app.explified.com/workflows">
          <button className="h-9 px-4 cursor-pointer rounded-full bg-[#23b5b5] text-black text-sm font-bold hover:bg-[#1ea0a0] transition-colors shadow-[0_0_20px_rgba(35,181,181,0.3)]">
            Coming soon
          </button>
        </a>
      </div>
    </div>
  </nav>
);

// --- HERO COMPONENTS ---
const HeroConnector = ({ from, to, color = COLORS.accent }) => (
  <svg className="absolute inset-0 h-full w-full pointer-events-none overflow-visible z-0">
    <defs>
      <linearGradient id={`grad-${color}`} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={color} stopOpacity="0" />
        <stop offset="50%" stopColor={color} stopOpacity="1" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d={`M${from.x} ${from.y} C ${from.x} ${from.y + 100}, ${to.x} ${
        to.y - 100
      }, ${to.x} ${to.y}`}
      fill="none"
      stroke="#222"
      strokeWidth="1"
    />
    <motion.path
      d={`M${from.x} ${from.y} C ${from.x} ${from.y + 100}, ${to.x} ${
        to.y - 100
      }, ${to.x} ${to.y}`}
      fill="none"
      stroke={`url(#grad-${color})`}
      strokeWidth="2"
      initial={{ pathOffset: 1, pathLength: 0.3, opacity: 0 }}
      animate={{ pathOffset: 0, opacity: 1 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
  </svg>
);

const HeroFloatingCard = ({ x, y, icon: Icon, color, delay = 0 }) => (
  <motion.div
    className="absolute z-30 h-14 w-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-xl"
    style={{ left: x, top: y }}
    animate={{ y: [0, -15, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <div className={`p-2 rounded-lg ${color}`}>
      <Icon size={24} />
    </div>
  </motion.div>
);

// --- INTRO ---
const IntroAnimation = ({ onFinish }) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 2500),
      setTimeout(() => onFinish(), 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
      exit={{
        opacity: 0,
        pointerEvents: "none",
        transition: { duration: 0.8 },
      }}
    >
      <div className="relative z-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.h2
              key="s1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-3xl font-light text-zinc-400"
            >
              If this can be automated...
            </motion.h2>
          )}
          {step === 2 && (
            <motion.h2
              key="s2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-4xl font-medium text-white"
            >
              ...why isn't it?
            </motion.h2>
          )}
        </AnimatePresence>
        {step >= 3 && (
          <motion.div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 h-20 w-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center"
            >
              <Workflow className="text-[#23b5b5] h-10 w-10" />
            </motion.div>
            <motion.h1
              layoutId="hero-title"
              className="text-6xl md:text-8xl font-bold tracking-tighter text-white"
            >
              8x8 Workflow
            </motion.h1>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// --- HERO ---
const Hero = ({ introFinished }) => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center pt-32 pb-20 bg-black overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: introFinished ? 1 : 0, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium mb-6"
        >
          <Sparkles size={12} className="text-[#23b5b5]" />
          <span>Intelligent Automation Engine v2.0</span>
        </motion.div>

        <div className="h-32 flex items-center justify-center">
          {introFinished ? (
            <motion.h1
              layoutId="hero-title"
              className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 leading-[0.9]"
            >
              8x8 Workflow
            </motion.h1>
          ) : (
            <div className="w-full h-full" />
          )}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: introFinished ? 1 : 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8"
        >
          The low-code platform for technical teams. Connect your stack, build
          complex logic, and deploy resilient workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: introFinished ? 1 : 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          <a href="https://app.explified.com/workflows">
            <button className="px-8 cursor-pointer py-3 rounded-full bg-[#23b5b5] text-black font-bold hover:bg-[#1ea0a0] transition-colors shadow-[0_0_20px_rgba(35,181,181,0.4)]">
              Coming Soon
            </button>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="relative w-full max-w-6xl h-[500px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: introFinished ? 1 : 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 z-20">
          <div className="relative h-28 w-28 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-[0_0_80px_rgba(35,181,181,0.2)] flex items-center justify-center">
            <div className="absolute inset-0 rounded-3xl border border-[#23b5b5]/30 animate-pulse" />
            <Layers className="text-[#23b5b5] h-12 w-12" />
          </div>
        </div>

        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 200, y: 350 }}
          color="#22d3ee"
        />
        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 350, y: 450 }}
          color="#a855f7"
        />
        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 150, y: 150 }}
          color="#3b82f6"
        />
        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 940, y: 350 }}
          color="#f43f5e"
        />
        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 790, y: 450 }}
          color="#10b981"
        />
        <HeroConnector
          from={{ x: 570, y: 220 }}
          to={{ x: 990, y: 150 }}
          color="#f59e0b"
        />

        <HeroFloatingCard
          x={150}
          y={350}
          icon={Mail}
          color="bg-cyan-500/10 text-cyan-400"
        />
        <HeroFloatingCard
          x={320}
          y={450}
          icon={Database}
          color="bg-purple-500/10 text-purple-400"
          delay={0.5}
        />
        <HeroFloatingCard
          x={100}
          y={150}
          icon={MessageSquare}
          color="bg-blue-500/10 text-blue-400"
          delay={1}
        />
        <HeroFloatingCard
          x={890}
          y={350}
          icon={Globe}
          color="bg-red-500/10 text-red-400"
          delay={0.2}
        />
        <HeroFloatingCard
          x={750}
          y={450}
          icon={CreditCard}
          color="bg-green-500/10 text-green-400"
          delay={0.7}
        />
        <HeroFloatingCard
          x={950}
          y={150}
          icon={Box}
          color="bg-orange-500/10 text-orange-400"
          delay={1.2}
        />
      </motion.div>
    </section>
  );
};

// --- FLOATING INTEGRATIONS ---
const FloatingIntegrations = () => {
  const icons = [
    Zap,
    Mail,
    Database,
    Globe,
    MessageSquare,
    Code2,
    Cpu,
    Layers,
    Box,
    Cloud,
    Lock,
    Bot,
    Brain,
    Terminal,
    FileJson,
    Wifi,
  ];
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden flex flex-col items-center justify-center border-t border-zinc-900">
      <div className="relative z-10 text-center max-w-4xl px-6 mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight"
        >
          Integrate <span className="text-[#23b5b5]">everything.</span>
        </motion.h2>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          Connect the tools you use today—and tomorrow. We support more native
          integrations than any other platform.
        </p>
        <button className="group px-8 py-3 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-800 hover:border-[#23b5b5]/50 transition-all flex items-center gap-2 mx-auto shadow-lg">
          Explore Library{" "}
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
      </div>
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {icons.map((Icon, i) => (
          <DriftingIcon key={i} Icon={Icon} index={i} />
        ))}
      </div>
    </section>
  );
};

const DriftingIcon = ({ Icon, index }) => {
  const xBase = Math.random() * 90 + 5;
  const yBase = Math.random() * 90 + 5;
  return (
    <motion.div
      className="absolute h-16 w-16 bg-zinc-900/60 backdrop-blur-sm rounded-2xl shadow-lg border border-zinc-800/50 flex items-center justify-center text-zinc-500"
      style={{ left: `${xBase}%`, top: `${yBase}%` }}
      animate={{
        y: [0, -40, 0],
        x: [0, Math.random() * 30 - 15, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 8 + Math.random() * 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.3,
      }}
      whileHover={{
        scale: 1.1,
        borderColor: "#23b5b5",
        color: "#23b5b5",
        zIndex: 10,
      }}
    >
      <Icon size={24} />
    </motion.div>
  );
};

// --- ADVANCED VISUAL BUILDER (BRANCHING + SCROLL) ---
const VisualBuilder = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Staggered Animation Sequence
  const showTrigger = useTransform(scrollYProgress, [0.1, 0.15], [0, 1]);
  const showLine1 = useTransform(scrollYProgress, [0.15, 0.2], [0, 1]);
  const showAI = useTransform(scrollYProgress, [0.2, 0.25], [0, 1]);
  const showLine2 = useTransform(scrollYProgress, [0.25, 0.3], [0, 1]);
  const showCondition = useTransform(scrollYProgress, [0.3, 0.35], [0, 1]);
  const showBranches = useTransform(scrollYProgress, [0.35, 0.45], [0, 1]);
  const showActions = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);

  const sidebarX = useTransform(scrollYProgress, [0.6, 0.7], [300, 0]);

  return (
    <div ref={containerRef} className="relative bg-[#fafafa] z-20 h-[400vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden border-t border-zinc-200">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] bg-[size:24px_24px] opacity-70" />

        <div className="absolute top-30 text-center z-30 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-2">
            Logic that <span className="text-[#23b5b5]">Scales</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-5">
            Visual branching, loops, and intelligent routing.
          </p>
        </div>

        {/* BUILDER INTERFACE */}
        <div className="relative w-full h-[850px] mt-22 bg-white rounded-3xl border border-zinc-200 shadow-2xl flex overflow-hidden ring-4 ring-white">
          {/* Canvas */}
          <div className="flex-1 bg-[#F9FAFB] relative overflow-hidden flex flex-col items-center pt-24">
            {/* SVG Lines Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {/* Line 1: Trigger -> AI */}
              <PathLine
                from={{ x: 100, y: 350 }}
                to={{ x: 300, y: 350 }}
                progress={showLine1}
              />
              {/* Line 2: AI -> Condition */}
              <PathLine
                from={{ x: 480, y: 350 }}
                to={{ x: 580, y: 350 }}
                progress={showLine2}
              />
              {/* Branch Top */}
              <BranchPath
                d="M 720 350 C 770 350, 770 200, 820 200"
                progress={showBranches}
                color="#10b981"
              />
              {/* Branch Bottom */}
              <BranchPath
                d="M 720 350 C 770 350, 770 500, 820 500"
                progress={showBranches}
                color="#ef4444"
              />
            </svg>

            {/* Node 1: Trigger */}
            <motion.div
              style={{ opacity: showTrigger, scale: showTrigger }}
              className="absolute left-[50px] top-[350px] -translate-y-1/2 z-10"
            >
              <BuilderNode
                icon={Webhook}
                title="New Ticket"
                subtitle="Zendesk"
                color="bg-orange-100 text-orange-600"
              />
            </motion.div>

            {/* Node 2: AI Processing */}
            <motion.div
              style={{ opacity: showAI, scale: showAI }}
              className="absolute left-[300px] top-[350px] -translate-y-1/2 z-10"
            >
              <BuilderNode
                icon={Brain}
                title="Analyze Sentiment"
                subtitle="OpenAI GPT-4"
                color="bg-purple-100 text-purple-600"
              />
              <div className="absolute -top-3 -right-3 bg-purple-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-md">
                AI
              </div>
            </motion.div>

            {/* Node 3: Condition */}
            <motion.div
              style={{ opacity: showCondition, scale: showCondition }}
              className="absolute left-[580px] top-[350px] -translate-y-1/2 z-10"
            >
              <div className="w-36 h-36 bg-white border-2 border-zinc-900 rounded-lg rotate-45 flex items-center justify-center shadow-xl z-20 relative">
                <div className="-rotate-45 flex flex-col items-center">
                  <GitBranch size={28} className="text-zinc-900 mb-1" />
                  <span className="text-xs font-bold text-zinc-900">
                    Is Urgent?
                  </span>
                </div>
              </div>
              {/* Labels */}
              <motion.div
                style={{ opacity: showBranches }}
                className="absolute -right-8 top-0 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded"
              >
                YES
              </motion.div>
              <motion.div
                style={{ opacity: showBranches }}
                className="absolute -right-8 bottom-0 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded"
              >
                NO
              </motion.div>
            </motion.div>

            {/* Node 4: True Action */}
            <motion.div
              style={{
                opacity: showActions,
                x: useTransform(showActions, [0, 1], [20, 0]),
              }}
              className="absolute left-[820px] top-[200px] -translate-y-1/2 z-10"
            >
              <BuilderNode
                icon={MessageSquare}
                title="Slack Alert"
                subtitle="#engineering-urgent"
                color="bg-red-100 text-red-600"
              />
            </motion.div>

            {/* Node 5: False Action */}
            <motion.div
              style={{
                opacity: showActions,
                x: useTransform(showActions, [0, 1], [20, 0]),
              }}
              className="absolute left-[820px] top-[500px] -translate-y-1/2 z-10"
            >
              <BuilderNode
                icon={Database}
                title="Log Ticket"
                subtitle="Postgres DB"
                color="bg-blue-100 text-blue-600"
              />
            </motion.div>
          </div>

          {/* Sidebar (Right) */}
          <motion.div
            style={{ x: sidebarX }}
            className="w-80 bg-white border-l border-zinc-200 z-30 flex flex-col shadow-2xl"
          >
            <div className="h-14 border-b border-zinc-100 flex items-center justify-between px-6">
              <span className="font-bold text-sm">Logic Node</span>
              <MoreHorizontal size={16} className="text-zinc-400" />
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase">
                  Condition
                </label>
                <div className="mt-2 p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-mono text-zinc-700">
                  sentiment_score &lt; 0.3
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase">
                  Description
                </label>
                <p className="mt-2 text-sm text-zinc-600">
                  If customer sentiment is negative, route immediately to
                  engineering channel.
                </p>
              </div>
              <div className="pt-4 border-t border-zinc-100">
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  <CheckCircle2 size={16} /> Logic Validated
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const BuilderNode = ({ icon: Icon, title, subtitle, color }) => (
  <div className="w-48 bg-white rounded-xl border border-zinc-200 shadow-xl p-4 flex items-center gap-3 relative hover:scale-105 transition-transform cursor-pointer">
    <div
      className={`h-10 w-10 rounded-lg flex items-center justify-center ${color}`}
    >
      <Icon size={20} />
    </div>
    <div>
      <div className="text-sm font-bold text-zinc-900">{title}</div>
      <div className="text-[10px] text-zinc-500">{subtitle}</div>
    </div>
    {/* Ports */}
    <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-zinc-300 rounded-full" />
    <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-zinc-300 rounded-full" />
  </div>
);

const PathLine = ({ from, to, progress }) => (
  <>
    <path
      d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
      stroke="#e4e4e7"
      strokeWidth="4"
    />
    <motion.path
      d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
      stroke="#23b5b5"
      strokeWidth="4"
      style={{ pathLength: progress }}
    />
  </>
);

const BranchPath = ({ d, progress, color }) => (
  <>
    <path d={d} stroke="#e4e4e7" strokeWidth="4" fill="none" />
    <motion.path
      d={d}
      stroke={color}
      strokeWidth="4"
      fill="none"
      style={{ pathLength: progress }}
    />
  </>
);

// --- TEMPLATES SECTION (MARQUEE + PREVIEW) ---
const TemplatesSection = () => {
  return (
    <section className="py-32 bg-black border-t border-zinc-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row items-end justify-between gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start with a Template
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl">
            Don't reinvent the wheel. Choose from 1,000+ community workflows for
            Marketing, DevOps, and Sales.
          </p>
        </div>

        {/* Floating Workflow Preview */}
        <div className="hidden lg:flex items-center gap-4 bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl backdrop-blur-sm">
          <div className="flex -space-x-2">
            <div className="h-8 w-8 rounded-full bg-blue-500 border-2 border-black flex items-center justify-center text-xs text-white">
              S
            </div>
            <div className="h-8 w-8 rounded-full bg-green-500 border-2 border-black flex items-center justify-center text-xs text-white">
              X
            </div>
            <div className="h-8 w-8 rounded-full bg-purple-500 border-2 border-black flex items-center justify-center text-xs text-white">
              N
            </div>
          </div>
          <div className="text-xs text-zinc-400">
            <span className="text-white font-bold">3,402</span> workflows run
            today
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <ParallaxMarquee baseVelocity={-1}>
          <TemplateCard title="AI Chatbot" tag="Marketing" icon={Bot} />
          <TemplateCard
            title="Stripe to Slack"
            tag="Finance"
            icon={CreditCard}
          />
          <TemplateCard title="Lead Scoring" tag="Sales" icon={Zap} />
          <TemplateCard title="PDF Parser" tag="Utils" icon={FileJson} />
          <TemplateCard title="AWS Backup" tag="DevOps" icon={Cloud} />
        </ParallaxMarquee>
        <ParallaxMarquee baseVelocity={1}>
          <TemplateCard title="Customer Onboard" tag="CRM" icon={User} />
          <TemplateCard title="Sentiment Analysis" tag="AI" icon={Brain} />
          <TemplateCard title="Incident Response" tag="IT" icon={ShieldCheck} />
          <TemplateCard
            title="Daily Reports"
            tag="Analytics"
            icon={BarChart3}
          />
          <TemplateCard title="Social Monitor" tag="Marketing" icon={Globe} />
        </ParallaxMarquee>
      </div>
    </section>
  );
};

const TemplateCard = ({ title, tag, icon: Icon }) => (
  <div className="flex-shrink-0 w-72 p-5 mx-4 bg-[#0d0d0f] border border-zinc-800 rounded-2xl hover:border-[#23b5b5] transition-colors group cursor-pointer">
    <div className="flex justify-between items-start mb-8">
      <div className="h-10 w-10 bg-zinc-900 rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-[#23b5b5]/20 transition-colors">
        <Icon size={20} />
      </div>
      <span className="text-[10px] uppercase font-bold text-zinc-600 bg-zinc-900 px-2 py-1 rounded">
        {tag}
      </span>
    </div>
    <h3 className="text-white font-bold text-lg">{title}</h3>
    <p className="text-zinc-500 text-sm mt-1">Deploy in 1-click</p>
  </div>
);

const ParallaxMarquee = ({ children, baseVelocity = 100 }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);
  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex">
      <motion.div className="flex" style={{ x }}>
        {children} {children} {children} {children}
      </motion.div>
    </div>
  );
};

const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

// --- GLOBAL EDGE NETWORK (Enhanced) ---
const ZoomSectionGlobal = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="relative h-[150vh] bg-black z-30 border-t border-zinc-900 overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <motion.div style={{ scale, opacity }} className="relative z-0">
          {/* Abstract Globe */}
          <div className="h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,#111,transparent)] border border-zinc-800 flex items-center justify-center relative shadow-[0_0_100px_rgba(35,181,181,0.1)]">
            {/* Radar Scan Effect */}
            <div className="absolute inset-0 rounded-full border border-zinc-800/50 overflow-hidden">
              <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-gradient-to-r from-transparent to-[#23b5b5]/20 origin-bottom-right animate-[spin_4s_linear_infinite]" />
            </div>

            {/* Orbital Rings */}
            <div className="absolute inset-0 rounded-full border border-zinc-800/50 scale-75 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full border border-zinc-800/30 scale-50 animate-[spin_40s_linear_infinite_reverse]" />

            {/* Nodes */}
            <ServerNode top="20%" left="30%" />
            <ServerNode top="40%" left="60%" delay={1} />
            <ServerNode top="70%" left="40%" delay={2} />
            <ServerNode top="30%" left="70%" delay={1.5} />

            {/* Connected Arcs */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path
                d="M 200 200 Q 300 300 400 250"
                fill="none"
                stroke="#23b5b5"
                strokeWidth="1"
              />
              <path
                d="M 400 250 Q 350 400 250 450"
                fill="none"
                stroke="#23b5b5"
                strokeWidth="1"
              />
            </svg>

            <Globe size={200} className="text-zinc-800 opacity-50" />
          </div>
        </motion.div>

        {/* Floating Metrics */}
        <div className="absolute top-[20%] left-[10%] z-20">
          <FloatingStat
            label="Latency"
            value="24ms"
            icon={Wifi}
            color="text-green-500"
          />
        </div>
        <div className="absolute bottom-[20%] right-[10%] z-20">
          <FloatingStat
            label="Requests"
            value="1.2M/s"
            icon={Activity}
            color="text-blue-500"
          />
        </div>

        <div className="absolute z-10 text-center mt-20 backdrop-blur-sm bg-black/50 p-8 rounded-3xl border border-zinc-800">
          <h2 className="text-5xl font-bold text-white mb-4">
            Global Edge Network
          </h2>
          <p className="text-xl text-zinc-400">
            Run your logic close to your users.
          </p>
        </div>
      </div>
    </div>
  );
};

const ServerNode = ({ top, left, delay }) => (
  <div className="absolute" style={{ top, left }}>
    <div className="relative flex items-center justify-center">
      <motion.div
        className="absolute h-12 w-12 rounded-full bg-[#23b5b5]/20"
        animate={{ scale: [1, 2], opacity: [1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay }}
      />
      <div className="h-3 w-3 bg-[#23b5b5] rounded-full shadow-[0_0_10px_#23b5b5]" />
    </div>
  </div>
);

const FloatingStat = ({ label, value, icon: Icon, color }) => (
  <motion.div
    animate={{ y: [0, -20, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className="flex items-center gap-3 px-4 py-3 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-xl shadow-2xl"
  >
    <Icon size={20} className={color} />
    <div>
      <div className="text-xs text-zinc-500 uppercase font-bold">{label}</div>
      <div className="text-white font-mono font-bold">{value}</div>
    </div>
  </motion.div>
);

// --- PRICING ---
const PricingSection = () => {
  return (
    <section className="py-32 bg-black border-t border-zinc-900 relative z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-zinc-400">Start free, upgrade as you scale.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <PricingCard
            title="Starter"
            price="$0"
            features={[
              "500 executions/mo",
              "Community Support",
              "10 Active Workflows",
            ]}
          />
          <PricingCard
            title="Pro"
            price="$49"
            features={[
              "50,000 executions/mo",
              "Priority Support",
              "Unlimited Workflows",
              "30-day Log Retention",
            ]}
            featured
          />
          <PricingCard
            title="Enterprise"
            price="Custom"
            features={[
              "Unlimited executions",
              "Dedicated Success Manager",
              "SLA & SSO",
              "On-premise deployment",
            ]}
          />
        </div>
      </div>
    </section>
  );
};

const PricingCard = ({ title, price, features, featured }) => (
  <div
    className={`p-8 rounded-3xl border flex flex-col ${
      featured
        ? "bg-zinc-900 border-[#23b5b5] relative"
        : "bg-black border-zinc-800"
    }`}
  >
    {featured && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#23b5b5] text-black text-xs font-bold rounded-full">
        MOST POPULAR
      </div>
    )}
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <div className="text-4xl font-bold text-white mb-6">
      {price} <span className="text-base font-normal text-zinc-500">/mo</span>
    </div>
    <div className="space-y-4 mb-8 flex-1">
      {features.map((f, i) => (
        <div key={i} className="flex items-center gap-3 text-zinc-300 text-sm">
          <CheckCircle2
            size={16}
            className={featured ? "text-[#23b5b5]" : "text-zinc-600"}
          />
          {f}
        </div>
      ))}
    </div>
    <button
      className={`w-full py-3 rounded-xl font-bold transition-all ${
        featured
          ? "bg-[#23b5b5] text-black hover:bg-[#1ea0a0]"
          : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"
      }`}
    >
      Choose Plan
    </button>
  </div>
);

// --- MAIN APP ---
export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = COLORS.black;
    if (!introFinished) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [introFinished]);

  return (
    <div className="min-h-screen font-sans selection:bg-[#23b5b5] selection:text-black bg-black text-white">
      <AnimatePresence>
        {!introFinished && (
          <IntroAnimation onFinish={() => setIntroFinished(true)} />
        )}
      </AnimatePresence>

      <Navbar />

      <main className="relative z-10">
        <Hero introFinished={introFinished} />
        <FloatingIntegrations />
        <VisualBuilder />
        <TemplatesSection />
        <ZoomSectionGlobal />
        <PricingSection />
      </main>

      <footer className="py-12 bg-zinc-950 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2025 8x8 Workflow Inc.</p>
      </footer>

      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.04]"
        style={{ backgroundImage: NOISE_OVERLAY }}
      />

      <style>{`
        :root { font-family: 'Inter', sans-serif; }
      `}</style>
    </div>
  );
}
