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
      name: "TACP — The Amazing Command Palette",
      brandLogoUrl: "/tacp-logo.svg",
      brandLogoAlt: "Biểu trưng TACP",
      icon: <CommandKeyIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null, // Thay bằng "/screenshots/tacp.webp" khi có ảnh thực tế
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
        "Bảng lệnh điều khiển bằng bàn phím cho mọi giao diện MediaWiki (trừ Citizen). Nhấn Ctrl\u00A0+\u00A0K hoặc phím / để tìm trang, mở nhanh trang gần đây, chạy tác vụ trang và duyệt không gian tên, thể loại hay lịch sử. Chỉ cần MediaWiki core và tiện ích Gadgets — không cần cài PHP extension.",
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
        "Phần mở rộng cho diễn đàn Flarum (phát triển trên nền FoF OAuth) cho phép người dùng đăng nhập bằng tài khoản từ bất kỳ trang MediaWiki nào bật OAuth 2.0. Cài đặt nhanh qua Composer để đồng bộ tài khoản giữa wiki và diễn đàn cộng đồng.",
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
        "Dự án phần mở rộng MediaWiki đang trong giai đoạn thống nhất thiết kế, hướng tới mục tiêu trở thành giải pháp thay thế tiện ích mở rộng Page Forms ổn định, dễ bảo trì và có thể sử dụng lâu dài cho các wiki cộng đồng.",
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
      name: "TACP — The Amazing Command Palette",
      brandLogoUrl: "/tacp-logo.svg",
      brandLogoAlt: "TACP logo",
      icon: <CommandKeyIcon className="w-6 h-6" aria-hidden="true" />,
      screenshotUrl: null,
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
        "A keyboard-driven command palette gadget for every MediaWiki skin except Citizen. Press Ctrl\u00A0+\u00A0K or / to search pages, jump to recent history, run page actions, and browse namespaces, categories, and users. Requires only MediaWiki core and Gadgets — no PHP extension needed.",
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
        "An addon for FoF OAuth that lets users sign into a Flarum forum from any MediaWiki instance with OAuth 2.0 enabled. Install via Composer to keep accounts unified across your wiki and companion forum.",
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
        "An upcoming MediaWiki extension currently in design, intended to serve as a stable, maintainable, long-term replacement for the Page Forms extension across community wikis.",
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
