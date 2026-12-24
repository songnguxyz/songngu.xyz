import React from "react";
import {
  SiGithub,
  SiJavascript,
  SiPackagist,
  SiPhp,
} from "@icons-pack/react-simple-icons";
import {
  BookIcon,
  CommandKeyIcon,
  FormLayoutIcon,
  OAuthShieldIcon,
  TagIcon,
} from "../components/icons";

// Các tiện ích và công cụ mã nguồn mở hiển thị trên trang /tienich.
// Thuộc tính `screenshotUrl` sẵn sàng nhận ảnh chụp thực tế của dự án khi bạn bổ sung vào public/.
export const tools = {
  vi: [
    {
      id: "tacp",
      name: "The Amazing Command Palette",
      brandLogoUrl: "/tacp-logo.svg",
      brandLogoAlt: "Biểu trưng TACP",
      icon: <CommandKeyIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: "/screenshots/tacp.webp",
      screenshotWidth: 640,
      screenshotHeight: 458,
      previewKind: "tacp",
      meta: [
        {
          icon: <SiJavascript className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki Gadget · Codex",
        },
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki 1.43+ LTS",
        },
        {
          icon: <CommandKeyIcon className="w-4 h-4" aria-hidden="true" />,
          label: "~3\u00A0KB gzip",
        },
      ],
      description:
        "Bảng lệnh điều khiển bằng bàn phím cho mọi giao diện MediaWiki (trừ Citizen). Nhấn Ctrl\u00A0+\u00A0K hoặc phím / để tìm trang, mở trang gần đây, chạy tác vụ trang và duyệt không gian tên, thể loại hay lịch sử. Chỉ cần MediaWiki core và tiện ích Gadgets, không cần cài thêm PHP extension.",
      actions: [
        {
          label: "GitHub",
          url: "https://github.com/songnguxyz/tacp-gadget",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: true,
        },
        {
          label: "Tài liệu sử dụng",
          url: "https://github.com/songnguxyz/tacp-gadget#readme",
          icon: <BookIcon className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
    {
      id: "flarum-oauth",
      name: "Log In With MediaWiki",
      brandLogoUrl: null,
      icon: <OAuthShieldIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null, // Thay bằng "/screenshots/flarum-oauth.webp" khi có ảnh thực tế
      previewKind: "flarum",
      meta: [
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "v1.3 Maxwell",
        },
        {
          icon: <SiPhp className="w-4 h-4" aria-hidden="true" />,
          label: "PHP · FoF OAuth",
        },
        {
          icon: <OAuthShieldIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki 1.35+ · OAuth 2.0",
        },
      ],
      description:
        "Phần mở rộng cho diễn đàn Flarum (viết trên nền FoF OAuth) cho phép đăng nhập bằng tài khoản từ bất kỳ trang MediaWiki nào bật OAuth 2.0. Cài qua Composer để dùng chung tài khoản giữa wiki và diễn đàn.",
      actions: [
        {
          label: "GitHub",
          url: "https://github.com/songnguxyz/flarum-ext-oauth-mediawiki",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: true,
        },
        {
          label: "Phiên bản v1.3",
          url: "https://github.com/songnguxyz/flarum-ext-oauth-mediawiki/releases/tag/v1.3",
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
        {
          label: "Packagist",
          url: "https://packagist.org/packages/songnguxyz/oauth-mediawiki",
          icon: <SiPackagist className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
    {
      id: "wizz",
      name: "Wizz",
      upcoming: true,
      brandLogoUrl: null,
      icon: <FormLayoutIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null,
      previewKind: "wizz",
      meta: [
        {
          icon: <FormLayoutIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki Extension",
        },
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "Đang định hình · Sắp ra mắt",
        },
      ],
      description:
        "Phần mở rộng MediaWiki đang trong giai đoạn thống nhất thiết kế, dự kiến thay thế Page Forms theo hướng ổn định và dùng được lâu dài cho các wiki cộng đồng.",
      actions: [
        {
          label: "Theo dõi trên GitHub",
          url: "https://github.com/songnguxyz/mediawiki-extension-wizz",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
  ],
  en: [
    {
      id: "tacp",
      name: "The Amazing Command Palette",
      brandLogoUrl: "/tacp-logo.svg",
      brandLogoAlt: "TACP logo",
      icon: <CommandKeyIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: "/screenshots/tacp.webp",
      screenshotWidth: 640,
      screenshotHeight: 458,
      previewKind: "tacp",
      meta: [
        {
          icon: <SiJavascript className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki Gadget · Codex",
        },
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki 1.43+ LTS",
        },
        {
          icon: <CommandKeyIcon className="w-4 h-4" aria-hidden="true" />,
          label: "~3\u00A0KB gzip",
        },
      ],
      description:
        "A keyboard command palette for every MediaWiki skin except Citizen. Press Ctrl\u00A0+\u00A0K or / to search pages, open recent history, run page actions, and browse namespaces, categories, and users. It only needs MediaWiki core and the Gadgets extension, with no PHP extension required.",
      actions: [
        {
          label: "GitHub",
          url: "https://github.com/songnguxyz/tacp-gadget",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: true,
        },
        {
          label: "Documentation",
          url: "https://github.com/songnguxyz/tacp-gadget#readme",
          icon: <BookIcon className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
    {
      id: "flarum-oauth",
      name: "Log In With MediaWiki",
      brandLogoUrl: null,
      icon: <OAuthShieldIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null,
      previewKind: "flarum",
      meta: [
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "v1.3 Maxwell",
        },
        {
          icon: <SiPhp className="w-4 h-4" aria-hidden="true" />,
          label: "PHP · FoF OAuth",
        },
        {
          icon: <OAuthShieldIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki 1.35+ · OAuth 2.0",
        },
      ],
      description:
        "A FoF OAuth addon that lets people sign in to a Flarum forum with an account from any MediaWiki site that has OAuth 2.0 enabled. Install it with Composer to share accounts between your wiki and forum.",
      actions: [
        {
          label: "GitHub",
          url: "https://github.com/songnguxyz/flarum-ext-oauth-mediawiki",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: true,
        },
        {
          label: "Release v1.3",
          url: "https://github.com/songnguxyz/flarum-ext-oauth-mediawiki/releases/tag/v1.3",
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
        {
          label: "Packagist",
          url: "https://packagist.org/packages/songnguxyz/oauth-mediawiki",
          icon: <SiPackagist className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
    {
      id: "wizz",
      name: "Wizz",
      upcoming: true,
      brandLogoUrl: null,
      icon: <FormLayoutIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null,
      previewKind: "wizz",
      meta: [
        {
          icon: <FormLayoutIcon className="w-4 h-4" aria-hidden="true" />,
          label: "MediaWiki Extension",
        },
        {
          icon: <TagIcon className="w-4 h-4" aria-hidden="true" />,
          label: "In planning · Upcoming",
        },
      ],
      description:
        "A MediaWiki extension in early design, planned as a stable, long-term replacement for Page Forms on community wikis.",
      actions: [
        {
          label: "Follow on GitHub",
          url: "https://github.com/songnguxyz/mediawiki-extension-wizz",
          icon: <SiGithub className="w-4 h-4" aria-hidden="true" />,
          primary: false,
        },
      ],
    },
  ],
};
