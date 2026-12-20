// Chuỗi giao diện theo ngôn ngữ (VI trước, ngôi “tôi”, không emoji, không phóng đại).
// Dữ liệu nội dung (dự án wiki, tiện ích, liên minh, liên hệ) nằm ở src/content/.
export const strings = {
  vi: {
    siteName: "SongNgư.xyz",
    skipToContent: "Chuyển tới nội dung chính",
    navHome: "Trang chủ",
    navWikis: "Dự án Wiki",
    navTools: "Tiện ích",
    navMeta: "Meta-Wiki",
    navContact: "Liên hệ",
    navLegal: "Pháp lý",
    langToggleLabel: "Chuyển sang tiếng Anh",
    menuToggleLabel: "Mở hoặc đóng menu điều hướng",

    themeGroupLabel: "Chế độ giao diện",
    themeSystem: "Theo máy",
    themeLight: "Sáng",
    themeDark: "Tối",

    // Hero (Trang chủ)
    heroLine1: "Cùng kết nối",
    heroLine2: "ước mơ của bạn",
    heroDesc:
      "Xây dựng và kết nối giải pháp cho các thư viện tri thức hiện đại.",
    heroBtnStart: "Cùng bắt đầu",
    heroBtnExplore: "Khám phá dự án",
    hudSkyFallback: "Bầu trời đêm",
    hudDragHint: "Kéo thấu kính để quan sát bầu trời",
    hudReset: "Về Song Ngư",
    hudPauseMotion: "Tạm dừng chuyển động nền",
    hudPlayMotion: "Tiếp tục chuyển động nền",
    lensAriaLabel:
      "Thấu kính thiên văn di động — kéo chuột hoặc dùng phím mũi tên để quan sát chòm sao Song Ngư và các chòm sao ẩn; nhấn Home để trở về Song Ngư",

    // Trang Dự án Wiki (/duan)
    wikisTitle: "Dự án Wiki",
    wikisDesc:
      "Các không gian lưu trữ tri thức cộng đồng độc lập mà tôi đang vận hành hoặc đồng hành phát triển. Chọn từng dự án để xem chi tiết.",
    visitSite: "Truy cập trang",
    closeModal: "Đóng hộp thoại",
    metaStarted: "Hoạt động",
    metaRole: "Vai trò",
    metaHost: "Hạ tầng",
    metaLicense: "Giấy phép",
    allianceStripTitle: "Nền tảng lưu trữ và liên minh đồng hành",
    alliancePause: "Tạm dừng băng logo",
    alliancePlay: "Chạy băng logo",
    wikisCtaTitle: "Muốn xây dựng hoặc chuyển dịch wiki độc lập?",
    wikisCtaDesc:
      "Trao đổi trực tiếp về hạ tầng lưu trữ, quy chuẩn nội dung hoặc khám phá các tiện ích MediaWiki tôi đang phát triển.",

    // Trang Tiện ích & Công cụ (/tienich)
    toolsTitle: "Tiện ích và Công cụ",
    toolsDesc:
      "Các gadget, phần mở rộng và công cụ mã nguồn mở tôi xây dựng cho cộng đồng MediaWiki và diễn đàn.",
    toolPreviewPlaceholder: "Hình ảnh thực tế sẽ được cập nhật",
    toolUpcomingBadge: "Đang định hình",

    // Trang Liên hệ (/lienhe)
    contactTitle: "Liên hệ",
    contactDesc:
      "Mọi thắc mắc hoặc yêu cầu hợp tác về dự án wiki và tiện ích mã nguồn mở, vui lòng liên hệ qua các kênh dưới đây.",
    ownerName: "Vũ Minh Nguyên",
    ownerRole: "Chủ nhiệm · SongNgư.xyz",
    wikiContactTitle: "Liên hệ theo dự án",
    wikiContactDesc:
      "Một số wiki và nền tảng có địa chỉ hộp thư riêng dành cho hỗ trợ nội dung và bản quyền.",

    // Trang Giấy phép (/giayphep) & Điều khoản riêng tư (/riengtu)
    licensesTitle: "Giấy phép và Bản quyền",
    licensesDesc:
      "Thông tin về giấy phép Creative Commons của các dự án wiki, mã nguồn mở MIT và bộ font thương hiệu tự lưu trữ.",
    licensesSeePrivacy: "Xem thêm chính sách xử lý dữ liệu và lưu trữ cục bộ:",
    privacyTitle: "Điều khoản Quyền riêng tư",
    privacyDesc:
      "Nguyên tắc tối giản dữ liệu, tài nguyên tự lưu trữ và hạ tầng phân phối Cloudflare Workers trên SongNgư.xyz.",
    privacySeeLicenses: "Xem thêm điều khoản bản quyền và mã nguồn mở:",
    footerLicenses: "Giấy phép",
    footerPrivacy: "Quyền riêng tư",

    // 404
    notFoundTitle: "Không tìm thấy trang",
    notFoundDesc:
      "Trang bạn tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.",
    notFoundBtn: "Về trang chủ",

    // SEO
    seoHomeTitle: "SongNgư.xyz — Cùng kết nối ước mơ của bạn",
    seoHomeDesc:
      "Xây dựng và kết nối giải pháp cho các thư viện tri thức hiện đại: Wiki Lớp Học Mật Ngữ, Wiki Cookie Run tiếng Việt, Custom Gameshows Wiki, Wiki 100 Bạn Gái và các tiện ích MediaWiki.",
    seoWikisTitle: "Dự án Wiki",
    seoWikisDesc:
      "Danh sách các dự án wiki độc lập do SongNgư.xyz vận hành hoặc đồng hành phát triển.",
    seoToolsTitle: "Tiện ích và Công cụ",
    seoToolsDesc:
      "Các tiện ích mã nguồn mở cho MediaWiki và Flarum của SongNgư.xyz: TACP, Log In With MediaWiki và dự án Wizz.",
    seoLicensesTitle: "Giấy phép và Bản quyền",
    seoLicensesDesc:
      "Giấy phép Creative Commons cho các dự án wiki, giấy phép MIT cho mã nguồn và SIL OFL cho bộ chữ thương hiệu của SongNgư.xyz.",
    seoPrivacyTitle: "Điều khoản Quyền riêng tư",
    seoPrivacyDesc:
      "Chính sách tối giản dữ liệu, tự lưu trữ font chữ và hạ tầng Cloudflare Workers trên SongNgư.xyz.",
    seoContactTitle: "Liên hệ",
    seoContactDesc:
      "Các kênh liên hệ của SongNgư.xyz qua email, Discord, Facebook, Twitter, Wikipedia, Miraheze cùng hộp thư riêng của từng dự án wiki.",
    seoNotFoundTitle: "Không tìm thấy trang",
  },
  en: {
    siteName: "SongNgư.xyz",
    skipToContent: "Skip to main content",
    navHome: "Home",
    navWikis: "Wiki Projects",
    navTools: "Tools",
    navMeta: "Meta-Wiki",
    navContact: "Contact",
    navLegal: "Legal",
    langToggleLabel: "Switch to Vietnamese",
    menuToggleLabel: "Toggle navigation menu",

    themeGroupLabel: "Color theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",

    // Hero
    heroLine1: "Connecting",
    heroLine2: "your dreams",
    heroDesc:
      "Building and connecting solutions for modern knowledge libraries.",
    heroBtnStart: "Get started",
    heroBtnExplore: "Explore projects",
    hudSkyFallback: "Night sky",
    hudDragHint: "Drag the lens to explore the sky",
    hudReset: "Center Pisces",
    hudPauseMotion: "Pause sky motion",
    hudPlayMotion: "Resume sky motion",
    lensAriaLabel:
      "Movable astronomical telescope lens — drag with pointer or use arrow keys to explore Pisces and hidden constellations; press Home to return to Pisces",

    // Wiki Projects (/duan)
    wikisTitle: "Wiki Projects",
    wikisDesc:
      "Independent community encyclopedias I operate or partner on. Select any wiki to inspect its details.",
    visitSite: "Visit site",
    closeModal: "Close dialog",
    metaStarted: "Status",
    metaRole: "Role",
    metaHost: "Hosting",
    metaLicense: "License",
    allianceStripTitle: "Hosting platforms & alliances",
    alliancePause: "Pause logo strip",
    alliancePlay: "Resume logo strip",
    wikisCtaTitle: "Building or migrating an independent wiki?",
    wikisCtaDesc:
      "Reach out to discuss independent hosting, content stewardship, or explore the open-source MediaWiki tools I maintain.",

    // Tools (/tienich)
    toolsTitle: "Utilities & Tools",
    toolsDesc:
      "Open-source gadgets, extensions, and utilities built to support MediaWiki communities and companion forums.",
    toolPreviewPlaceholder: "Real screenshots coming soon",
    toolUpcomingBadge: "In planning",

    // Contact (/lienhe)
    contactTitle: "Contact",
    contactDesc:
      "For inquiries, open-source collaboration, or partnership requests, reach me through the channels below.",
    ownerName: "Vũ Minh Nguyên",
    ownerRole: "Project Lead · SongNgư.xyz",
    wikiContactTitle: "Project-specific contacts",
    wikiContactDesc:
      "Dedicated email addresses for individual wiki projects, support, and copyright inquiries.",

    // Licenses (/giayphep) & Privacy (/riengtu)
    licensesTitle: "Licenses & Copyright",
    licensesDesc:
      "Creative Commons licensing for wiki projects, MIT open-source licensing, and self-hosted brand fonts.",
    licensesSeePrivacy: "Looking for data handling and local storage details?",
    privacyTitle: "Privacy Policy",
    privacyDesc:
      "Data minimization, self-hosted assets, and Cloudflare Workers delivery terms for SongNgư.xyz.",
    privacySeeLicenses: "Looking for content copyright and open-source licenses?",
    footerLicenses: "Licenses",
    footerPrivacy: "Privacy Policy",

    // 404
    notFoundTitle: "Page not found",
    notFoundDesc:
      "The page you are looking for does not exist or has moved to another address.",
    notFoundBtn: "Back to home",

    // SEO
    seoHomeTitle: "SongNgư.xyz — Connecting your dreams",
    seoHomeDesc:
      "Building and connecting solutions for modern knowledge libraries: Wiki Lớp Học Mật Ngữ, Cookie Run Wiki, Custom Gameshows Wiki, Vietnamese Hyakkano Wiki and MediaWiki tools.",
    seoWikisTitle: "Wiki Projects",
    seoWikisDesc:
      "Independent community wiki projects operated or partnered on by SongNgư.xyz.",
    seoToolsTitle: "Utilities & Tools",
    seoToolsDesc:
      "Open-source MediaWiki and Flarum utilities by SongNgư.xyz: TACP, Log In With MediaWiki, and Wizz.",
    seoLicensesTitle: "Licenses & Copyright",
    seoLicensesDesc:
      "Creative Commons licensing for wiki projects, MIT source license, and SIL OFL brand fonts for SongNgư.xyz.",
    seoPrivacyTitle: "Privacy Policy",
    seoPrivacyDesc:
      "Data minimization, self-hosted assets, and Cloudflare Workers privacy policy for SongNgư.xyz.",
    seoContactTitle: "Contact",
    seoContactDesc:
      "How to reach SongNgư.xyz by email, Discord, Facebook, Twitter, Wikipedia and Miraheze, plus dedicated wiki project emails.",
    seoNotFoundTitle: "Page not found",
  },
};
