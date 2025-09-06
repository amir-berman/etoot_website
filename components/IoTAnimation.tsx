// components/IoTAnimation.tsx
"use client";
import React from "react";

// דוגמה: אם השתמשת בלוטי/וידאו, הוסף כאן את אותו הקוד שהיה בתוך IoTEcosystemSection
// החלף את התוכן בפועל לקוד האנימציה שלך.
export default function IoTAnimation() {
  return (
    <section className="w-full py-10 md:py-16">
      <div className="container mx-auto px-4">
        <div className="rounded-2xl border border-zinc-800 p-4 md:p-8 bg-black/40">
          {/* BEGIN: ANIMATION */}
          <div className="hidden sm:block">
            {/* הדבק כאן את ה-<Lottie/> או <video/> שהיה בסקשן ה-IoT למצב דסקטופ */}
            {/* <Lottie animationData={...} loop autoplay /> */}
          </div>

          {/* מובייל: תמונת תחליף */}
          <div className="block sm:hidden">
            {/* החלף לנתיב התמונה הנכונה מתוך /public */}
            <img
              src="/mobile/iot-animation-fallback.png"
              alt="IoT animation (mobile)"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
          {/* END: ANIMATION */}
        </div>
      </div>
    </section>
  );
}
