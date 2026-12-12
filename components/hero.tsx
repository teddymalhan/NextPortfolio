"use client";

import Image from "next/image";
import { useMountedReveal } from "@/components/ui/reveal";
import { InstantHighlighter } from "@/components/fancy/text/instant-highlighter";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { ChevronDown } from "lucide-react";
import { usePortfolioSounds } from "@/components/sound-effects";
import { scrollToSection } from "./navigation-sections";

export function Hero({ isResumeVisible, resumePath }: { isResumeVisible: boolean; resumePath: string | null }) {
  const isShown = useMountedReveal();
  const { playClick, playSlideDown } = usePortfolioSounds();

  return (
    <section
      id="home"
      className="relative min-h-screen h-dvh w-full overflow-hidden flex items-center justify-center"
    >
      <div className="relative z-10 container mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className={`mx-auto max-w-5xl text-center t-stagger ${isShown ? "is-shown" : ""}`}>
          <h1 className="t-stagger-line t-stagger-line--1 text-6xl tracking-tighter text-balance sm:text-6xl md:text-7xl lg:text-7xl font-bold mb-6 text-foreground drop-shadow-lg">
            <span className="relative inline-flex flex-wrap items-center justify-center gap-2">
              <span className="text-foreground drop-shadow-md">
                hi!
              </span>
              <span className="text-foreground drop-shadow-md">
                i&apos;m teddy!
              </span>
              <span
                style={{ transformOrigin: "70% 70%", display: "inline-block", transform: "rotate(20deg)" }}
              >
                👋
              </span>
            </span>
          </h1>

          <p className="t-stagger-line t-stagger-line--2 text-foreground/90 text-2xl md:text-3xl mb-4 font-semibold drop-shadow-md">
            currently @{" "}
            <span className="inline-flex items-center gap-1">
              <Image
                src="/tinder-logo.svg"
                alt=""
                width={20}
                height={20}
                className="w-5 h-5"
                decoding="async"
                unoptimized
              />
              <InstantHighlighter
                highlightColor="rgb(255, 32, 39)"
                className="text-white px-2 py-1 rounded font-bold"
              >
                tinder
              </InstantHighlighter>
            </span>{" "}
            btw
          </p>

          <p className="t-stagger-line t-stagger-line--3 text-foreground/90 text-2xl md:text-3xl mb-8 font-semibold drop-shadow-md">
            prev. swe intern at{" "}
            <span className="inline-flex items-center gap-1">
              <Image
                src="/ea-logo.jpg"
                alt="EA logo"
                width={20}
                height={20}
                className="w-5 h-5 rounded-full"
                decoding="async"
                unoptimized
              />
              <InstantHighlighter
                highlightColor="rgb(37, 99, 235)"
                className="text-white px-2 py-1 rounded font-bold"
              >
                electronic arts
              </InstantHighlighter>
            </span>{" "}
            &{" "}
            <span className="inline-flex items-center gap-1">
              <Image
                src="/dialpad-logo.jpg"
                alt="Dialpad logo"
                width={20}
                height={20}
                className="w-5 h-5 rounded"
                decoding="async"
                unoptimized
              />
              <InstantHighlighter
                highlightColor="rgb(147, 51, 234)"
                className="text-white px-2 py-1 rounded font-bold"
              >
                dialpad
              </InstantHighlighter>
            </span>
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {isResumeVisible && resumePath && (
              <InteractiveHoverButton
                onClick={() => {
                  playClick();
                  window.open(resumePath, "_blank", "noopener,noreferrer");
                }}
                className="bg-teal-700 hover:bg-amber-600 text-white font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-0 [&>div>div]:bg-white [&>div>div]:opacity-90 [&>div:last-child]:bg-amber-600 [&>div:last-child]:text-white"
              >
                View My Resume
              </InteractiveHoverButton>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          playSlideDown();
          scrollToSection("experience");
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 group cursor-pointer"
        aria-label="Scroll to experience"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            scroll
          </span>
          <div className="relative">
            <ChevronDown 
              className="h-6 w-6 text-muted-foreground animate-bounce group-hover:text-foreground transition-colors duration-300" 
              strokeWidth={1.5}
            />
          </div>
        </div>
      </button>
    </section>
  );
}
