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
                <span translate="no">SongNgư.xyz</span> follows strict data
                minimization: zero advertising, zero behavioral trackers, and
                zero third-party analytics scripts.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Self-hosted assets &amp; no third-party font CDNs
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  All brand fonts, logos, and static files are served directly
                  from this site. Your browser makes no requests to Google Fonts
                  or external ad networks when loading pages.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Local browser preferences
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  This site uses <code translate="no">localStorage</code> solely
                  to remember your display language (Vietnamese or English) and
                  color theme preference (System, Light, or Dark). This
                  information remains strictly on your device and is never
                  transmitted to any server.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Cloudflare Workers hosting
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  This website is hosted and delivered on{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    Cloudflare Workers
                  </strong>
                  . When you visit, Cloudflare&apos;s edge network transiently
                  processes standard HTTP/TLS connection metadata (such as IP
                  address and DDoS mitigation telemetry) to deliver pages
                  securely under the{" "}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    Cloudflare Privacy Policy
                  </a>
                  . <span translate="no">SongNgư.xyz</span> does not collect or
                  store personal visitor profiles.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  External links &amp; contact
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Clicking links to community wikis (Miraheze, ABXY, WikiOasis)
                  or external services (GitHub, Discord, Facebook, Twitter)
                  takes you to sites governed by their own privacy policies. For
                  privacy or copyright questions, email{" "}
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
                <span translate="no">SongNgư.xyz</span> tuân thủ nguyên tắc tối
                giản dữ liệu: không quảng cáo, không mã theo dõi hành vi và
                không sử dụng công cụ phân tích của bên thứ ba.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Tài nguyên tự lưu trữ — không gọi font ngoài
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Toàn bộ font chữ thương hiệu, biểu tượng và tệp tĩnh đều được
                  lưu trữ trực tiếp cùng trang web. Trình duyệt của bạn không
                  gửi yêu cầu tới Google Fonts hay các mạng quảng cáo bên thứ ba
                  khi tải trang.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Lưu trữ cục bộ trên thiết bị
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Trang web chỉ dùng <code translate="no">localStorage</code> để
                  ghi nhớ hai tùy chọn hiển thị của bạn: ngôn ngữ (Tiếng Việt /
                  Tiếng Anh) và chế độ giao diện (Theo máy / Sáng / Tối). Thông
                  tin này chỉ nằm trên trình duyệt của bạn và không bao giờ được
                  gửi về máy chủ.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Hạ tầng phân phối Cloudflare Workers
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Trang web được lưu trữ và phân phối thông qua{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    Cloudflare Workers
                  </strong>
                  . Khi bạn truy cập, mạng biên của Cloudflare xử lý tạm thời
                  các thông tin kết nối kỹ thuật tiêu chuẩn (như địa chỉ IP, bắt
                  tay TLS và cơ chế phòng chống DDoS) để truyền tải trang an
                  toàn theo{" "}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                  >
                    Chính sách quyền riêng tư của Cloudflare
                  </a>
                  . <span translate="no">SongNgư.xyz</span> không thu thập hay
                  lưu giữ hồ sơ cá nhân của người truy cập.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Liên kết ngoài và Liên hệ
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Khi bạn truy cập các liên kết dẫn tới dự án wiki (Miraheze,
                  ABXY, WikiOasis) hoặc nền tảng ngoài (GitHub, Discord,
                  Facebook, Twitter), chính sách quyền riêng tư riêng của từng
                  nền tảng đó sẽ được áp dụng. Mọi yêu cầu về quyền riêng tư
                  hoặc bản quyền, vui lòng gửi về{" "}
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
