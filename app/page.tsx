"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Heart,
  Sparkles,
  Star,
  Instagram,
  Zap,
  Leaf,
  Coffee,
  BatteryCharging,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ──────────────────────────── floating candy particles ──────── */
const PARTICLES = [
  { emoji: "🍬", left: "5%", duration: "14s", delay: "0s", size: "text-2xl" },
  { emoji: "🍓", left: "15%", duration: "11s", delay: "2s", size: "text-xl" },
  { emoji: "🐻", left: "25%", duration: "16s", delay: "4s", size: "text-lg" },
  { emoji: "🍊", left: "35%", duration: "13s", delay: "1s", size: "text-2xl" },
  { emoji: "💖", left: "45%", duration: "15s", delay: "3s", size: "text-xl" },
  { emoji: "🍇", left: "55%", duration: "12s", delay: "5s", size: "text-lg" },
  { emoji: "⚡", left: "65%", duration: "14s", delay: "2.5s", size: "text-xl" },
  { emoji: "🍒", left: "75%", duration: "11s", delay: "1.5s", size: "text-2xl" },
  { emoji: "🍭", left: "85%", duration: "16s", delay: "4.5s", size: "text-lg" },
  { emoji: "✨", left: "92%", duration: "13s", delay: "0.5s", size: "text-xl" },
];

/* ──────────────────────────── countdown target ─────────────── */
const LAUNCH_DATE = new Date("2026-04-01T00:00:00");

function useCountdown() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, LAUNCH_DATE.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

