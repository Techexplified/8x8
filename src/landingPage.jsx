import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import {
  Zap,
  Activity,
  Users,
  ArrowRight,
  CheckCircle,
  Layers,
  BarChart3,
  MessageSquare,
  Shield,
  Play,
  Menu,
  X,
  Code2,
  GitBranch,
  Bell,
  Settings,
  Database,
  Lock,
  MousePointer2,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Sparkles,
} from "lucide-react";

// --- Constants & Config ---
const COLORS = {
  primary: "#23b5b5",
  primaryDark: "#178080", // Darker version for hover/depth
  black: "#0a0a0a",
  darkGray: "#121212",
  lightGray: "#f8fafc",
  white: "#ffffff",
};

// --- Animations ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const drawLine = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.5, ease: "easeInOut", bounce: 0 },
  },
};

// --- Utility Components ---

const Button = ({ children, variant = "primary", className, icon: Icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${className}`}
      style={{
        backgroundColor:
          variant === "primary"
            ? COLORS.primary
            : variant === "dark"
            ? COLORS.black
            : "transparent",
        color:
          variant === "primary"
            ? "white"
            : variant === "dark"
            ? "white"
            : COLORS.black,
        border: variant === "outline" ? `2px solid ${COLORS.black}` : "none",
      }}
    >
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </motion.button>
  );
};

// --- Mock UI Components (Filling the Empty Screens) ---

const MockWorkflowUI = () => {
  return (
    <div className="w-full h-full bg-[#0f1115] p-6 relative overflow-hidden font-mono text-xs text-white/70">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(${COLORS.primary} 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      ></div>

      {/* Floating Nodes */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-10 left-10 w-40 bg-[#1a1d24] border border-white/10 rounded-lg p-3 shadow-xl z-10"
      >
        <div className="flex items-center gap-2 mb-2 text-[#23b5b5]">
          <Bell size={14} /> Trigger: New Lead
        </div>
        <div className="h-1 w-full bg-white/10 rounded overflow-hidden">
          <motion.div
            animate={{ width: "100%" }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-full bg-[#23b5b5]"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 bg-[#1a1d24] border border-[#23b5b5] rounded-lg p-4 shadow-2xl shadow-[#23b5b5]/20 z-20"
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-white font-bold">Enrich Data</span>
          <Settings size={12} />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="opacity-50">Source</span> <span>API v2</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-50">Status</span>{" "}
            <span className="text-[#23b5b5]">Active</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-10 right-10 w-40 bg-[#1a1d24] border border-white/10 rounded-lg p-3 shadow-xl z-10"
      >
        <div className="flex items-center gap-2 mb-2 text-green-400">
          <Database size={14} /> Action: Update CRM
        </div>
        <div className="text-[10px] opacity-50">Last run: Just now</div>
      </motion.div>

      {/* Animated SVG Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <motion.path
          d="M140 60 C 250 60, 250 150, 350 150"
          stroke={COLORS.primary}
          strokeWidth="2"
          fill="none"
          variants={drawLine}
          initial="hidden"
          animate="visible"
        />
        <motion.path
          d="M500 150 C 600 150, 600 250, 700 250"
          stroke={COLORS.primary}
          strokeWidth="2"
          fill="none"
          variants={drawLine}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        />
      </svg>
    </div>
  );
};

const MockTerminal = () => {
  const [lines, setLines] = useState(["> Initializing 8x8 core..."]);

  useEffect(() => {
    const sequence = [
      { text: "> Connecting to Salesforce...", delay: 800 },
      { text: "> Fetching user context...", delay: 1600 },
      { text: "> Applying AI logic filters...", delay: 2400 },
      {
        text: "> Automation pipeline: ACTIVE",
        delay: 3200,
        color: COLORS.primary,
      },
    ];

    let timeouts = [];
    sequence.forEach(({ text, delay, color }, index) => {
      const timeout = setTimeout(() => {
        setLines((prev) => [...prev, { text, color }]);
      }, delay);
      timeouts.push(timeout);
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="bg-[#1e1e1e] rounded-lg p-4 font-mono text-xs h-full flex flex-col">
      <div className="flex gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
      </div>
      <div className="space-y-2 overflow-hidden flex-1">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              color:
                typeof line === "string" ? "#a0aec0" : line.color || "#a0aec0",
            }}
          >
            {typeof line === "string" ? line : line.text}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-2 h-4 bg-[#23b5b5] inline-block align-middle"
        />
      </div>
    </div>
  );
};

// --- Main Components ---

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Intro Sequence
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans antialiased overflow-x-hidden bg-white text-slate-900 selection:bg-[#23b5b5] selection:text-white">
      <AnimatePresence>{loading && <IntroOverlay />}</AnimatePresence>

      {!loading && (
        <main>
          <Navbar />
          <HeroSection />
          <TrustedBySection />
          <PainPointsSection />
          <FeatureStepsSection />
          <DarkBentoGrid />
          <TestimonialsSection />
          <Footer />
        </main>
      )}
    </div>
  );
}

// 1. Intro Animation
const IntroOverlay = () => (
  <motion.div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
    exit={{ y: "-100%", transition: { duration: 0.8, ease: "easeInOut" } }}
  >
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-2"
      >
        <Layers size={48} color={COLORS.primary} />
        <h1 className="text-5xl font-bold text-white tracking-tighter">
          8x8workflow
        </h1>
      </motion.div>
      <motion.div
        className="h-1 bg-[#23b5b5] mt-4 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
    </div>
  </motion.div>
);

// 2. Navbar
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-black/80 backdrop-blur-lg border-white/10 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
          <Layers className="text-[#23b5b5]" /> 8x8workflow
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          {["Product", "Solutions", "Resources", "Pricing"].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-[#23b5b5] transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex gap-4">
          <button className="hidden md:block text-white hover:text-[#23b5b5] font-medium text-sm">
            Log in
          </button>
          <Button variant="primary" className="py-2 px-4 text-sm h-10">
            Get Started
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

// 3. Hero Section (Dark)
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section className="relative min-h-screen bg-[#050505] text-white pt-32 overflow-hidden flex flex-col justify-center">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#23b5b5] rounded-full blur-[180px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <motion.div style={{ y: y1 }} className="text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#23b5b5]/30 bg-[#23b5b5]/10 text-[#23b5b5] text-xs font-bold uppercase tracking-wider mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#23b5b5] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#23b5b5]"></span>
            </span>
            Workflow Engine v3.0
          </motion.div>

          <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
            Automate every <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              journey,
            </span>{" "}
            <span style={{ color: COLORS.primary }}>effortlessly.</span>
          </h1>

          <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
            The visual workspace for teams that move fast. Connect your stack,
            build triggers, and let 8x8 handle the boring stuff.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary" icon={ArrowRight}>
              Start Building
            </Button>
            <Button
              variant="outline"
              className="text-white border-slate-700 hover:bg-slate-800"
            >
              Book Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-black bg-slate-700"
                ></div>
              ))}
            </div>
            <p>Trusted by 4,000+ engineers</p>
          </div>
        </motion.div>

        {/* Right: Interactive Mock UI */}
        <motion.div
          style={{ y: y2, perspective: 1000 }}
          initial={{ opacity: 0, rotateX: 20, z: -100 }}
          animate={{ opacity: 1, rotateX: 0, z: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-[600px] mx-auto rounded-2xl border border-white/10 shadow-2xl overflow-hidden bg-[#0a0a0a]">
            {/* Top Bar */}
            <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 bg-[#121212]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <div className="ml-4 px-2 py-0.5 rounded bg-white/5 text-[10px] text-slate-400 font-mono">
                workflow-main.8x8
              </div>
            </div>
            {/* Main Mock UI Area */}
            <MockWorkflowUI />

            {/* Floating Card Overlay */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 right-8 bg-[#1e1e1e]/90 backdrop-blur border border-white/10 p-4 rounded-xl shadow-2xl w-64"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase">
                  Live Performance
                </span>
                <div className="text-[#23b5b5] text-xs font-bold">+24%</div>
              </div>
              <div className="h-24 w-full flex items-end gap-1">
                {[40, 60, 45, 70, 50, 80, 75, 90].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-[#23b5b5]/20 to-[#23b5b5] rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// 4. Infinite Marquee (White)
const TrustedBySection = () => {
  return (
    <div className="bg-white border-b border-slate-100 py-12 overflow-hidden">
      <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">
        Powering the world's best teams
      </p>
      <div className="flex overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
        <motion.div
          className="flex gap-16 min-w-full items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        >
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {[
                "Stripe",
                "Airbnb",
                "Vercel",
                "Linear",
                "Raycast",
                "Shopify",
                "Discord",
                "Retool",
              ].map((brand) => (
                <span
                  key={brand}
                  className="text-2xl font-bold text-slate-300 whitespace-nowrap"
                >
                  {brand}
                </span>
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// 5. Pain Points (White)
const PainPointsSection = () => {
  const cards = [
    {
      title: "Manual Entry",
      desc: "Stop copy-pasting data.",
      icon: <MousePointer2 className="text-orange-500" />,
    },
    {
      title: "Siloed Tools",
      desc: "Make your apps talk.",
      icon: <GitBranch className="text-purple-500" />,
    },
    {
      title: "Lost Leads",
      desc: "Never miss a follow-up.",
      icon: <Users className="text-[#23b5b5]" />,
    },
    {
      title: "Slow Growth",
      desc: "Scale without hiring.",
      icon: <Activity className="text-red-500" />,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">
            Manual tasks <br />
            <span className="text-slate-400">slow you down.</span>
          </h2>
          <p className="text-lg text-slate-600">
            Break free from the spreadsheet chaos. 8x8workflow identifies
            bottlenecks and handles them instantly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">
                {card.title}
              </h3>
              <p className="text-slate-500 text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 6. Feature Steps (White/Gray)
const FeatureStepsSection = () => {
  return (
    <section className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        {/* Step 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="text-[#23b5b5] font-bold mb-2">01 — Trigger</div>
            <h3 className="text-4xl font-bold mb-6">Start with a spark.</h3>
            <p className="text-lg text-slate-600 mb-8">
              Whether it's a new email, a form submission, or a webhook—8x8
              captures it instantly. No code required.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time listening",
                "Custom webhooks",
                "100+ integrations",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 font-medium">
                  <CheckCircle size={20} className="text-[#23b5b5]" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="relative">
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-100"
            >
              {/* Mock Trigger Interface */}
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                <div className="font-bold text-slate-800">New Trigger</div>
                <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                  Active
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                    <Zap size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Event Source</div>
                    <div className="text-xs text-slate-500">
                      Stripe Payment Succeeded
                    </div>
                  </div>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="rotate-90 text-slate-300" />
                </div>
                <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#23b5b5]/20 rounded flex items-center justify-center text-[#23b5b5]">
                    <MessageSquare size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Action</div>
                    <div className="text-xs text-slate-500">
                      Send Slack Notification
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-[#1e1e1e] rounded-2xl shadow-2xl p-6 border border-slate-800"
            >
              {/* Mock Code Interface */}
              <div className="flex gap-1.5 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <MockTerminal />
            </motion.div>
          </div>
          <motion.div
            className="order-1 lg:order-2"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="text-[#23b5b5] font-bold mb-2">02 — Logic</div>
            <h3 className="text-4xl font-bold mb-6">Power for developers.</h3>
            <p className="text-lg text-slate-600 mb-8">
              Need complex logic? Drop into code mode. Write Javascript or
              Python directly in the workflow to manipulate data.
            </p>
            <Button variant="primary">View Documentation</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// 7. Dark Bento Grid (Why Us)
const DarkBentoGrid = () => {
  return (
    <section className="bg-black py-32 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6">
            Built for <span className="text-[#23b5b5]">scale.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Infrastructure that handles millions of events without breaking a
            sweat.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Card 1: Security (Large) */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#23b5b5]/10 rounded-full blur-[100px] group-hover:bg-[#23b5b5]/20 transition-all duration-500"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/5">
                  <Shield className="text-[#23b5b5]" />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Enterprise Grade Security
                </h3>
                <p className="text-slate-400 max-w-md">
                  SOC2 Type II compliant. End-to-end encryption for all data in
                  transit and at rest.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="px-3 py-1 bg-green-900/20 border border-green-500/20 text-green-400 rounded text-xs font-mono">
                  SOC2 Ready
                </div>
                <div className="px-3 py-1 bg-blue-900/20 border border-blue-500/20 text-blue-400 rounded text-xs font-mono">
                  GDPR Compliant
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Speed */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 relative overflow-hidden group flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#23b5b5]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="text-6xl font-bold text-white mb-2 group-hover:text-[#23b5b5] transition-colors">
              99.9%
            </div>
            <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">
              Uptime SLA
            </p>
          </motion.div>

          {/* Card 3: Analytics */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 relative overflow-hidden"
          >
            <h3 className="text-xl font-bold mb-4">Deep Analytics</h3>
            {/* Mock Chart Area */}
            <div className="absolute bottom-0 left-0 w-full h-32 px-4 flex items-end justify-between gap-2">
              {[30, 50, 45, 80, 60, 95, 70].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 10 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="w-full bg-slate-800 rounded-t-sm hover:bg-[#23b5b5] transition-colors"
                />
              ))}
            </div>
          </motion.div>

          {/* Card 4: Global (Large) */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 bg-gradient-to-br from-[#1a1a1a] to-[#050505] border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">Global Edge Network</h3>
              <p className="text-slate-400 mb-6">
                Deploy workflows to 35+ regions instantly. Low latency execution
                wherever your customers are.
              </p>
              <Button variant="dark" className="border border-white/10 text-sm">
                View Map
              </Button>
            </div>
            <div className="flex-1 w-full h-full relative flex items-center justify-center">
              {/* Abstract Globe/Map dots */}
              <div className="w-48 h-48 rounded-full border border-white/10 flex items-center justify-center relative">
                <div className="w-32 h-32 rounded-full border border-white/5 animate-pulse"></div>
                <div className="absolute top-0 right-4 w-3 h-3 bg-[#23b5b5] rounded-full shadow-[0_0_10px_#23b5b5]"></div>
                <div className="absolute bottom-10 left-4 w-2 h-2 bg-purple-500 rounded-full"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// 8. Testimonials (White)
const TestimonialsSection = () => {
  return (
    <section className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Loved by developers
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "It used to take us a week to build integrations. Now it takes 30 minutes.",
              author: "Sarah Jenkins",
              role: "CTO, TechFlow",
            },
            {
              quote:
                "The visual builder is intuitive, but the code escape hatch is what sold us.",
              author: "Mike Chen",
              role: "Lead Eng, Orbit",
            },
            {
              quote:
                "We automated our entire onboarding flow with 8x8. It runs flawlessly.",
              author: "Jessica Lee",
              role: "Product Ops, Vang",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-100"
            >
              <div className="flex text-[#23b5b5] mb-4">
                {[...Array(5)].map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <p className="text-lg font-medium text-slate-800 mb-6">
                "{item.quote}"
              </p>
              <div>
                <div className="font-bold">{item.author}</div>
                <div className="text-sm text-slate-500">{item.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 9. Footer (Dark)
const Footer = () => {
  return (
    <footer className="bg-black text-white pt-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* ===================== */}
        {/* CTA SECTION (EXISTING) */}
        {/* ===================== */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-24">
          <div className="mb-10 md:mb-0">
            <h2 className="text-5xl font-bold mb-6 tracking-tight">
              Ready to <span className="text-[#23b5b5]">flow?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              Join 10,000+ teams automating their business today.
            </p>
            <div className="flex gap-4">
              <Button variant="primary">Start for Free</Button>
              <button className="text-white underline hover:text-[#23b5b5]">
                Contact Sales
              </button>
            </div>
          </div>

          {/* Abstract Geometric Art */}
          <div className="relative w-64 h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-[#23b5b5]/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border border-white/10 rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Layers size={48} className="text-white" />
            </div>
          </div>
        </div>

        {/* ===================== */}
        {/* LINK COLUMNS (NEW) */}
        {/* ===================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-gray-400 text-sm pb-16">
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              {[
                ["Labs", "https://labs.explified.com/"],
                ["Stream", "https://stream.explified.com/"],
                ["Developer", "https://developer.explified.com/"],
                ["Affiliate", "https://affiliate.explified.com/"],
                ["Beacon", "https://beacon.explified.com/"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              {[
                ["Notes", "https://notes.explified.com/"],
                ["QuickShot", "https://explified.com/quickshot/"],
                [
                  "YouTube Summariser",
                  "https://explified.com/youtube-summarizer/",
                ],
                ["YT Insight", "https://explified.com/yt-insight-saas/"],
                ["Expli", "https://expli.explified.com/"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {[
                ["Blog", "https://explified.com/blog/"],
                ["Our Projects", "https://explified.com/our-projects/"],
                ["Community", "https://community.explified.com/"],
                ["Academy", "https://academy.explified.com/"],
                ["Events", "https://events.explified.com/"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                ["About Us", "https://explified.com/about-us/"],
                ["Partners", "https://explified.com/partners/"],
                ["Terms of Service", "https://explified.com/terms-of-service/"],
                ["Privacy Policy", "https://explified.com/privacy-policy/"],
                ["Refund Terms", "https://explified.com/refund-terms/"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===================== */}
        {/* BOTTOM BAR (SOCIALS) */}
        {/* ===================== */}
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#23b5b5] rounded flex items-center justify-center">
              <Layers className="text-[#23b5b5]" />
            </div>
            <span className="font-semibold text-white">8x8workflow</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-gray-400">
            {[
              [Instagram, "Instagram"],
              [Linkedin, "LinkedIn"],
              [Youtube, "YouTube"],
              [Twitter, "Twitter / X"],
            ].map(([Icon, label]) => (
              <a
                key={label}
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <div className="text-gray-600">
            © {new Date().getFullYear()} Explified Notes Inc.
          </div>
        </div>
      </div>
    </footer>
  );
};
