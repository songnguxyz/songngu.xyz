import React, { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/icons";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

const TelescopeHero3D = lazy(() => import("../components/TelescopeHero3D"));

function HeroContent({ t, decorative = false }) {
  const HeadingTag = decorative ? "div" : "h1";

  return (
    <div className="relative z-30 max-w-[1180px] w-full mx-auto px-5 sm:px-8 pt-6 pb-[320px] sm:pt-10 sm:pb-[360px] lg:py-16 pointer-events-none">
      <div
        data-hero-content={decorative ? undefined : ""}
        className="max-w-[540px] flex flex-col items-start gap-3.5 sm:gap-6"
      >
        <HeadingTag
          className="m-0 font-display font-semibold tracking-[-0.03em]"
          style={{
            fontSize: "clamp(1.9rem, 5vw, 3.75rem)",
            lineHeight: 1.12,
            color: "var(--sn-hero-ink)",
          }}
        >
          <span className="block mb-1.5">{t.heroLine1}</span>
          <span className="lambda-highlight">{t.heroLine2}</span>
        </HeadingTag>

        <p
          className="m-0 max-w-[44ch] text-[16px] sm:text-[20px] leading-[1.58]"
          style={{ color: "var(--sn-hero-muted)" }}
        >
          {t.heroDesc}
        </p>

        {/* Hai nút duy nhất trên Trang chủ: Cùng bắt đầu (nổi bật → Liên hệ) và Khám phá dự án (→ Dự án Wiki) */}
        <div
          className={`pt-0.5 sm:pt-2 flex flex-wrap items-center gap-2.5 sm:gap-4 ${
            decorative ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {decorative ? (
            <>
              <span className="sn-btn-primary">
                <span>{t.heroBtnStart}</span>
                <ArrowRightIcon className="w-[18px] h-[18px]" />
              </span>
              <span className="sn-btn-secondary-hero">
                <span>{t.heroBtnExplore}</span>
              </span>
            </>
          ) : (
            <>
              <Link to="/lienhe" className="sn-btn-primary">
                <span>{t.heroBtnStart}</span>
                <ArrowRightIcon className="w-[18px] h-[18px]" />
              </Link>
              <Link to="/duan" className="sn-btn-secondary-hero">
                <span>{t.heroBtnExplore}</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Home({ isDark }) {
  const { t } = useLanguage();
  usePageMeta({ title: t.seoHomeTitle, description: t.seoHomeDesc });

  return (
    <main id="noi-dung-chinh" className="grow flex flex-col">
      <Suspense
        fallback={
          <section
            className="relative overflow-hidden min-h-[680px] sm:min-h-[760px] lg:min-h-[calc(100dvh-75px)] flex items-start lg:items-center"
            style={{
              background: isDark
                ? "linear-gradient(180deg, #060514 0%, #0b0a1f 58%, #17133a 100%)"
                : "linear-gradient(180deg, #cde3f7 0%, #e6effa 58%, #f3f6fa 100%)",
            }}
          >
            <HeroContent t={t} />
          </section>
        }
      >
        <TelescopeHero3D
          isDark={isDark}
          invertedOverlay={<HeroContent t={t} decorative />}
        >
          <HeroContent t={t} />
        </TelescopeHero3D>
      </Suspense>
    </main>
  );
}

export default Home;
