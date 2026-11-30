import React, { useState } from "react";
import { Copy, Check, Palette, Type, Layers, Sparkles, Sliders, Smartphone, Layout, ArrowRight } from "lucide-react";

interface ColorItem {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  usage: string;
}

interface ThemePreset {
  id: string;
  name: string;
  inspiration: string;
  bg: string;
  cardBg: string;
  text: string;
  mutedText: string;
  accent: string;
  secondaryAccent: string;
  border: string;
  fontHeading: string;
  fontBody: string;
  colors: ColorItem[];
}

const THEME_PRESETS: ThemePreset[] = [
  {
    id: "hybrid-master",
    name: "★ Hybrid Master UI (Sage + Mint + Emerald)",
    inspiration: "Synthesis mixing Sage Organic, Aeonik Tech Mint & Dark Emerald Obsidian",
    bg: "#AAAE9D",
    cardBg: "#CFD4C9",
    text: "#192121",
    mutedText: "#454D41",
    accent: "#DB714F",
    secondaryAccent: "#DBC757",
    border: "#627168",
    fontHeading: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
    fontBody: "'Plus Jakarta Sans', sans-serif",
    colors: [
      { name: "Organic Muted Sage", role: "Primary Canvas", hex: "#AAAE9D", rgb: "170, 174, 157", usage: "Main background canvas" },
      { name: "Pale Mint Linen", role: "Light Canvas", hex: "#EBF1E5", rgb: "235, 240, 229", usage: "Section container background" },
      { name: "Sage Grey Tint", role: "Surface Card", hex: "#CFD4C9", rgb: "207, 212, 201", usage: "Elevated widget cards and dialogs" },
      { name: "Obsidian Teal", role: "Brutalist Dark Panel", hex: "#192121", rgb: "25, 33, 33", usage: "Sidebar, headers, dark contrast panels" },
      { name: "Slate Sage Surface", role: "Contrast Surface", hex: "#A8BAAE", rgb: "168, 186, 174", usage: "Chart backgrounds and stat cards" },
      { name: "Terracotta Rust", role: "Primary CTA Accent", hex: "#DB714F", rgb: "219, 113, 79", usage: "Primary buttons, active states, highlights" },
      { name: "Golden Ochre", role: "Status Badge Accent", hex: "#DBC757", rgb: "219, 199, 87", usage: "Telemetry badges and notification pills" },
      { name: "Forest Dark Olive", role: "Secondary Dark Text", hex: "#454D41", rgb: "69, 77, 65", usage: "Subheadings and border accents" },
      { name: "Soft Pale Jade", role: "Accent Highlight", hex: "#B6C4BF", rgb: "182, 196, 191", usage: "Secondary status pills and charts" },
    ],
  },
  {
    id: "sage-minimal",
    name: "1. Sage & Terracotta Organic Minimal",
    inspiration: "Financial Freedom & Personal Finance UI",
    bg: "#AAAE9D",
    cardBg: "#C0C4B1",
    text: "#212516",
    mutedText: "#646352",
    accent: "#DB714F",
    secondaryAccent: "#DBC757",
    border: "#808572",
    fontHeading: "Inter, sans-serif",
    fontBody: "Plus Jakarta Sans, sans-serif",
    colors: [
      { name: "Muted Sage", role: "Primary Canvas", hex: "#AAAE9D", rgb: "170, 174, 157", usage: "Main background canvas" },
      { name: "Forest Olive", role: "Dark Canvas Header", hex: "#454D41", rgb: "69, 77, 65", usage: "Sidebar and dark panels" },
      { name: "Soft Sage Tint", role: "Surface Card", hex: "#C0C4B1", rgb: "192, 196, 177", usage: "Widget cards, modals, dialogs" },
      { name: "Terracotta Rust", role: "Primary Accent", hex: "#DB714F", rgb: "219, 113, 79", usage: "Primary CTA buttons, active state" },
      { name: "Golden Mustard", role: "Secondary Accent", hex: "#DBC757", rgb: "219, 199, 87", usage: "Badges, warnings, metrics" },
      { name: "Forest Charcoal", role: "Primary Text", hex: "#212516", rgb: "33, 37, 22", usage: "Headlines and high-contrast text" },
      { name: "Olive Grey", role: "Muted Text", hex: "#808572", rgb: "128, 133, 114", usage: "Captions and secondary text" },
      { name: "Pale Sage Light", role: "Dark Surface Text", hex: "#EBF1E5", rgb: "235, 241, 229", usage: "Light text on dark olive cards" },
    ],
  },
  {
    id: "aeonik-mint",
    name: "2. Aeonik Tech Mint & Soft Sage",
    inspiration: "Smart home identity utilizing Aeonik Fono (CoType Foundry)",
    bg: "#EBF1E5",
    cardBg: "#CFD4C9",
    text: "#222623",
    mutedText: "#858A80",
    accent: "#F6FAF1",
    secondaryAccent: "#444642",
    border: "#CCD0C7",
    fontHeading: "'Space Grotesk', monospace, sans-serif",
    fontBody: "Inter, sans-serif",
    colors: [
      { name: "Pale Mint Linen", role: "Primary Canvas", hex: "#EBF1E5", rgb: "235, 240, 229", usage: "Page background canvas" },
      { name: "Sage Grey Tint", role: "Card Surface", hex: "#CFD4C9", rgb: "207, 212, 201", usage: "Dashboard container panels" },
      { name: "Pure Light Mint", role: "Elevated Highlight", hex: "#F6FAF1", rgb: "246, 250, 241", usage: "Active highlight surface" },
      { name: "Slate Obsidian", role: "Primary Text", hex: "#222623", rgb: "34, 38, 35", usage: "Crisp headlines and icons" },
      { name: "Muted Sage Slate", role: "Muted Text", hex: "#858A80", rgb: "133, 138, 128", usage: "Captions and subtitles" },
      { name: "Pale Sage Divider", role: "Border Line", hex: "#CCD0C7", rgb: "204, 208, 199", usage: "Input outlines and dividers" },
    ],
  },
  {
    id: "sand-editorial",
    name: "3. Warm Sand & Terracotta Editorial",
    inspiration: "Plan・Do・See LP & SmartWorkArt UI",
    bg: "#ECE7DC",
    cardBg: "#E1DAD0",
    text: "#15120E",
    mutedText: "#6E6A65",
    accent: "#BF9B85",
    secondaryAccent: "#8B7467",
    border: "#CCC6BD",
    fontHeading: "Georgia, 'Times New Roman', serif",
    fontBody: "Plus Jakarta Sans, sans-serif",
    colors: [
      { name: "Warm Sandstone", role: "Primary Canvas", hex: "#ECE7DC", rgb: "236, 231, 220", usage: "Linen page background" },
      { name: "Light Beige Parchment", role: "Linen Surface", hex: "#E1DAD0", rgb: "225, 218, 208", usage: "Editorial section blocks" },
      { name: "Sandstone Greige", role: "Border Greige", hex: "#CCC6BD", rgb: "204, 198, 189", usage: "Subtle borders and dividers" },
      { name: "Terracotta Tan", role: "Primary Accent", hex: "#BF9B85", rgb: "191, 155, 133", usage: "Editorial buttons and tags" },
      { name: "Warm Mocha", role: "Secondary Accent", hex: "#8B7467", rgb: "139, 116, 103", usage: "Secondary badges and text" },
      { name: "Espresso Dark", role: "Primary Text", hex: "#15120E", rgb: "21, 18, 14", usage: "Serif headlines and dark text" },
      { name: "Warm Taupe", role: "Muted Text", hex: "#6E6A65", rgb: "110, 106, 101", usage: "Dates, subtitles, and captions" },
    ],
  },
  {
    id: "tactile-skeuo",
    name: "4. Tactile Skeuomorphism & Metallic Silver",
    inspiration: "Skeuomorphism is Back tactile UI",
    bg: "#DEE2E5",
    cardBg: "#C9CDCF",
    text: "#010102",
    mutedText: "#3E3C3F",
    accent: "#010102",
    secondaryAccent: "#B8B6B8",
    border: "#B8B6B8",
    fontHeading: "Inter, system-ui, sans-serif",
    fontBody: "Inter, sans-serif",
    colors: [
      { name: "Metallic Silver", role: "Primary Canvas", hex: "#DEE2E5", rgb: "222, 226, 229", usage: "Aluminum backdrop" },
      { name: "Tactile Steel", role: "Bezel Surface", hex: "#B8B6B8", rgb: "184, 182, 184", usage: "Button gradients and bezels" },
      { name: "Slate Shadow", role: "Inset Shadow", hex: "#242225", rgb: "36, 34, 37", usage: "Drop shadows and toggle grooves" },
      { name: "Pure Obsidian", role: "Primary Accent", hex: "#010102", rgb: "1, 1, 2", usage: "High-gloss active buttons" },
      { name: "Charcoal Steel", role: "Text & Labels", hex: "#3E3C3F", rgb: "62, 60, 63", usage: "Subtle inset labels and icons" },
    ],
  },
  {
    id: "dark-emerald",
    name: "5. Dark Emerald & Obsidian Brutalist",
    inspiration: "Japan Typography Day 12 & Statistics UI",
    bg: "#192121",
    cardBg: "#A8BAAE",
    text: "#010303",
    mutedText: "#425353",
    accent: "#B6C4BF",
    secondaryAccent: "#627168",
    border: "#627168",
    fontHeading: "'Space Grotesk', monospace, sans-serif",
    fontBody: "Inter, sans-serif",
    colors: [
      { name: "Obsidian Teal", role: "Primary Canvas", hex: "#192121", rgb: "25, 33, 33", usage: "Dark mode background" },
      { name: "Slate Sage Surface", role: "Card Surface", hex: "#A8BAAE", rgb: "168, 186, 174", usage: "Contrast cards and chart panels" },
      { name: "Soft Pale Jade", role: "Secondary Card", hex: "#B6C4BF", rgb: "182, 196, 191", usage: "Stat widget card backgrounds" },
      { name: "Pitch Black", role: "Primary Dark Text", hex: "#010303", rgb: "1, 3, 3", usage: "High contrast dark headline text" },
      { name: "Dark Slate Pine", role: "Accent & Dividers", hex: "#627168", rgb: "98, 113, 104", usage: "Grid lines and data plots" },
    ],
  },
];

