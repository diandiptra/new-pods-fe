import GridShape from "@/components/common/GridShape";
import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";

import { ThemeProvider } from "@/context/ThemeContext";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
      <ThemeProvider>
        <div className="relative flex lg:flex-row w-full h-screen justify-center flex-col  dark:bg-gray-900 sm:p-0">
          {children}
          <div className="lg:w-1/2 w-full h-full bg-brand-950 dark:bg-white/5 lg:grid items-center hidden">
            <div className="relative items-center justify-center  flex z-1">
              {/* <!-- ===== Common Grid Shape Start ===== --> */}
              <GridShape />
              <Link href="/" className="block mb-4 text-center">
                <h1 className="text-3xl font-bold text-white dark:text-white">
                  PReS
                </h1>

                <p className="text-xs text-gray-300 dark:text-white/60 mt-1">
                  Procurement Request System
                </p>

                <div className="mt-4 space-y-2 flex flex-col items-center overflow-hidden">
                  <div className="h-1 w-40 bg-white/30 animate-[slide_2s_ease-in-out_infinite] rounded"></div>
                  <div className="h-1 w-28 bg-white/30 animate-[slide_2s_ease-in-out_infinite] delay-150 rounded"></div>
                  <div className="h-1 w-36 bg-white/30 animate-[slide_2s_ease-in-out_infinite] delay-300 rounded"></div>
                </div>
              </Link>
            </div>
          </div>
          <div className="fixed bottom-6 right-6 z-50 hidden sm:block">
            <ThemeTogglerTwo />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
