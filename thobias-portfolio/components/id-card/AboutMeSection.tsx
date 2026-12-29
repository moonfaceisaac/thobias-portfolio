"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import aboutMeSvg from "../../assets/svg/about-me2.svg";
import idCardSvg from "../../assets/svg/id-card-final-4-nospec.svg";
import specText from "../../assets/svg/specialization-text.svg";
import paperclipSvg from "../../assets/svg/paperclip-clipped.svg";
import paperclipUnclipSvg from "../../assets/svg/paperclip-unclipped.svg";
import cardTexture from "../../assets/textures/card-texture.png";
import thobiasPic from "../../assets/screenshots/thobiaspic.webp";
import businessCard from "../../assets/svg/business-card-no-logo-final.svg";

import SocialLogo from "./SocialLogo";
import StickyNoteHighlights from "./StickyNoteHighlights";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Contact Logos
import linkedinSVG from "../../assets/svg/linkedin-final.svg";
import githubSVG from "../../assets/svg/github-logo-final.svg";
import emailSVG from "../../assets/svg/email-open-final.svg";
import instagramSVG from "../../assets/svg/instagram-final.svg";

const ANCHOR_H = 380;
const DESKTOP_W = 980;
const DESKTOP_H_UNCLIPPED = 720;
const MOBILE_W = 500;
const MOBILE_H_UNCLIPPED = 1080;

interface AboutMeSectionProps {
  isUnclipped: boolean;
  cardSpring?: { stiffness: number; damping: number; mass: number };
  clipSpring?: { stiffness: number; damping: number };
}

