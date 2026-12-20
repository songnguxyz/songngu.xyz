import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";

function GiayPhep() {
  const { lang, t } = useLanguage();
  usePageMeta({
    title: `${t.seoLicensesTitle} — ${t.siteName}`,
    description: t.seoLicensesDesc,
  });

  return (
    <main id="noi-dung-chinh" className="grow grid-canvas">
      <div className="max-w-[860px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        <header className="mb-8">
          <h1 className="m-0 font-display font-semibold text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.025em]">
            {t.licensesTitle}
          </h1>
          <p
            className="m-0 mt-3 text-[18px] leading-[1.65]"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.licensesDesc}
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
                Copyright in original text and media, where applicable, belongs
                to{" "}
                <strong className="text-(--sn-ink)" translate="no">
                  SongNgư.xyz
                </strong>{" "}
                unless stated otherwise. All partner and alliance names and
                logos remain the property of their respective owners.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Wiki projects
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Every wiki project on{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    SongNgư.xyz
                  </strong>{" "}
                  uses the{" "}
                  <strong className="text-(--sn-ink)">
                    Creative Commons Attribution-ShareAlike (CC BY-SA) 4.0
                  </strong>{" "}
                  licence unless that project states otherwise. By contributing
                  to these projects you agree to license your contribution under
                  the licence that applies to it.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Custom Gameshows Wiki
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Contributions to this project are licensed under{" "}
                  <strong className="text-(--sn-ink)">
                    Creative Commons Attribution-NonCommercial-ShareAlike (CC
                    BY-NC-SA) 4.0
                  </strong>
                  , and you waive any commercial claim over the Custom Gameshows
                  channel&apos;s use of your contribution or works derived from
                  it.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Open source &amp; self-hosted fonts
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Thanks to the open-source projects and libraries this site is
                  built on. The source code is released under the{" "}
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
            </>
          ) : (
            <>
              <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                Bản quyền các nội dung văn bản gốc và media (nếu có) thuộc về{" "}
                <strong className="text-(--sn-ink)" translate="no">
                  SongNgư.xyz
                </strong>
                , trừ khi có thông báo khác. Tất cả tên thương hiệu, logo của
                đối tác và liên minh thuộc về chủ sở hữu tương ứng.
              </p>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Dự án Wiki
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Mọi dự án wiki tại{" "}
                  <strong className="text-(--sn-ink)" translate="no">
                    SongNgư.xyz
                  </strong>
                  , trừ khi có thông báo khác tại dự án, đều sử dụng giấy phép{" "}
                  <strong className="text-(--sn-ink)">
                    Creative Commons Ghi công - Chia sẻ tương tự (CC BY-SA) 4.0
                  </strong>
                  . Khi bạn đóng góp nội dung vào các dự án wiki của tôi, bạn
                  đồng ý một cách vô điều kiện việc cấp phép nội dung đó theo
                  giấy phép Creative Commons phù hợp với dự án.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Custom Gameshows Wiki
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Bằng việc đóng góp vào dự án này, bạn hoàn toàn từ bỏ quyền sử
                  dụng thương mại theo giấy phép{" "}
                  <strong className="text-(--sn-ink)">
                    Creative Commons Ghi công - Không thương mại - Chia sẻ tương
                    tự (CC BY-NC-SA) 4.0
                  </strong>{" "}
                  đối với việc kênh Custom Gameshows sử dụng đóng góp của bạn và
                  bất kỳ tác phẩm phái sinh nào từ đóng góp đó. Điều này có
                  nghĩa là bạn không thể yêu cầu bất kỳ khoản phí nào từ kênh
                  Custom Gameshows cho việc sử dụng đóng góp của bạn.
                </p>
              </div>

              <div>
                <h2 className="m-0 mb-2 font-display font-semibold text-[22px]">
                  Mã nguồn mở và Font chữ
                </h2>
                <p className="m-0" style={{ color: "var(--sn-muted)" }}>
                  Chân thành cảm ơn các dự án mã nguồn mở và thư viện đã hỗ trợ
                  xây dựng trang web này. Mã nguồn được phân phối dưới{" "}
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
                  . Các bộ chữ thương hiệu (
                  <span translate="no">Montserrat</span> và{" "}
                  <span translate="no">Be Vietnam Pro</span>) được tự lưu trữ
                  (self-hosted) theo giấy phép SIL Open Font License 1.1.
                </p>
              </div>
            </>
          )}

          <div
            className="pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-[16px]"
            style={{ borderColor: "var(--sn-border)", color: "var(--sn-muted)" }}
          >
            <span>{t.licensesSeePrivacy}</span>
            <Link
              to="/riengtu"
              className="sn-link font-medium text-sn-ocean dark:text-sn-jade"
            >
              {t.privacyTitle}
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export default GiayPhep;
