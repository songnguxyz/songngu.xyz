import React from "react";
import { Link } from "react-router-dom";
import { socialLinks } from "../content/contacts";
import { useLanguage } from "../hooks/useLanguage";

function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full border-t"
      style={{
        backgroundColor: "var(--sn-bg)",
        borderColor: "var(--sn-border)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px]"
          style={{ color: "var(--sn-muted)" }}
        >
          <span
            translate="no"
            className="font-display font-semibold"
            style={{ color: "var(--sn-ink)" }}
          >
            &copy; {year} SongNgư.xyz
          </span>
          <span aria-hidden="true">·</span>
          <Link
            to="/giayphep"
            className="sn-link font-medium"
            style={{ color: "var(--sn-ink)" }}
          >
            {t.footerLicenses}
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            to="/riengtu"
            className="sn-link font-medium"
            style={{ color: "var(--sn-ink)" }}
          >
            {t.footerPrivacy}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://meta.songngu.xyz"
            target="_blank"
            rel="noopener noreferrer"
            translate="no"
            className="sn-link text-[16px]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.navMeta}
          </a>

          <span aria-hidden="true" style={{ color: "var(--sn-border)" }}>
            |
          </span>

          <div className="flex items-center gap-2">
            {socialLinks.map((item) => {
              const isMailto = item.href.startsWith("mailto:");
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  aria-label={item.name}
                  title={item.name}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[4px] transition-colors duration-150 hover:text-sn-purple dark:hover:text-sn-jade"
                  style={{ color: "var(--sn-muted)" }}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