export default function AboutMeSection({
  isUnclipped,
  cardSpring = { stiffness: 60, damping: 16, mass: 1.05 },
  clipSpring = { stiffness: 50, damping: 21 },
}: AboutMeSectionProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const designW = isDesktop ? DESKTOP_W : MOBILE_W;
  const designH = isUnclipped
    ? isDesktop
      ? DESKTOP_H_UNCLIPPED
      : MOBILE_H_UNCLIPPED
    : ANCHOR_H;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const update = () => setScale(el.clientWidth / designW);
    update();

    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, [designW]);

  const springTransition = {
    type: "spring" as const,
    stiffness: cardSpring.stiffness,
    damping: cardSpring.damping,
    mass: cardSpring.mass,
  };

  return (
    <section className="w-full max-w-4xl mx-auto flex flex-col items-center">
      {/* Subtle interaction hint */}
      <p className="font-mono text-xs text-white/55 tracking-wide text-center mb-2">
        {isUnclipped
          ? "↑ Scroll back up to re-clip"
          : "↓ Scroll down to unclip Business Card & About Me"}
      </p>

      {/* Scaled physical desk stage — no height transition to avoid 60fps layout reflow */}
      <div
        ref={wrapperRef}
        className={`relative w-full mx-auto ${
          isDesktop ? "max-w-[960px]" : "max-w-[500px]"
        }`}
        style={{ height: designH * scale }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width: designW,
            height: designH,
            transform: `scale(${scale})`,
          }}
        >
          {/* Fixed top anchor so ID Card never jumps when wrapper height expands */}
          <div
            className="relative w-full flex items-center justify-center pt-4"
            style={{ height: ANCHOR_H }}
          >
            {/* Paperclip */}
            <motion.div
              className="absolute z-50 pointer-events-none will-change-transform"
              initial={false}
              animate={
                isUnclipped
                  ? { x: 195, y: -145, rotate: 35, scale: 2 }
                  : { x: -75, y: -135, rotate: 0, scale: 2 }
              }
              transition={{
                type: "spring",
                stiffness: clipSpring.stiffness,
                damping: clipSpring.damping,
              }}
            >
              <motion.div
                className="will-change-transform"
                animate={
                  isUnclipped
                    ? { rotate: 0 }
                    : { rotate: [0, -10, 10, -10, 10, 0] }
                }
                transition={
                  isUnclipped
                    ? { duration: 0.2 }
                    : {
                        duration: 0.6,
                        repeat: Infinity,
                        repeatDelay: 1.4,
                        ease: "easeInOut",
                      }
                }
              >
                <Image
                  src={isUnclipped ? paperclipUnclipSvg : paperclipSvg}
                  alt="Paperclip"
                  width={15}
                  height={65}
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Thobias photo (rides on top of ID Card) */}
            <motion.div
              className="absolute z-40 pointer-events-none"
              initial={false}
              animate={{ x: -120, y: -50, scale: 1 }}
              transition={springTransition}
            >
              <div className="relative w-[180px] h-[160px]">
                <Image
                  src={thobiasPic}
                  alt="Thobias Image"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>

            {/* Specialization highlighter + text (rides on top of ID Card) */}
            <motion.div
              className="absolute z-40 pointer-events-none translate-y-20 translate-x-43"
              initial={false}
              animate={{ x: -120, y: -50, scale: 0.9 }}
              transition={springTransition}
            >
              <div className="relative w-[180px] h-[160px]">
                <svg
                  viewBox="0 0 200 160"
                  className="absolute inset-0 w-full h-full pointer-events-none z-0"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M10,80 Q90,80 170,80"
                    stroke="#81f871"
                    strokeWidth={64}
                    strokeLinecap="square"
                    strokeDasharray={1}
                    pathLength={1}
                    fill="none"
                    opacity={0.4}
                    initial={{ strokeDashoffset: 1 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M10,80 Q90,80 170,80"
                    stroke="#81f871"
                    strokeWidth={48}
                    strokeLinecap="square"
                    strokeDasharray={1}
                    pathLength={1}
                    fill="none"
                    initial={{ strokeDashoffset: 1 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                </svg>
                <Image
                  src={specText}
                  alt="Specialization Text"
                  fill
                  className="object-contain relative z-10"
                  priority
                />
              </div>
            </motion.div>

            {/* LAYER 1 (Top): Computing License ID Card */}
            <motion.div
              className="absolute z-30 will-change-transform"
              initial={false}
              animate={{ x: 0, y: 0, scale: 1 }}
              transition={springTransition}
            >
              <div className="relative w-[500px] h-[520px]">
                <Image
                  src={idCardSvg}
                  alt="Thobias Computing License ID Card"
                  fill
                  className="object-contain"
                  priority
                />
                <div className="absolute inset-0 pointer-events-none opacity-100 mix-blend-overlay">
                  <Image
                    src={cardTexture}
                    alt="Card texture"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>

            {/* LAYER 2: Business Card — Desktop: down-left | Mobile: 3rd (y: 710) */}
            <motion.div
              className="absolute z-20 will-change-transform"
              initial={false}
              animate={
                isUnclipped
                  ? isDesktop
                    ? { x: -240, y: 340, rotate: -1 }
                    : { x: 0, y: 710, rotate: 0 }
                  : { x: 0, y: 0, rotate: 0 }
              }
              transition={springTransition}
            >
              <div className="relative z-10 w-[500px] h-[520px]">
                <Image
                  src={businessCard}
                  alt="Thobias business card"
                  fill
                  className="object-contain"
                  priority
                />
                <div className="absolute inset-0 pointer-events-none opacity-100 mix-blend-overlay">
                  <Image
                    src={cardTexture}
                    alt="Card texture"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* GITHUB */}
                <SocialLogo
                  href="https://github.com/moonfaceisaac"
                  src={githubSVG}
                  alt="Github"
                  label="Github profile"
                  className="translate-y-69 translate-x-10"
                  isUnclipped={isUnclipped}
                  delayIndex={0}
                />
                <a
                  href="https://github.com/moonfaceisaac"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Github profile"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute w-[46%] h-[5%] cursor-pointer z-20 translate-y-70 translate-x-20"
                />

                {/* LINKEDIN */}
                <SocialLogo
                  href="https://www.linkedin.com/in/thobias-zandisko-panjaitan-437452225"
                  src={linkedinSVG}
                  alt="LinkedIn"
                  label="LinkedIn profile"
                  className="translate-y-78 translate-x-10"
                  isUnclipped={isUnclipped}
                  delayIndex={1}
                />
                <a
                  href="https://www.linkedin.com/in/thobias-zandisko-panjaitan-437452225"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute w-[65%] h-[5%] cursor-pointer z-20 translate-y-80 translate-x-20"
                />

                {/* EMAIL */}
                <SocialLogo
                  href="mailto:thoxir058@gmail.com"
                  src={emailSVG}
                  alt="Email"
                  label="Email Address"
                  className="translate-y-86 translate-x-10"
                  isUnclipped={isUnclipped}
                  delayIndex={2}
                />
                <a
                  href="mailto:thoxir058@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email to Thobias"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute w-[30%] h-[5%] cursor-pointer z-20 translate-y-88 translate-x-20"
                />

                {/* INSTAGRAM */}
                <SocialLogo
                  href="https://www.instagram.com/thobtobitob"
                  src={instagramSVG}
                  alt="Instagram"
                  label="Instagram Profile"
                  className="translate-y-94 translate-x-10"
                  isUnclipped={isUnclipped}
                  delayIndex={3}
                />
                <a
                  href="https://www.instagram.com/thobtobitob"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Instagram profile"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute w-[20%] h-[5%] cursor-pointer z-20 translate-y-95 translate-x-20"
                />
              </div>
            </motion.div>

            {/* LAYER 3: About Me Sheet — Desktop: down-right | Mobile: 2nd (y: 355) */}
            <motion.div
              className="absolute z-10 will-change-transform"
              initial={false}
              animate={
                isUnclipped
                  ? isDesktop
                    ? { x: 240, y: 340, rotate: 1 }
                    : { x: 0, y: 355, rotate: 0 }
                  : { x: 0, y: 0, rotate: 0 }
              }
              transition={springTransition}
            >
              <div className="relative w-[520px] h-[500px]">
                <Image
                  src={aboutMeSvg}
                  alt="About Me Document Sheet"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Thumbtacked Sticky-Note Highlights below the stack */}
      <StickyNoteHighlights />
    </section>
  );
}
