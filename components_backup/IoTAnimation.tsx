// components/IoTAnimation.tsx
"use client";
import React from "react";

// דוגמה: אם השתמשת בלוטי/וידאו, הוסף כאן את אותו הקוד שהיה בתוך IoTEcosystemSection
// החלף את התוכן בפועל לקוד האנימציה שלך.
export default function IoTAnimation() {
  return (
    <section className="w-full md:py-16 py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-800 p-4 md:p-8 bg-black/40 mx-auto max-w-7xl px-6 lg:px-8">
          {/* BEGIN: ANIMATION */}
          <div className="hidden sm:block mx-auto max-w-7xl px-6 lg:px-8">
            {/* הדבק כאן את ה-<Lottie/> או <video/> שהיה בסקשן ה-IoT למצב דסקטופ */}
            {/* <Lottie animationData={...} loop autoplay /> */}
          </div>

          {/* מובייל: תמונת תחליף */}
          <div className="block sm:hidden mx-auto max-w-7xl px-6 lg:px-8">
            {/* החלף לנתיב התמונה הנכונה מתוך /public */}
            <img
              src="/mobile/iot-animation-fallback.png"
              alt="IoT animation (mobile)"
              className="w-full h-auto mx-auto max-w-7xl px-6 lg:px-8"
              loading="lazy"
            />
          </div>
          {/* END: ANIMATION */}
        </div>
      </div>
    </section>
  );
}
