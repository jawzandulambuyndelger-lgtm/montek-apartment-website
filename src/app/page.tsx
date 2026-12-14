"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Hero } from "@/components/sections/Hero";
import { ProjectIntroduction } from "@/components/sections/ProjectIntroduction";
import { Architecture } from "@/components/sections/Architecture";
import { BuildingExplorer } from "@/components/sections/BuildingExplorer";
import { HomeProjectOverview } from "@/components/sections/HomeProjectOverview";
import { Location } from "@/components/sections/Location";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        {/* 1. Hero / Нүүр */}
        <div id="hero">
          <Hero />
        </div>

        {/* 2. Төслийн танилцуулга (Нэгдсэн үндсэн үзүүлэлтүүдтэй) */}
        <div id="project" className="scroll-mt-20">
          <ProjectIntroduction />
          <Architecture />
        </div>

        {/* 3, 4 & 5. Барилгын давхарын сонголт, Худалдаа үйлчилгээ (1–3F), Орон сууцны сонголт (4–15F) */}
        <div id="building" className="scroll-mt-20">
          <BuildingExplorer />
        </div>

        {/* 6. Төлбөрийн нөхцөл */}
        <div id="payment" className="scroll-mt-20">
          <HomeProjectOverview />
        </div>

        {/* 7. Байршил */}
        <div id="location" className="scroll-mt-20">
          <Location />
        </div>

        {/* 8. Холбоо барих */}
        <div id="contact" className="scroll-mt-20">
          <Contact />
        </div>
      </main>

      {/* 9. Footer */}
      <Footer />
      <MobileActionBar />
    </MotionConfig>
  );
}
