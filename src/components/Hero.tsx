"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react";

function DoorContent() {
  return <div className="door-content">
    <div className="hero-intro"><p>Systems engineer.<br />Product thinker.</p><p className="intro-note">Good systems make<br />room for better things.</p></div>
    <div className="hero-name"><span>KELVIN</span><span>ADONGO<span className="name-period">.</span></span></div>
    <div className="hero-bottom"><span>Automation, considered.<br />Design, with purpose.</span><span className="meet-label">Meet Kelvin <ArrowDownRight size={20} /></span></div>
  </div>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const openedRef = useRef(false);
  const focusAfterReveal = useRef(false);
  const workLink = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", value => {
    const next = value >= .72;
    if (next !== openedRef.current) { openedRef.current = next; setOpened(next); }
  });
  const left = useTransform(scrollYProgress, [0, .14, .76, 1], ["0%", "0%", "-100.5%", "-100.5%"]);
  const right = useTransform(scrollYProgress, [0, .14, .76, 1], ["0%", "0%", "100.5%", "100.5%"]);
  const imageScale = useTransform(scrollYProgress, [.1, .78], [.88, 1]);
  const imageY = useTransform(scrollYProgress, [.1, .78], [80, 0]);
  const textOpacity = useTransform(scrollYProgress, [.5, .78], [0, 1]);
  const textY = useTransform(scrollYProgress, [.5, .78], [25, 0]);
  const nameY = useTransform(scrollYProgress, [0, .14], [18, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, .15, .25], [1, 1, 0]);
  const cueDisplay = useTransform(scrollYProgress, value => value < .25 ? "grid" : "none");
  const progressScale = useTransform(scrollYProgress, [0, .8], [0, 1]);
  useEffect(() => {
    if (opened && focusAfterReveal.current) {
      workLink.current?.focus({ preventScroll: true });
      focusAfterReveal.current = false;
    }
  }, [opened]);

  function revealPortrait() {
    if (!ref.current) return;
    focusAfterReveal.current = true;
    window.scrollTo({ top: ref.current.offsetTop + (ref.current.offsetHeight - window.innerHeight) * .9, behavior: reduce ? "instant" : "smooth" });
  }

  return <section id="home" className={`hero ${reduce ? "hero-static" : ""}`} ref={ref} aria-label="Introducing Kelvin Adongo">
    <h1 className="sr-only">Kelvin Adongo. Systems and Automation Engineer.</h1>
    <div className="hero-stage">
      <div className="portrait-scene" aria-hidden={!reduce && !opened} {...(!reduce && !opened ? { inert: "" } : {})}>
        <motion.div className="portrait-name" style={reduce ? undefined : { opacity: textOpacity, y: textY }}>
          <p className="eyebrow">The person behind the systems</p>
          <h2>Kelvin<br />Adongo<span>.</span></h2>
          <p className="portrait-role">Systems &amp; Automation Engineer<br />with a product designer’s eye.</p>
        </motion.div>
        <motion.figure className="hero-portrait" style={reduce ? undefined : { scale: imageScale, y: imageY }}>
          <img src="/assets/adongo-kelvin.webp" alt="Kelvin Adongo standing in a gallery of West African art" width="1200" height="1049" fetchPriority="high" />
        </motion.figure>
        <motion.div className="portrait-facts" style={reduce ? undefined : { opacity: textOpacity, y: textY }}>
          <div><span className="fact-value">04</span><p>Selected projects<br />from concept to system</p></div>
          <div><span className="fact-value">1st</span><p>Campus Design-a-thon<br />November 2025</p></div>
        </motion.div>
        <motion.div className="portrait-caption" style={reduce ? undefined : { opacity: textOpacity }}><span>Based in Lagos. Building for people.</span><a href="#projects" ref={workLink} className="text-link">Explore the work <ArrowUpRight size={19} /></a></motion.div>
      </div>
      {!reduce && <>
        <div className="doors" aria-hidden="true">
          <motion.div className="door door-left" style={{ x: left }}><motion.div style={{ y: nameY }}><DoorContent /></motion.div></motion.div>
          <motion.div className="door door-right" style={{ x: right }}><motion.div style={{ y: nameY }}><DoorContent /></motion.div></motion.div>
        </div>
        <motion.button className="meet-button" onClick={revealPortrait} style={{ opacity: cueOpacity, display: cueDisplay }} aria-label="Open the introduction and meet Kelvin"><ArrowDown size={21} /></motion.button>
        <motion.div className="hero-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
      </>}
    </div>
  </section>;
}

