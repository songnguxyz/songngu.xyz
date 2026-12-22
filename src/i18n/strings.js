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
      "Các wiki cộng đồng độc lập tôi đang quản lý hoặc tham gia hỗ trợ. Chọn từng dự án để xem chi tiết.",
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
      "Nhắn tôi để trao đổi về hạ tầng lưu trữ, cách tổ chức wiki, hoặc xem các tiện ích MediaWiki tôi đang làm.",

    // Trang Tiện ích & Công cụ (/tienich)
    toolsTitle: "Tiện ích và Công cụ",
    toolsDesc:
      "Các gadget và phần mở rộng mã nguồn mở tôi viết cho MediaWiki và diễn đàn.",
    toolPreviewPlaceholder: "Hình ảnh thực tế sẽ được cập nhật",
    toolUpcomingBadge: "Đang định hình",

    // Trang Liên hệ (/lienhe)
    contactTitle: "Liên hệ",
    contactDesc:
      "Nếu bạn có câu hỏi hoặc muốn trao đổi về các dự án wiki và mã nguồn mở, hãy nhắn tôi qua các kênh dưới đây.",
    ownerName: "Vũ Minh Nguyên",
    ownerRole: "Chủ nhiệm · SongNgư.xyz",
    wikiContactTitle: "Liên hệ theo dự án",
    wikiContactDesc:
      "Một số wiki và nền tảng có hộp thư riêng cho hỗ trợ nội dung và bản quyền.",

    // Trang Giấy phép (/giayphep) & Điều khoản riêng tư (/riengtu)
    licensesTitle: "Giấy phép và Bản quyền",
    licensesDesc:
      "Giấy phép Creative Commons của các dự án wiki, mã nguồn mở MIT và bộ font thương hiệu tự lưu trữ.",
    licensesSeePrivacy: "Quyền riêng tư và lưu trữ cục bộ:",
    privacyTitle: "Điều khoản Quyền riêng tư",
    privacyDesc:
      "Cách SongNgư.xyz xử lý dữ liệu, tự lưu trữ tài nguyên và phân phối qua Cloudflare Workers.",
    privacySeeLicenses: "Bản quyền nội dung và mã nguồn mở:",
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
      "Danh sách các wiki độc lập tôi đang quản lý hoặc tham gia hỗ trợ tại SongNgư.xyz.",
    seoToolsTitle: "Tiện ích và Công cụ",
    seoToolsDesc:
      "Các tiện ích mã nguồn mở cho MediaWiki và Flarum của SongNgư.xyz: TACP, Log In With MediaWiki và dự án Wizz.",
    seoLicensesTitle: "Giấy phép và Bản quyền",
    seoLicensesDesc:
      "Giấy phép Creative Commons cho các dự án wiki, giấy phép MIT cho mã nguồn và SIL OFL cho bộ chữ thương hiệu của SongNgư.xyz.",
    seoPrivacyTitle: "Điều khoản Quyền riêng tư",
    seoPrivacyDesc:
      "Không quảng cáo, không theo dõi, font chữ tự lưu trữ và hạ tầng Cloudflare Workers trên SongNgư.xyz.",
    seoContactTitle: "Liên hệ",
    seoContactDesc:
      "Các kênh liên hệ của SongNgư.xyz qua email, WikiOasis, X, Discord, Facebook, Wikimedia, Miraheze cùng hộp thư riêng của từng dự án wiki.",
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
      "Independent wikis I run or help maintain. Pick one to see details.",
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
      "Get in touch about independent hosting or wiki setup, or look at the MediaWiki tools I maintain.",

    // Tools (/tienich)
    toolsTitle: "Utilities & Tools",
    toolsDesc:
      "Open-source gadgets and extensions I build for MediaWiki sites and forums.",
    toolPreviewPlaceholder: "Real screenshots coming soon",
    toolUpcomingBadge: "In planning",

    // Contact (/lienhe)
    contactTitle: "Contact",
    contactDesc:
      "For questions, open-source work, or wiki collaboration, reach me through any of the links below.",
    ownerName: "Vũ Minh Nguyên",
    ownerRole: "Project Lead · SongNgư.xyz",
    wikiContactTitle: "Project-specific contacts",
    wikiContactDesc:
      "Dedicated email addresses for individual wiki projects, support, and copyright questions.",

    // Licenses (/giayphep) & Privacy (/riengtu)
    licensesTitle: "Licenses & Copyright",
    licensesDesc:
      "Creative Commons licensing for wiki projects, MIT open-source licensing, and self-hosted brand fonts.",
    licensesSeePrivacy: "Privacy and local storage:",
    privacyTitle: "Privacy Policy",
    privacyDesc:
      "How SongNgư.xyz handles data, self-hosted assets, and Cloudflare Workers delivery.",
    privacySeeLicenses: "Content copyright and open-source licenses:",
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
      "Independent wikis I run or help maintain at SongNgư.xyz.",
    seoToolsTitle: "Utilities & Tools",
    seoToolsDesc:
      "Open-source MediaWiki and Flarum tools by SongNgư.xyz: TACP, Log In With MediaWiki, and Wizz.",
    seoLicensesTitle: "Licenses & Copyright",
    seoLicensesDesc:
      "Creative Commons licensing for wiki projects, MIT source license, and SIL OFL brand fonts for SongNgư.xyz.",
    seoPrivacyTitle: "Privacy Policy",
    seoPrivacyDesc:
      "No ads, no trackers, self-hosted fonts, and Cloudflare Workers hosting on SongNgư.xyz.",
    seoContactTitle: "Contact",
    seoContactDesc:
      "How to reach SongNgư.xyz by email, WikiOasis, X, Discord, Facebook, Wikimedia and Miraheze, plus dedicated wiki project emails.",
    seoNotFoundTitle: "Page not found",
  },
};