/* ──────────────────────────── countdown tile ──────────────── */
function CountdownTile({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white/60   text-2xl font-bold shadow-lg backdrop-blur-sm sm:h-20 sm:w-20 sm:text-3xl ${color}`}
      >
        <span className="drop-shadow-sm">
          {String(value).padStart(2, "0")}
        </span>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent" />
      </div>
      <span className="  text-[0.65rem] font-semibold uppercase tracking-widest text-candy-rose/70 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

/* ──────────────────────────── feature card ─────────────────── */
function FeatureCard({
  icon: Icon,
  title,
  description,
  accentColor,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  accentColor: string;
  delay: string;
}) {
  return (
    <div
      className={`group relative flex flex-col items-center gap-3 rounded-2xl border border-white/50 bg-white/40 px-5 py-6 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white/60 hover:shadow-md hover:-translate-y-1`}
      style={{ animationDelay: delay }}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentColor} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="size-5 text-white" />
      </div>
      <h3 className=" text-sm font-bold text-foreground/90">
        {title}
      </h3>
      {/* <p className="text-xs leading-relaxed text-foreground/55">{description}</p> */}
    </div>
  );
}

/* ──────────────────────────── sparkle decoration ───────────── */
function SparkleDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`animate-float-up absolute bottom-0 ${p.size} select-none opacity-0`}
          style={
            {
              left: p.left,
              "--duration": p.duration,
              "--delay": p.delay,
            } as React.CSSProperties
          }
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

/* ──────────────────────────── main page ────────────────────── */
export default function ComingSoonPage() {
  const countdown = useCountdown();

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gradient-to-b from-candy-cream via-background to-candy-pink/20 font-sans">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-candy-pink/20 blur-3xl" />
        <div className="absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-candy-lavender/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-candy-peach/25 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-candy-mint/15 blur-3xl" />
      </div>

      {/* Floating particles */}
      <SparkleDecor />

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-12 sm:py-20">
        {/* Badge */}
        <Badge
          variant="secondary"
          className="mb-8 animate-bounce-gentle gap-1.5 rounded-full border-candy-pink/30 bg-candy-pink/10 px-4 py-1.5   text-xs font-semibold text-candy-rose shadow-sm"
        >
          <Sparkles className="size-3" />
          กัมมี่ฟังก์ชันนวัตกรรมใหม่
        </Badge>

        {/* Logo */}
        <div className="relative mb-6">
          <div className="animate-pulse-soft absolute -inset-8 rounded-full bg-candy-pink/10 blur-2xl" />
          <Image
            src="/gumon-logo.png"
            alt="GUMON — Innovative Functional Gummy for Energy & Recovery"
            width={420}
            height={220}
            priority
            className="relative bg-transparent drop-shadow-xl rounded-xl"
          />
        </div>

        {/* Tagline */}
        <h1 className="mb-3 text-center   text-3xl font-bold tracking-tight text-candy-rose sm:text-4xl md:text-5xl">
          เพิ่มพลัง & ฟื้นฟูร่างกาย
          <br />
          <span className="bg-gradient-to-r from-candy-rose via-candy-coral to-candy-orange bg-clip-text text-transparent">
            อร่อยแบบไม่เคยมีมาก่อน
          </span>
        </h1>
        <p className="mb-10 max-w-lg text-center text-base leading-relaxed text-foreground/70 sm:text-lg">
          กัมมี่เชิงฟังก์ชันสุดน่ารัก ที่ช่วยเพิ่มพลังและฟื้นฟูร่างกาย
          โดยไม่ต้องพึ่งคาเฟอีน — ออกแบบมาเพื่อนักศึกษาและคนรุ่นใหม่โดยเฉพาะ
        </p>

        {/* Feature cards */}
        <div className="mb-12 grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <FeatureCard
            icon={Zap}
            title="ไร้คาเฟอีน"
            description="สดชื่นยั่งยืน ไม่ใจสั่น ไม่ Crash"
            accentColor="bg-candy-orange"
            delay="0s"
          />
          <FeatureCard
            icon={BatteryCharging}
            title="ฟื้นฟูหลังสังสรรค์"
            description="ฟื้นฟูร่างกาย หลังสังสรรค์ในเช้าวันใหม่"
            accentColor="bg-candy-grape"
            delay="0.1s"
          />
          <FeatureCard
            icon={Leaf}
            title="สารสกัดธรรมชาติ"
            description="วิตามินบีรวมและสารสกัดจากธรรมชาติ"
            accentColor="bg-emerald-400"
            delay="0.2s"
          />
          <FeatureCard
            icon={Coffee}
            title="พกพาง่าย"
            description="ทานได้ทุกที่ ไม่ต้องชง ไม่ต้องแช่เย็น"
            accentColor="bg-candy-rose"
            delay="0.3s"
          />
        </div>

        {/* Countdown */}
        {/* <p className="mb-4 text-sm font-semibold tracking-widest text-candy-rose/60">
          นับถอยหลังสู่ 1 เม.ย.
        </p>
        <div className="mb-12 flex gap-3 sm:gap-5">
          <CountdownTile
            value={countdown.days}
            label="วัน"
            color="bg-candy-pink/30 text-candy-rose"
          />
          <CountdownTile
            value={countdown.hours}
            label="ชั่วโมง"
            color="bg-candy-peach/40 text-candy-orange"
          />
          <CountdownTile
            value={countdown.minutes}
            label="นาที"
            color="bg-candy-lavender/30 text-candy-grape"
          />
          <CountdownTile
            value={countdown.seconds}
            label="วินาที"
            color="bg-candy-mint/30 text-emerald-600"
          />
        </div> */}

        {/* LINE CTA */}
        <div className="flex w-full max-w-md flex-col items-center gap-3">
          <p className="text-center text-sm font-semibold text-candy-rose/80">
            ติดต่อเราผ่าน LINE เพื่อรับข่าวสารก่อนใคร
          </p>
          <a
            href="https://line.me/R/ti/p/@141iliod"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[#06C755] px-8 text-lg font-bold text-white shadow-lg transition-all hover:bg-[#05b54e] hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-7 shrink-0"
            >
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
            <span>LINE: @141iliod</span>
          </a>
          <p className="text-xs text-foreground/40">
            แชทกับเราได้เลย ตอบทุกคำถาม
          </p>
        </div>

      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full py-6 text-center">
        <p className="  text-xs text-candy-rose/40">
          &copy; 2026 GUMON. สงวนลิขสิทธิ์ทุกประการ สร้างด้วย{" "}
          <Heart className="inline size-3 text-candy-rose/50" /> จากขอนแก่น
          ประเทศไทย
        </p>
      </footer>
    </div>
  );
}
