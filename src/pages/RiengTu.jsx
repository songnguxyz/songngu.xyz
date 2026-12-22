import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function RiengTu() {
  const { lang, t } = useLanguage();
  usePageMeta({
    title: `${t.seoPrivacyTitle} — ${t.siteName}`,
    description: t.seoPrivacyDesc,
  });

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[860px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        <header className="mb-8">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.privacyTitle}
          </h1>
          <p
            className="m-0 mt-3 text-[18px] leading-[1.65]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.privacyDesc}
          </p>
        </header>

        <article
          className="p-7 sm:p-9 rounded-[4px] border space-y-6 text-[17px] leading-[1.75]"
          style={{
            backgroundColor: "var(--sn-surface)",
            borderColor: "var(--sn-border)",
          }}
        >
          {lang === "en" ? (
            <>
              <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                <span translate="no">SongNgư.xyz</span> has no ads, no tracking
                scripts, and no third-party analytics.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Self-hosted fonts and assets
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  All fonts, logos, and static files are served directly from
                  this site. Loading a page sends no requests to Google Fonts or
                  external ad networks.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Local browser preferences
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  This site uses <code translate="no">localStorage</code> only
                  to remember your display language (Vietnamese or English) and
                  color theme (System, Light, or Dark). It stays on your device
                  and is never sent to a server.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Cloudflare Workers hosting
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  This site runs on{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    Cloudflare Workers
                  </strong>
                  . Cloudflare&apos;s edge network briefly processes standard
                  HTTP and TLS connection data (such as your IP address) for
                  delivery and DDoS protection under the{" "}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    Cloudflare Privacy Policy
                  </a>
                  . <span translate="no">SongNgư.xyz</span> does not collect or
                  store visitor profiles.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  External links and contact
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Links to community wikis (Miraheze, ABXY, WikiOasis) or
                  external services (GitHub, Discord, Facebook, X) lead to sites
                  with their own privacy policies. For privacy or copyright
                  questions, email{" "}
                  <a
                    href="mailto:xinchao@songngu.xyz"
                    translate="no"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    xinchao@songngu.xyz
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                <span translate="no">SongNgư.xyz</span> không chạy quảng cáo,
                không gắn mã theo dõi hành vi hay công cụ phân tích của bên thứ
                ba.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Font chữ và tài nguyên tự lưu trữ
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Toàn bộ font chữ thương hiệu, biểu tượng và tệp tĩnh được lưu
                  trữ trực tiếp cùng trang web. Trình duyệt của bạn không gửi
                  yêu cầu tới Google Fonts hay mạng quảng cáo ngoài khi tải
                  trang.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Lưu trữ cục bộ trên thiết bị
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Trang web chỉ dùng <code translate="no">localStorage</code> để
                  nhớ hai tùy chọn hiển thị: ngôn ngữ (Tiếng Việt / Tiếng Anh)
                  và giao diện (Theo máy / Sáng / Tối). Dữ liệu này nằm nguyên
                  trên trình duyệt của bạn và không bao giờ gửi về máy chủ.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Hạ tầng Cloudflare Workers
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Trang web chạy trên{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    Cloudflare Workers
                  </strong>
                  . Khi bạn truy cập, mạng biên của Cloudflare xử lý tạm thời dữ
                  liệu kết nối HTTP và TLS tiêu chuẩn (như địa chỉ IP) để truyền
                  tải trang và chống DDoS theo{" "}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    Chính sách quyền riêng tư của Cloudflare
                  </a>
                  . <span translate="no">SongNgư.xyz</span> không thu thập hay
                  lưu hồ sơ cá nhân của người truy cập.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Liên kết ngoài và Liên hệ
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Các liên kết dẫn tới dự án wiki (Miraheze, ABXY, WikiOasis)
                  hoặc nền tảng ngoài (GitHub, Discord, Facebook, X) tuân theo
                  chính sách quyền riêng tư riêng của từng nơi. Mọi câu hỏi về
                  quyền riêng tư hoặc bản quyền, vui lòng gửi về{" "}
                  <a
                    href="mailto:xinchao@songngu.xyz"
                    translate="no"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    xinchao@songngu.xyz
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          <div
            className="pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-[16px]"
            style={{ borderColor: "var(--sn-border)", color: "var(--sn-muted)" }}
          >
            <span>{t.privacySeeLicenses}</span>
            <Link
              to="/giayphep"
              className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
            >
              {t.licensesTitle}
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export default RiengTu;
