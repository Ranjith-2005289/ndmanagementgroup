"use client";

import { m } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

// Set after the first page has mounted in the browser. The initial page load
// is shown immediately (so the hero paints at once and server and client
// markup match); later client-side navigations get a restrained fade.
let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <m.div
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
