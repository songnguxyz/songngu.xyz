import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function PhapLy() {
  const { lang, t } = useLanguage();
  usePageMeta({
    title: `${t.seoLegalTitle} — ${t.siteName}`,
    description: t.seoLegalDesc,
  });

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[860px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        <header className="mb-8">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.legalTitle}
          </h1>
          <p
            className="m-0 mt-3 text-[18px] leading-[1.65]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.legalDesc}
          </p>

          <nav
            aria-label={t.legalTitle}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#giay-phep"
              className="min-h-[42px] px-4 inline-flex items-center rounded-[4px] border text-[15px] font-medium no-underline transition-[border-color] duration-150 hover:border-sn-jade"
              style={{
                backgroundColor: "var(--sn-surface)",
                borderColor: "var(--sn-border)",
                color: "var(--sn-ink)",
              }}
            >
              {t.legalJumpLicenses}
            </a>
            <a
              href="#quyen-rieng-tu"
              className="min-h-[42px] px-4 inline-flex items-center rounded-[4px] border text-[15px] font-medium no-underline transition-[border-color] duration-150 hover:border-sn-jade"
              style={{
                backgroundColor: "var(--sn-surface)",
                borderColor: "var(--sn-border)",
                color: "var(--sn-ink)",
              }}
            >
              {t.legalJumpPrivacy}
            </a>
          </nav>
        </header>

        <div className="space-y-8 text-[17px] leading-[1.75]">
          {lang === "en" ? (
            <>
              <article
                id="giay-phep"
                className="p-7 sm:p-9 rounded-[4px] border space-y-5"
                style={{
                  backgroundColor: "var(--sn-surface)",
                  borderColor: "var(--sn-border)",
                }}
              >
                <h2 className="m-0 font-display font-semibold text-[26px]">
                  1. Licenses &amp; Copyright
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Copyright in original text and media, where applicable,
                  belongs to <strong className="text-(--sn-ink)" translate="no">SongNgư.xyz</strong>{" "}
                  unless stated otherwise. All partner and alliance names and
                  logos remain the property of their respective owners.
                </p>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Wiki projects
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Every wiki project on{" "}
                    <strong className="text-(--sn-ink)" translate="no">SongNgư.xyz</strong> uses the{" "}
                    <strong className="text-(--sn-ink)">
                      Creative Commons Attribution-ShareAlike (CC BY-SA) 4.0
                    </strong>{" "}
                    licence unless that project states otherwise. By
                    contributing to these projects you agree to license your
                    contribution under the licence that applies to it.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Custom Gameshows Wiki
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Contributions to this project are licensed under{" "}
                    <strong className="text-(--sn-ink)">
                      Creative Commons Attribution-NonCommercial-ShareAlike (CC
                      BY-NC-SA) 4.0
                    </strong>
                    , and you waive any commercial claim over the Custom
                    Gameshows channel&apos;s use of your contribution or works
                    derived from it.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Open source &amp; self-hosted fonts
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Thanks to the open-source projects and libraries this site
                    is built on. The source code is released under the{" "}
                    <a
                      href="https://github.com/songnguxyz/songngu.xyz/blob/main/LICENSE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                    >
                      MIT licence
                    </a>{" "}
                    and available in the{" "}
                    <a
                      href="https://github.com/songnguxyz/songngu.xyz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                    >
                      GitHub repository
                    </a>
                    . Brand typefaces (<span translate="no">Montserrat</span> and{" "}
                    <span translate="no">Be Vietnam Pro</span>) are self-hosted
                    under the SIL Open Font License 1.1.
                  </p>
                </div>
              </article>

              <article
                id="quyen-rieng-tu"
                className="p-7 sm:p-9 rounded-[4px] border space-y-5"
                style={{
                  backgroundColor: "var(--sn-surface)",
                  borderColor: "var(--sn-border)",
                }}
              >
                <h2 className="m-0 font-display font-semibold text-[26px]">
                  2. Privacy Policy
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  <span translate="no">SongNgư.xyz</span> follows strict data
                  minimization: zero advertising, zero behavioral trackers, and
                  zero third-party analytics scripts.
                </p>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Self-hosted assets &amp; no third-party font CDNs
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    All brand fonts, logos, and static files are served directly
                    from this site. Your browser makes no requests to Google
                    Fonts or external ad networks when loading pages.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Local browser preferences
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    This site uses <code translate="no">localStorage</code>{" "}
                    solely to remember your display language (Vietnamese or
                    English) and color theme preference (System, Light, or
                    Dark). This information remains strictly on your device and
                    is never transmitted to any server.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Cloudflare Workers hosting
                  </h3>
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
                    . <span translate="no">SongNgư.xyz</span> does not collect
                    or store personal visitor profiles.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    External links &amp; contact
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Clicking links to community wikis (Miraheze, ABXY,
                    WikiOasis) or external services (GitHub, Discord, Facebook,
                    Twitter) takes you to sites governed by their own privacy
                    policies. For privacy or copyright questions, email{" "}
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
              </article>
            </>
          ) : (
            <>
              <article
                id="giay-phep"
                className="p-7 sm:p-9 rounded-[4px] border space-y-5"
                style={{
                  backgroundColor: "var(--sn-surface)",
                  borderColor: "var(--sn-border)",
                }}
              >
                <h2 className="m-0 font-display font-semibold text-[26px]">
                  1. Giấy phép và Bản quyền
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Bản quyền các nội dung văn bản gốc và media (nếu có) thuộc về{" "}
                  <strong className="text-(--sn-ink)" translate="no">SongNgư.xyz</strong>, trừ khi
                  có thông báo khác. Tất cả tên thương hiệu, logo của đối tác và
                  liên minh thuộc về chủ sở hữu tương ứng.
                </p>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Dự án Wiki
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Mọi dự án wiki tại{" "}
                    <strong className="text-(--sn-ink)" translate="no">SongNgư.xyz</strong>, trừ
                    khi có thông báo khác tại dự án, đều sử dụng giấy phép{" "}
                    <strong className="text-(--sn-ink)">
                      Creative Commons Ghi công - Chia sẻ tương tự (CC BY-SA)
                      4.0
                    </strong>
                    . Khi bạn đóng góp nội dung vào các dự án wiki của tôi, bạn
                    đồng ý một cách vô điều kiện việc cấp phép nội dung đó theo
                    giấy phép Creative Commons phù hợp với dự án.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Custom Gameshows Wiki
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Bằng việc đóng góp vào dự án này, bạn hoàn toàn từ bỏ quyền
                    sử dụng thương mại theo giấy phép{" "}
                    <strong className="text-(--sn-ink)">
                      Creative Commons Ghi công - Không thương mại - Chia sẻ
                      tương tự (CC BY-NC-SA) 4.0
                    </strong>{" "}
                    đối với việc kênh Custom Gameshows sử dụng đóng góp của bạn
                    và bất kỳ tác phẩm phái sinh nào từ đóng góp đó. Điều này có
                    nghĩa là bạn không thể yêu cầu bất kỳ khoản phí nào từ kênh
                    Custom Gameshows cho việc sử dụng đóng góp của bạn.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Mã nguồn mở và Font chữ
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Chân thành cảm ơn các dự án mã nguồn mở và thư viện đã hỗ
                    trợ xây dựng trang web này. Mã nguồn được phân phối dưới{" "}
                    <a
                      href="https://github.com/songnguxyz/songngu.xyz/blob/main/LICENSE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                    >
                      giấy phép MIT
                    </a>{" "}
                    trên{" "}
                    <a
                      href="https://github.com/songnguxyz/songngu.xyz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
                    >
                      kho GitHub
                    </a>
                    . Các bộ chữ thương hiệu (<span translate="no">Montserrat</span>{" "}
                    và <span translate="no">Be Vietnam Pro</span>) được tự lưu
                    trữ (self-hosted) theo giấy phép SIL Open Font License 1.1.
                  </p>
                </div>
              </article>

              <article
                id="quyen-rieng-tu"
                className="p-7 sm:p-9 rounded-[4px] border space-y-5"
                style={{
                  backgroundColor: "var(--sn-surface)",
                  borderColor: "var(--sn-border)",
                }}
              >
                <h2 className="m-0 font-display font-semibold text-[26px]">
                  2. Điều khoản Quyền riêng tư
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  <span translate="no">SongNgư.xyz</span> tuân thủ nguyên tắc
                  tối giản dữ liệu: không quảng cáo, không mã theo dõi hành vi
                  và không sử dụng công cụ phân tích của bên thứ ba.
                </p>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Tài nguyên tự lưu trữ — không gọi font ngoài
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Toàn bộ font chữ thương hiệu, biểu tượng và tệp tĩnh đều
                    được lưu trữ trực tiếp cùng trang web. Trình duyệt của bạn
                    không gửi yêu cầu tới Google Fonts hay các mạng quảng cáo
                    bên thứ ba khi tải trang.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Lưu trữ cục bộ trên thiết bị
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Trang web chỉ dùng <code translate="no">localStorage</code>{" "}
                    để ghi nhớ hai tùy chọn hiển thị của bạn: ngôn ngữ (Tiếng
                    Việt / Tiếng Anh) và chế độ giao diện (Theo máy / Sáng /
                    Tối). Thông tin này chỉ nằm trên trình duyệt của bạn và
                    không bao giờ được gửi về máy chủ.
                  </p>
                </div>

                <div>
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Hạ tầng phân phối Cloudflare Workers
                  </h3>
                  <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                    Trang web được lưu trữ và phân phối thông qua{" "}
                    <strong className="text-(--sn-ink)" translate="no">
                      Cloudflare Workers
                    </strong>
                    . Khi bạn truy cập, mạng biên của Cloudflare xử lý tạm thời
                    các thông tin kết nối kỹ thuật tiêu chuẩn (như địa chỉ IP,
                    bắt tay TLS và cơ chế phòng chống DDoS) để truyền tải trang
                    an toàn theo{" "}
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
                  <h3 className="m-0 mb-2 font-display font-semibold text-[20px]">
                    Liên kết ngoài và Liên hệ
                  </h3>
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
              </article>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default PhapLy;
