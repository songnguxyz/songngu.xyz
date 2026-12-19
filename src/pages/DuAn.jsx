import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRightIcon,
  CloseIcon,
  PauseIcon,
  PlayIcon,
} from "../components/icons";
import { affiliations } from "../content/affiliations";
import { projects } from "../content/projects";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function DuAn() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const dialogRef = useRef(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  usePageMeta({
    title: `${t.seoWikisTitle} — ${t.siteName}`,
    description: t.seoWikisDesc,
  });

  const wikiList = projects[lang];
  const activeId = searchParams.get("wiki");
  const activeWiki = wikiList.find((w) => w.id === activeId) || null;

  // Đồng bộ native <dialog> theo tham số URL ?wiki= (hỗ trợ nút Back/Forward & deep-link)
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeWiki && !dlg.open) {
      dlg.showModal();
    } else if (!activeWiki && dlg.open) {
      dlg.close();
    }
  }, [activeWiki]);

  const openWiki = (id) => {
    const next = new URLSearchParams(searchParams);
    next.set("wiki", id);
    setSearchParams(next);
  };

  const closeWiki = () => {
    if (!searchParams.has("wiki")) return;
    const next = new URLSearchParams(searchParams);
    next.delete("wiki");
    setSearchParams(next, { replace: true });
  };

  const partnerList = affiliations[lang];
  const marqueeItems = [...partnerList, ...partnerList, ...partnerList];

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        {/* Tiêu đề căn giữa tinh thần indierobloxwikis.org/members */}
        <header className="text-center max-w-[680px] mx-auto mb-12">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.wikisTitle}
          </h1>
          <p
            className="m-0 mt-4 text-[18px] leading-[1.65]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.wikisDesc}
          </p>
        </header>

        {/* Lưới thẻ dự án Wiki sắc gọn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wikiList.map((wiki) => (
            <button
              key={wiki.id}
              type="button"
              onClick={() => openWiki(wiki.id)}
              style={{ background: wiki.tileBg }}
              className="group relative flex flex-col items-center justify-between aspect-[1/1.12] p-6 rounded-[3px] border border-white/15 text-white text-center cursor-pointer overflow-hidden transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-sn-jade hover:shadow-[0_14px_32px_rgba(11,10,31,0.28)]"
            >
              <span
                translate="no"
                className="self-end text-[13px] font-medium px-2 py-0.5 rounded-[2px] bg-[#0b0a1f]/40 text-sn-jade"
              >
                {wiki.star}
              </span>

              <div className="my-auto py-3 flex items-center justify-center">
                <img
                  src={wiki.logoUrl}
                  alt=""
                  width="96"
                  height="96"
                  className="w-24 h-24 object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              <span className="block w-full pt-2 font-display font-semibold text-[18px] leading-[1.3] text-white">
                {wiki.name}
              </span>
            </button>
          ))}
        </div>

        {/* Hàng logo Nền tảng & Liên minh tối giản (có nút tạm dừng theo AGENTS.md) */}
        <section
          aria-label={t.allianceStripTitle}
          className="mt-16 pt-8 border-t"
          style={{ borderColor: "var(--sn-border)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h2
              className="m-0 text-[16px] font-sans font-medium"
              style={{ color: "var(--sn-muted)" }}
            >
              {t.allianceStripTitle}
            </h2>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              aria-label={marqueePaused ? t.alliancePlay : t.alliancePause}
              className="min-h-[38px] px-3 inline-flex items-center gap-2 rounded-[4px] border text-[15px] font-medium cursor-pointer transition-[border-color] duration-150"
              style={{
                backgroundColor: "var(--sn-surface)",
                borderColor: "var(--sn-border)",
                color: "var(--sn-ink)",
              }}
            >
              {marqueePaused ? <PlayIcon /> : <PauseIcon />}
              <span>{marqueePaused ? t.alliancePlay : t.alliancePause}</span>
            </button>
          </div>

          <div
            className="marquee-wrap overflow-hidden py-3 border-y"
            data-paused={marqueePaused}
            style={{ borderColor: "var(--sn-border)" }}
          >
            <div className="marquee-track">
              {marqueeItems.map((partner, idx) => {
                const isIwf = partner.id === "iwf";
                const content = (
                  <>
                    <img
                      src={partner.logoUrl}
                      alt=""
                      width="28"
                      height="28"
                      loading="lazy"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <span
                      translate="no"
                      className="font-display font-semibold text-[16px] whitespace-nowrap"
                    >
                      {partner.name}
                    </span>
                    {isIwf && (
                      <span
                        className="w-2 h-2 rounded-full bg-sn-jade shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );

                return partner.url ? (
                  <a
                    key={`${partner.id}-${idx}`}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={idx >= partnerList.length ? -1 : undefined}
                    aria-hidden={idx >= partnerList.length ? true : undefined}
                    className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[3px] border shrink-0 no-underline transition-[border-color] duration-150 hover:border-sn-jade"
                    style={{
                      backgroundColor: "var(--sn-surface)",
                      borderColor: isIwf
                        ? "rgba(88, 215, 227, 0.5)"
                        : "var(--sn-border)",
                      color: "var(--sn-ink)",
                    }}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={`${partner.id}-${idx}`}
                    aria-hidden={idx >= partnerList.length ? true : undefined}
                    className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[3px] border shrink-0"
                    style={{
                      backgroundColor: "var(--sn-surface)",
                      borderColor: "var(--sn-border)",
                      color: "var(--sn-ink)",
                    }}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Banner kêu gọi hợp tác cuối trang */}
        <section
          className="mt-14 relative overflow-hidden rounded-[4px] border p-8 sm:p-10 text-white"
          style={{
            background:
              "linear-gradient(135deg, #0b0a1f 0%, #191445 60%, #0d2b52 100%)",
            borderColor: "#2a2650",
          }}
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[600px]">
              <h2 className="m-0 font-display font-semibold text-[26px] sm:text-[30px] leading-[1.2] text-white">
                {t.wikisCtaTitle}
              </h2>
              <p className="m-0 mt-2.5 text-[17px] leading-[1.65] text-[#c8c4dc]">
                {t.wikisCtaDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/lienhe" className="sn-btn-primary">
                <span>{t.heroBtnStart}</span>
                <ArrowRightIcon />
              </Link>
              <Link
                to="/tienich"
                className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-[4px] font-medium text-[16px] text-white no-underline border border-white/30 bg-white/10 transition-[background-color,border-color] duration-150 hover:bg-white/20 hover:border-white/50"
              >
                {t.navTools}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Modal 2 cột spotlight kiểu indierobloxwikis.org/members */}
      <dialog
        ref={dialogRef}
        className="irwa-modal"
        aria-labelledby={activeWiki ? "wiki-modal-title" : undefined}
        onCancel={(e) => {
          e.preventDefault();
          closeWiki();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeWiki();
        }}
      >
        {activeWiki && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Cột trái: Spotlight nền tối chiếu logo + tên dự án */}
            <div
              className="md:col-span-5 relative p-7 flex flex-col justify-between min-h-[260px] md:min-h-[370px] text-white"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, #29245c 0%, #121030 62%, #09081b 100%)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  translate="no"
                  className="text-[14px] font-medium px-2.5 py-0.5 rounded-[3px] border border-sn-jade/40 bg-sn-jade/15 text-sn-jade"
                >
                  {activeWiki.star}
                </span>
              </div>

              <div className="my-6 flex items-center justify-center">
                <img
                  src={activeWiki.logoUrl}
                  alt=""
                  width="112"
                  height="112"
                  className="w-28 h-28 object-contain"
                />
              </div>

              <div>
                <h2
                  id="wiki-modal-title"
                  className="m-0 font-display font-semibold text-[24px] leading-[1.2] text-white"
                >
                  {activeWiki.name}
                </h2>
                <p
                  translate="no"
                  className="m-0 mt-1 text-[15px] text-[#b7b4cc]"
                >
                  {activeWiki.domain}
                </p>
              </div>
            </div>

            {/* Cột phải: Mô tả, Metadata, Nhãn, Mạng xã hội và CTA */}
            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p
                    className="m-0 text-[16px] leading-[1.7] flex-1"
                    style={{ color: "var(--sn-muted)" }}
                  >
                    {activeWiki.description}
                  </p>
                  <button
                    type="button"
                    onClick={closeWiki}
                    aria-label={t.closeModal}
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border cursor-pointer shrink-0 transition-[border-color] duration-150 hover:border-sn-jade"
                    style={{
                      backgroundColor: "var(--sn-surface-sub)",
                      borderColor: "var(--sn-border)",
                      color: "var(--sn-ink)",
                    }}
                  >
                    <CloseIcon />
                  </button>
                </div>

                <dl
                  className="m-0 mt-6 pt-5 border-t grid grid-cols-2 gap-4"
                  style={{ borderColor: "var(--sn-border)" }}
                >
                  <div>
                    <dt
                      className="text-[14px] font-medium"
                      style={{ color: "var(--sn-muted)" }}
                    >
                      {t.metaStarted}
                    </dt>
                    <dd className="m-0 mt-1 font-medium text-[16px]">
                      {activeWiki.started}
                    </dd>
                  </div>
                  <div>
                    <dt
                      className="text-[14px] font-medium"
                      style={{ color: "var(--sn-muted)" }}
                    >
                      {t.metaRole}
                    </dt>
                    <dd className="m-0 mt-1 font-medium text-[16px]">
                      {activeWiki.role}
                    </dd>
                  </div>
                  <div>
                    <dt
                      className="text-[14px] font-medium"
                      style={{ color: "var(--sn-muted)" }}
                    >
                      {t.metaHost}
                    </dt>
                    <dd
                      translate="no"
                      className="m-0 mt-1 font-medium text-[16px]"
                    >
                      {activeWiki.host}
                    </dd>
                  </div>
                  <div>
                    <dt
                      className="text-[14px] font-medium"
                      style={{ color: "var(--sn-muted)" }}
                    >
                      {t.metaLicense}
                    </dt>
                    <dd
                      translate="no"
                      className="m-0 mt-1 font-medium text-[16px]"
                    >
                      {activeWiki.license}
                    </dd>
                  </div>
                </dl>

                {activeWiki.badges && activeWiki.badges.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {activeWiki.badges.map((badge, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] border text-[15px]"
                        style={{
                          backgroundColor: "var(--sn-surface-sub)",
                          borderColor: "var(--sn-border)",
                          color: "var(--sn-muted)",
                        }}
                      >
                        {badge.alliance && (
                          <span
                            className="w-2 h-2 rounded-full bg-sn-jade shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <img
                          src={badge.iconUrl}
                          alt=""
                          width="18"
                          height="18"
                          className="w-[18px] h-[18px] object-contain shrink-0"
                        />
                        <span>{badge.title}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="pt-5 border-t flex flex-wrap items-center justify-between gap-4"
                style={{ borderColor: "var(--sn-border)" }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  {activeWiki.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${activeWiki.name} — ${link.title}`}
                      title={link.title}
                      className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-[4px] border transition-[color,border-color] duration-150 hover:border-sn-jade"
                      style={{
                        backgroundColor: "var(--sn-surface-sub)",
                        borderColor: "var(--sn-border)",
                        color: "var(--sn-ink)",
                      }}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>

                <a
                  href={activeWiki.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sn-btn-primary"
                >
                  <span>{t.visitSite}</span>
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}

export default DuAn;
