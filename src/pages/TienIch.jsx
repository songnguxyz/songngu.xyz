import React, { useState } from "react";
import {
  ExternalLinkIcon,
  FormLayoutIcon,
  OAuthShieldIcon,
} from "../components/icons";
import { tools } from "../content/tools";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function ToolPreview({ tool, lang, placeholderNote }) {
  const [tacpMode, setTacpMode] = useState("search");

  // Nếu người dùng đã bổ sung ảnh chụp thực tế cho công cụ, hiển thị trực tiếp
  if (tool.screenshotUrl) {
    return (
      <figure className="m-0 rounded-[4px] overflow-hidden border border-(--sn-border) bg-(--sn-surface-sub)">
        <img
          src={tool.screenshotUrl}
          alt={tool.name}
          width={tool.screenshotWidth || 640}
          height={tool.screenshotHeight || 400}
          loading="lazy"
          className="w-full h-auto block"
        />
      </figure>
    );
  }

  if (tool.previewKind === "tacp") {
    const rows =
      tacpMode === "ns"
        ? [
            ["Template:", lang === "vi" ? "Bản mẫu" : "Templates"],
            ["Module:", "Lua"],
            ["Category:", lang === "vi" ? "Thể loại" : "Categories"],
          ]
        : tacpMode === "action"
          ? [
              ["Edit page", "Shift+Enter"],
              ["View history", "Ctrl+H"],
              ["Purge cache", lang === "vi" ? "Làm mới bộ đệm" : "Refresh cache"],
            ]
          : [
              [lang === "vi" ? "Trang Chính" : "Main Page", "Main"],
              ["Special:RecentChanges", lang === "vi" ? "Thay đổi gần đây" : "Recent changes"],
              ["/ns  /action  ?", lang === "vi" ? "Chế độ lệnh" : "Command modes"],
            ];

    return (
      <div className="space-y-2.5">
        <div className="rounded-[4px] border border-[#2b2f45] bg-[#0e1018] text-[#eaecf0] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#24283b] bg-[#151824] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[14px] text-[#a2a9b1] min-w-0">
              <span className="text-sn-jade" aria-hidden="true">
                &gt;
              </span>
              <span className="truncate">
                {tacpMode === "ns"
                  ? "/ns "
                  : tacpMode === "action"
                    ? "/action "
                    : lang === "vi"
                      ? "Tìm trang hoặc gõ /…"
                      : "Search pages or type /…"}
              </span>
            </div>
            <kbd
              translate="no"
              className="px-2 py-0.5 text-[13px] rounded-[3px] bg-[#222638] text-[#c8ccd1] border border-[#353b52] shrink-0"
            >
              Ctrl&nbsp;K
            </kbd>
          </div>

          <div
            className="px-3 py-2 border-b border-[#202436] flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="TACP preview modes"
          >
            {["search", "ns", "action"].map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={tacpMode === m}
                onClick={() => setTacpMode(m)}
                className={`min-h-[32px] px-2.5 text-[13px] rounded-[3px] border cursor-pointer transition-[background-color,border-color,color] duration-150 ${
                  tacpMode === m
                    ? "bg-sn-purple border-sn-purple text-white"
                    : "bg-transparent border-[#2f344d] text-[#b7b4cc] hover:border-sn-jade"
                }`}
              >
                {m === "search" ? "Pages" : `/${m}`}
              </button>
            ))}
          </div>

          <ul className="m-0 p-2 list-none space-y-1">
            {rows.map(([title, sub], idx) => (
              <li
                key={title}
                className={`px-3 py-2 rounded-[3px] flex items-center justify-between gap-2 ${
                  idx === 0 ? "bg-sn-jade/12" : ""
                }`}
              >
                <span
                  className={`text-[15px] font-medium truncate ${
                    idx === 0 ? "text-sn-jade" : "text-[#eaecf0]"
                  }`}
                >
                  {title}
                </span>
                <span className="text-[13px] text-[#9aa1b8] shrink-0">
                  {sub}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="m-0 text-[14px]" style={{ color: "var(--sn-muted)" }}>
          {placeholderNote}
        </p>
      </div>
    );
  }

  if (tool.previewKind === "flarum") {
    return (
      <div className="space-y-2.5">
        <div className="rounded-[4px] border border-[#2b2f45] bg-[#0e1018] text-[#eaecf0] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#24283b] bg-[#151824] flex items-center justify-between">
            <span translate="no" className="font-display font-semibold text-[15px]">
              Flarum · Sign In
            </span>
            <span translate="no" className="text-[13px] text-sn-jade">
              OAuth 2.0
            </span>
          </div>
          <div className="p-4 space-y-3">
            <div className="w-full py-2.5 px-4 rounded-[3px] bg-sn-purple text-white flex items-center justify-center gap-2.5 font-medium text-[15px]">
              <OAuthShieldIcon className="w-5 h-5" />
              <span translate="no">Log In with MediaWiki</span>
            </div>
            <div className="text-center text-[13px] text-[#9aa1b8]">
              FoF OAuth · MediaWiki 1.35+
            </div>
            <div
              translate="no"
              className="p-3 rounded-[3px] bg-[#090a12] border border-[#24283b] font-mono text-[13px] text-[#c8c4dc] overflow-x-auto"
            >
              <span className="text-sn-jade">$</span> composer require
              songnguxyz/oauth-mediawiki
            </div>
          </div>
        </div>
        <p className="m-0 text-[14px]" style={{ color: "var(--sn-muted)" }}>
          {placeholderNote}
        </p>
      </div>
    );
  }

  // Wizz — Giải pháp thay thế Page Forms ổn định, dùng lâu dài
  return (
    <div className="rounded-[4px] border border-dashed border-[#3a3570] bg-[#0b0a1f] text-[#c8c4dc] p-5 flex flex-col justify-between min-h-[210px]">
      <div className="flex items-center justify-between gap-2 text-[14px]">
        <span className="inline-flex items-center gap-2 text-sn-jade font-medium">
          <FormLayoutIcon className="w-5 h-5" />
          <span translate="no">Wizz · Page Forms</span>
        </span>
        <span className="px-2 py-0.5 rounded-[3px] bg-white/10 text-[13px]">
          {lang === "vi" ? "Đang định hình" : "In planning"}
        </span>
      </div>

      {/* Minh họa khung biểu mẫu có cấu trúc */}
      <div className="my-5 space-y-2.5" aria-hidden="true">
        <div className="h-3 w-1/3 rounded-[2px] bg-[#2a2650]" />
        <div className="h-9 w-full rounded-[3px] border border-[#3a3570] bg-[#15132e]" />
        <div className="grid grid-cols-2 gap-2.5">
          <div className="h-9 rounded-[3px] border border-[#3a3570] bg-[#15132e]" />
          <div className="h-9 rounded-[3px] border border-sn-jade/40 bg-[#15132e]" />
        </div>
      </div>

      <p translate="no" className="m-0 text-[13px] text-right text-[#9d99b8]">
        mediawiki-extension-wizz
      </p>
    </div>
  );
}

function TienIch() {
  const { lang, t } = useLanguage();
  usePageMeta({
    title: `${t.seoToolsTitle} — ${t.siteName}`,
    description: t.seoToolsDesc,
  });

  const toolList = tools[lang];

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        {/* Header căn giữa tinh thần indierobloxwikis.org/projects */}
        <header className="text-center max-w-[700px] mx-auto mb-12">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.toolsTitle}
          </h1>
          <p
            className="m-0 mt-4 text-[18px] leading-[1.65]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.toolsDesc}
          </p>
        </header>

        <div className="flex flex-col gap-8">
          {toolList.map((tool) => (
            <article
              key={tool.id}
              className="rounded-[4px] border p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              style={{
                backgroundColor: "var(--sn-surface)",
                borderColor: "var(--sn-border)",
              }}
            >
              {/* Cột trái: Icon/Logo + Tiêu đề + Dải metadata có icon + Mô tả + Nút hành động */}
              <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
                <div className="flex items-center gap-3.5">
                  {tool.brandLogoUrl ? (
                    <div
                      className="h-12 px-3 rounded-[4px] border inline-flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: "var(--sn-surface-sub)",
                        borderColor: "var(--sn-border)",
                      }}
                    >
                      <img
                        src={tool.brandLogoUrl}
                        alt={tool.brandLogoAlt}
                        width="104"
                        height="32"
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className="w-12 h-12 rounded-[4px] border inline-flex items-center justify-center shrink-0 text-sn-purple dark:text-sn-jade"
                      style={{
                        backgroundColor: "var(--sn-surface-sub)",
                        borderColor: "var(--sn-border)",
                      }}
                    >
                      {tool.icon}
                    </div>
                  )}
                  <h2 className="m-0 font-display font-semibold text-[24px] sm:text-[26px] leading-[1.25] min-w-0">
                    {tool.name}
                  </h2>
                </div>

                {/* Metadata strip kèm icon (giống indierobloxwikis.org/projects) */}
                <ul className="m-0 p-0 list-none flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
                  {tool.meta.map((item, idx) => (
                    <li
                      key={idx}
                      className="inline-flex items-center gap-2"
                      style={{ color: "var(--sn-muted)" }}
                    >
                      <span
                        className={
                          tool.upcoming && idx === 1
                            ? "text-sn-jade"
                            : "text-sn-purple dark:text-sn-purple-light"
                        }
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>

                <p
                  className="m-0 text-[16px] leading-[1.7]"
                  style={{ color: "var(--sn-muted)" }}
                >
                  {tool.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {tool.actions.map((action, idx) => (
                    <a
                      key={idx}
                      href={action.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        action.primary
                          ? "min-h-[44px] px-4 rounded-[3px] inline-flex items-center gap-2 font-medium text-[15px] no-underline bg-sn-purple text-white transition-[background-color,transform] duration-150 hover:bg-sn-purple-hover hover:-translate-y-px"
                          : "min-h-[44px] px-4 rounded-[3px] border inline-flex items-center gap-2 font-medium text-[15px] no-underline transition-[border-color,transform] duration-150 hover:border-sn-jade hover:-translate-y-px"
                      }
                      style={
                        action.primary
                          ? undefined
                          : {
                              backgroundColor: "var(--sn-surface-sub)",
                              borderColor: "var(--sn-border)",
                              color: "var(--sn-ink)",
                            }
                      }
                    >
                      {action.icon}
                      <span>{action.label}</span>
                      <ExternalLinkIcon className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Cột phải: Ảnh thực tế (khi bổ sung) hoặc bản xem trước UI công cụ */}
              <div className="lg:col-span-5">
                <ToolPreview
                  tool={tool}
                  lang={lang}
                  placeholderNote={t.toolPreviewPlaceholder}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default TienIch;
