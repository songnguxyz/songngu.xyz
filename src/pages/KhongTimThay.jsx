import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function KhongTimThay() {
  const { t } = useLanguage();
  usePageMeta({
    title: `${t.seoNotFoundTitle} — ${t.siteName}`,
    description: t.notFoundDesc,
  });

  return (
    <main
      id="noi-dung-chinh"
      className="grow grid-canvas flex flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p className="m-0 font-display font-semibold text-7xl sm:text-8xl tracking-tight text-sn-purple dark:text-sn-jade tabular-nums">
        404
      </p>
      <h1 className="m-0 mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight">
        {t.notFoundTitle}
      </h1>
      <p
        className="m-0 mt-4 max-w-xl text-[18px] leading-[1.65]"
        style={{ color: "var(--sn-muted)" }}
      >
        {t.notFoundDesc}
      </p>
      <Link to="/" className="mt-8 sn-btn-primary">
        {t.notFoundBtn}
      </Link>
    </main>
  );
}

export default KhongTimThay;
