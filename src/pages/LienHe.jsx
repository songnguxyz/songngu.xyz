import React from "react";
import { contactChannels, wikiContacts } from "../content/contacts";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

// Màu thương hiệu từng kênh: [sáng, tối].
const CHANNEL_BRAND = {
  wikioasis: ["#2f96ca", "#58d7e3"],
  twitter: ["#1a1733", "#f2f6fb"],
  discord: ["#5865f2", "#7984f5"],
  facebook: ["#1877f2", "#4c95f6"],
  wikimedia: ["#006699", "#58d7e3"],
  miraheze: ["#c49100", "#ffc200"],
};

function brandStyle(variant) {
  const [light, dark = light] = CHANNEL_BRAND[variant] ?? [];
  return { "--brand": light, "--brand-dark": dark };
}

function LienHe() {
  const { lang, t } = useLanguage();
  usePageMeta({
    title: `${t.seoContactTitle} — ${t.siteName}`,
    description: t.seoContactDesc,
  });

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        <header className="mb-10">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.contactTitle}
          </h1>
          <p
            className="m-0 mt-3 text-[18px] leading-[1.65] max-w-[62ch]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.contactDesc}
          </p>
        </header>

        {/* Thẻ danh thiếp chủ nhiệm (Hệ thống thiết kế 2.0) */}
        <div
          className="p-6 sm:p-7 mb-8 rounded-[4px] border flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{
            backgroundColor: "var(--sn-surface)",
            borderColor: "var(--sn-border)",
          }}
        >
          <div className="min-w-0">
            <h2 className="m-0 font-display font-semibold text-[24px] leading-[1.25]">
              {t.ownerName}
            </h2>
            <p
              className="m-0 mt-1 text-[16px]"
              style={{ color: "var(--sn-muted)" }}
            >
              {t.ownerRole}
            </p>
          </div>
          <a href="mailto:xinchao@songngu.xyz" className="sn-btn-primary shrink-0">
            <span translate="no">xinchao@songngu.xyz</span>
          </a>
        </div>

        {/* Lưới kênh liên hệ chung — giữ nguyên logo Simple Icons & logo dịch vụ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {contactChannels.map((item) => {
            const isMailto = item.href.startsWith("mailto:");
            return (
              <a
                key={item.label}
                href={item.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                style={{
                  ...brandStyle(item.variant),
                  backgroundColor: "var(--sn-surface)",
                  borderColor: "var(--sn-border)",
                }}
                className="group p-6 rounded-[4px] border no-underline flex items-center gap-4 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-(--brand) dark:hover:border-(--brand-dark)"
              >
                <span
                  className="w-14 h-14 rounded-[4px] border shrink-0 flex items-center justify-center text-(--brand) dark:text-(--brand-dark)"
                  style={{
                    backgroundColor: "var(--sn-surface-sub)",
                    borderColor: "var(--sn-border)",
                  }}
                >
                  {item.icon}
                </span>
                <span className="min-w-0 flex flex-col gap-0.5">
                  <span
                    className="font-display font-semibold text-[18px] leading-[1.3]"
                    style={{ color: "var(--sn-ink)" }}
                  >
                    {item.label}
                  </span>
                  <span
                    translate="no"
                    className="text-[15px] break-all sn-link"
                    style={{ color: "var(--sn-muted)" }}
                  >
                    {item.handle}
                  </span>
                </span>
              </a>
            );
          })}
        </div>

        {/* Liên hệ theo dự án — giữ nguyên logo dự án ngay bên trái */}
        <section aria-labelledby="wiki-contacts-heading">
          <h2
            id="wiki-contacts-heading"
            className="m-0 font-display font-semibold text-[26px] leading-[1.25]"
          >
            {t.wikiContactTitle}
          </h2>
          <p
            className="m-0 mt-2 mb-6 text-[16px] leading-[1.6]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.wikiContactDesc}
          </p>

          <div
            className="border-t"
            style={{ borderColor: "var(--sn-border)" }}
          >
            {wikiContacts.map((wiki) => (
              <div
                key={wiki.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-b"
                style={{ borderColor: "var(--sn-border)" }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className="w-12 h-12 shrink-0 rounded-[4px] border flex items-center justify-center overflow-hidden p-1.5"
                    style={{
                      backgroundColor: "var(--sn-surface)",
                      borderColor: "var(--sn-border)",
                    }}
                  >
                    {wiki.logoUrl ? (
                      <img
                        src={wiki.logoUrl}
                        alt=""
                        width="36"
                        height="36"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-[15px] font-display font-semibold text-sn-purple dark:text-sn-jade">
                        {wiki.initials}
                      </span>
                    )}
                  </span>
                  <a
                    href={wiki.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-semibold text-[18px] sn-link truncate"
                    style={{ color: "var(--sn-ink)" }}
                  >
                    {wiki.name}
                  </a>
                </div>

                <div className="flex flex-col gap-2 sm:items-end">
                  {wiki.emails.map((email) => (
                    <span
                      key={email.addr}
                      className="flex flex-col sm:items-end gap-0.5"
                    >
                      {email.note && (
                        <span
                          className="text-[14px]"
                          style={{ color: "var(--sn-muted)" }}
                        >
                          {email.note[lang]}
                        </span>
                      )}
                      <a
                        href={`mailto:${email.addr}`}
                        translate="no"
                        className="text-[16px] font-medium break-all sn-link text-sn-ocean dark:text-sn-jade"
                      >
                        {email.addr}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default LienHe;