export default function SDSDesignSystem() {
  const [activeTheme, setActiveTheme] = useState<ThemePreset>(THEME_PRESETS[0]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sampleText, setSampleText] = useState<string>("Shopify Dev Studio UI System");
  const [fontSize, setFontSize] = useState<number>(36);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto font-sans transition-colors duration-300"
         style={{ backgroundColor: activeTheme.bg, color: activeTheme.text }}>
      
      {/* Header Banner */}
      <div className="mb-12 border-b pb-8" style={{ borderColor: activeTheme.border }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border"
                 style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border, color: activeTheme.text }}>
              <Sparkles className="w-3.5 h-3.5" /> Reference Extracted from /SDS ui
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3"
                style={{ fontFamily: activeTheme.fontHeading }}>
              SDS UI Design System & Palettes
            </h1>
            <p className="text-sm md:text-base max-w-2xl opacity-80" style={{ color: activeTheme.mutedText }}>
              Complete reference guide documenting exact hex codes, RGB metrics, font typography pairings, and UI components extracted from reference visual designs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a href="file:///Users/parth/Downloads/Projects/Random/Shopifydevstudio/SDS_UI_DESIGN_SYSTEM.md"
               target="_blank"
               rel="noreferrer"
               className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm border"
               style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border, color: activeTheme.text }}>
              <Layout className="w-4 h-4" /> View Spec Document
            </a>
          </div>
        </div>
      </div>

      {/* Theme Selector Tabs */}
      <div className="mb-12">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-75">
          Select Design Theme Preset (5 Reference Styles)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {THEME_PRESETS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTheme(t)}
              className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden group ${
                activeTheme.id === t.id ? "ring-2 ring-offset-2 scale-[1.02] shadow-md" : "hover:opacity-90"
              }`}
              style={{
                backgroundColor: t.bg,
                borderColor: t.border,
                color: t.text,
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: t.cardBg }}>
                  {t.id.split("-")[0]}
                </span>
                <div className="flex -space-x-1">
                  <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: t.accent }} />
                  <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: t.secondaryAccent }} />
                  <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: t.cardBg }} />
                </div>
              </div>
              <h3 className="font-bold text-sm leading-snug mb-1">{t.name.split(". ")[1]}</h3>
              <p className="text-xs opacity-70 line-clamp-1">{t.inspiration}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Color Palette Grid */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Palette className="w-5 h-5" /> Extracted Hex Color Palette ({activeTheme.colors.length} Colors)
          </h2>
          <span className="text-xs opacity-70">Click any card to copy hex code</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeTheme.colors.map((c) => (
            <div
              key={c.hex}
              onClick={() => handleCopy(c.hex)}
              className="p-5 rounded-xl border cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg relative group"
              style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-lg border shadow-inner flex items-center justify-center"
                  style={{ backgroundColor: c.hex, borderColor: "rgba(0,0,0,0.15)" }}
                />
                <button
                  className="p-2 rounded-lg transition-colors border"
                  style={{ backgroundColor: activeTheme.bg, borderColor: activeTheme.border }}
                >
                  {copiedHex === c.hex ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 opacity-70" />}
                </button>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 block mb-0.5">{c.role}</span>
                <h4 className="font-bold text-base mb-1">{c.name}</h4>
                <div className="flex items-center justify-between font-mono text-xs font-semibold">
                  <span>{c.hex}</span>
                  <span className="opacity-50">RGB({c.rgb})</span>
                </div>
                <p className="text-xs mt-2 opacity-75 border-t pt-2" style={{ borderColor: activeTheme.border }}>
                  {c.usage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Preview Section */}
      <div className="mb-16 p-6 md:p-8 rounded-2xl border" style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b" style={{ borderColor: activeTheme.border }}>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Type className="w-5 h-5" /> Typography & Font Pairing Spec
            </h2>
            <p className="text-xs md:text-sm opacity-75 mt-1">
              Heading: <span className="font-bold font-mono">{activeTheme.fontHeading}</span> | Body: <span className="font-bold font-mono">{activeTheme.fontBody}</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Sliders className="w-4 h-4 opacity-60" />
            <input
              type="range"
              min="20"
              max="64"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-32 accent-neutral-800"
            />
            <span className="font-mono text-xs font-bold w-8">{fontSize}px</span>
          </div>
        </div>

        <div className="mb-8">
          <input
            type="text"
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            className="w-full p-3 rounded-lg border text-sm font-medium mb-6 bg-transparent"
            style={{ borderColor: activeTheme.border }}
            placeholder="Type custom text specimen..."
          />

          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60 block mb-1">Display Title Specimen</span>
              <p style={{ fontFamily: activeTheme.fontHeading, fontSize: `${fontSize}px`, lineHeight: 1.1 }} className="font-extrabold tracking-tight">
                {sampleText}
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60 block mb-1">Section Heading Specimen</span>
              <p style={{ fontFamily: activeTheme.fontHeading, fontSize: `${Math.round(fontSize * 0.7)}px` }} className="font-bold">
                Earthy Minimalist Aesthetics for Modern Commerce
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60 block mb-1">Body Text Specimen</span>
              <p style={{ fontFamily: activeTheme.fontBody }} className="text-sm md:text-base leading-relaxed max-w-3xl opacity-90">
                Designed for Shopify Dev Studio. Extracted from original visual art assets, featuring high-contrast color balances, subtle muted backgrounds, and crisp typography scale.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Interactive UI Component Mockups */}
      <div className="mb-16">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Layers className="w-5 h-5" /> Component Mockup Showcase (Applied Theme)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Metric Widget */}
          <div className="p-6 rounded-2xl border shadow-sm flex flex-col justify-between"
               style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border }}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                      style={{ backgroundColor: activeTheme.bg, borderColor: activeTheme.border }}>
                  Financial Freedom Metric
                </span>
                <span className="text-xs font-bold" style={{ color: activeTheme.accent }}>+24.8%</span>
              </div>
              <p className="text-xs opacity-70 mb-1">Total Studio Revenue</p>
              <h3 className="text-3xl font-extrabold tracking-tight mb-4">$148,920.00</h3>
            </div>
            <div className="pt-4 border-t flex items-center justify-between text-xs" style={{ borderColor: activeTheme.border }}>
              <span className="opacity-70">Target: $200,000</span>
              <button className="px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm transition-all"
                      style={{ backgroundColor: activeTheme.accent, color: "#ffffff" }}>
                View Analytics
              </button>
            </div>
          </div>

          {/* Card 2: Skeuomorphic / Tactile Control Card */}
          <div className="p-6 rounded-2xl border shadow-sm"
               style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border }}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-sm">Smart Telemetry Hub</h4>
              <Smartphone className="w-4 h-4 opacity-70" />
            </div>
            <p className="text-xs opacity-75 mb-6">Aeonik Fono inspired telemetry control widget with tactile actions.</p>
            <div className="space-y-3">
              <button className="w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-between border shadow-inner transition-transform active:scale-[0.98]"
                      style={{ backgroundColor: activeTheme.bg, borderColor: activeTheme.border }}>
                <span>Activate Optimization</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="p-3 rounded-xl border flex items-center justify-between text-xs"
                   style={{ backgroundColor: activeTheme.bg, borderColor: activeTheme.border }}>
                <span className="opacity-70">System State</span>
                <span className="font-mono font-bold px-2 py-0.5 rounded text-[10px]" style={{ backgroundColor: activeTheme.accent, color: "#fff" }}>
                  ONLINE
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Editorial Quote / Banner */}
          <div className="p-6 rounded-2xl border shadow-sm flex flex-col justify-between"
               style={{ backgroundColor: activeTheme.cardBg, borderColor: activeTheme.border }}>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 block mb-2">Editorial Style</span>
              <p className="italic text-base md:text-lg mb-4" style={{ fontFamily: activeTheme.fontHeading }}>
                “Simplicity is about subtracting the obvious and adding the meaningful.”
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: activeTheme.border }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" style={{ backgroundColor: activeTheme.accent, color: "#fff" }}>
                SD
              </div>
              <div>
                <p className="text-xs font-bold">Shopify Dev Studio</p>
                <p className="text-[10px] opacity-60">Design Architecture 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
