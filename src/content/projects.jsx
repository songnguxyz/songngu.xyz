import React from "react";
import {
  SiBluesky,
  SiDiscord,
  SiFacebook,
  SiKofi,
  SiMiraheze,
  SiX,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { BookIcon } from "../components/icons";

// Các dự án wiki hiển thị trên trang Dự án Wiki (/duan).
// Khai báo riêng theo từng ngôn ngữ vì mục Cookie Run trỏ tới hai wiki khác nhau
// (vi.cookierun.wiki và cookierun.wiki) kèm logo, nhãn và kênh cộng đồng riêng.
export const projects = {
  vi: [
    {
      id: "wlhmn",
      star: "η Psc",
      name: "Wiki Lớp Học Mật Ngữ",
      domain: "lophocmatngu.wiki",
      url: "https://lophocmatngu.wiki",
      tileBg: "linear-gradient(155deg, #5e17eb 0%, #3a0ca3 100%)",
      role: "Chủ nhiệm · Original",
      started: "Từ 2019",
      host: "Miraheze",
      license: "CC BY-SA 4.0",
      description:
        "Bách khoa toàn thư và không gian lưu trữ thông tin chi tiết về vũ trụ truyện tranh Lớp Học Mật Ngữ kể từ năm 2019.",
      logoUrl: "/WLHMN.svg",
      badges: [
        {
          iconUrl: "/iwf.svg",
          title: "Thành viên IWF",
          alliance: true,
        },
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Lưu trữ bởi Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://lophocmatngu.wiki",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/wikilophocmatngu",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://go.lophocmatngu.wiki/discord",
        },
      ],
    },
    {
      id: "cookierun",
      star: "γ Psc",
      name: "Wiki Cookie Run tiếng Việt",
      domain: "vi.cookierun.wiki",
      url: "https://vi.cookierun.wiki",
      tileBg: "linear-gradient(155deg, #034faf 0%, #1a3a7c 100%)",
      role: "Chủ nhiệm",
      started: "Đang hoạt động",
      host: "ABXY",
      license: "CC BY-SA 4.0",
      description:
        "Nền tảng tri thức độc lập, toàn diện và tối ưu dành cho cộng đồng người chơi Cookie Run tiếng Việt.",
      logoUrl: "/WCRVN.png",
      badges: [
        {
          iconUrl: "/joystick.svg",
          title: "Lưu trữ bởi ABXY",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://vi.cookierun.wiki",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/vi.cookierun.wiki",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/HF3yzrj6Kf",
        },
        {
          title: "Ko-fi",
          icon: <SiKofi className="w-5 h-5" aria-hidden="true" />,
          url: "https://ko-fi.com/crwiki",
        },
      ],
    },
    {
      id: "gameshows",
      star: "ω Psc",
      name: "Custom Gameshows Wiki",
      domain: "cg.songngu.xyz",
      url: "https://cg.songngu.xyz",
      tileBg: "linear-gradient(155deg, #17143d 0%, #0b0a1f 100%)",
      role: "Đối tác",
      started: "Đang hoạt động",
      host: "Miraheze",
      license: "CC BY-NC-SA 4.0",
      description:
        "Dự án ghi chép và lưu trữ thông tin về vũ trụ Gameshow và các chương trình truyền hình mô phỏng.",
      logoUrl: "/WCG.png",
      badges: [
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Lưu trữ bởi Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://cg.songngu.xyz",
        },
        {
          title: "YouTube",
          icon: <SiYoutube className="w-5 h-5" aria-hidden="true" />,
          url: "https://youtube.com/@CustomGameshows",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/customgameshows",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/eqwvCQphhn",
        },
      ],
    },
    {
      id: "hyakkano",
      star: "ο Psc",
      name: "Wiki 100 Bạn Gái tiếng Việt",
      domain: "100bangai.songngu.xyz",
      url: "https://100bangai.songngu.xyz",
      tileBg: "linear-gradient(155deg, #226699 0%, #123c69 100%)",
      role: "Chủ nhiệm",
      started: "Đang hoạt động",
      host: "Miraheze",
      license: "CC BY-SA 4.0",
      description:
        "Dự án bách khoa toàn thư tiếng Việt lưu trữ thông tin về vũ trụ truyện tranh và anime 100 Cô Bạn Gái.",
      logoUrl: "/W100.svg",
      badges: [
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Lưu trữ bởi Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://100bangai.songngu.xyz",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/ykFWjNUgaQ",
        },
      ],
    },
  ],
  en: [
    {
      id: "wlhmn",
      star: "η Psc",
      name: "Wiki Lớp Học Mật Ngữ",
      domain: "lophocmatngu.wiki",
      url: "https://lophocmatngu.wiki",
      tileBg: "linear-gradient(155deg, #5e17eb 0%, #3a0ca3 100%)",
      role: "Project Lead · Original",
      started: "Since 2019",
      host: "Miraheze",
      license: "CC BY-SA 4.0",
      description:
        "The encyclopedia and comprehensive archive for the Lớp Học Mật Ngữ (Zodiac Classroom) comic universe since 2019.",
      logoUrl: "/WLHMN.svg",
      badges: [
        {
          iconUrl: "/iwf.svg",
          title: "IWF Member",
          alliance: true,
        },
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Hosted by Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://lophocmatngu.wiki",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/wikilophocmatngu",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://go.lophocmatngu.wiki/discord",
        },
      ],
    },
    {
      id: "cookierun",
      star: "γ Psc",
      name: "Cookie Run Wiki",
      domain: "cookierun.wiki",
      url: "https://cookierun.wiki",
      tileBg: "linear-gradient(155deg, #034faf 0%, #1a3a7c 100%)",
      role: "Project Lead",
      started: "Active",
      host: "ABXY",
      license: "CC BY-SA 4.0",
      description:
        "An independent, comprehensive knowledge platform optimized for the global Cookie Run player community.",
      logoUrl: "/CRW.png",
      badges: [
        {
          iconUrl: "/gwn.png",
          title: "Gaming Wiki Network Member",
          alliance: true,
        },
        {
          iconUrl: "/iwf.svg",
          title: "IWF Member",
          alliance: true,
        },
        {
          iconUrl: "/joystick.svg",
          title: "Hosted by ABXY",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://cookierun.wiki",
        },
        {
          title: "X",
          icon: <SiX className="w-5 h-5" aria-hidden="true" />,
          url: "https://twitter.com/CRWiki",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/cookierun.wiki",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/D793UdcVCh",
        },
        {
          title: "Bluesky",
          icon: <SiBluesky className="w-5 h-5" aria-hidden="true" />,
          url: "https://bsky.app/profile/cookierun.wiki",
        },
        {
          title: "Ko-fi",
          icon: <SiKofi className="w-5 h-5" aria-hidden="true" />,
          url: "https://ko-fi.com/crwiki",
        },
      ],
    },
    {
      id: "gameshows",
      star: "ω Psc",
      name: "Custom Gameshows Wiki",
      domain: "cg.songngu.xyz",
      url: "https://cg.songngu.xyz",
      tileBg: "linear-gradient(155deg, #17143d 0%, #0b0a1f 100%)",
      role: "Partner",
      started: "Active",
      host: "Miraheze",
      license: "CC BY-NC-SA 4.0",
      description:
        "Document and archiving project covering the simulated game show and television programs universe.",
      logoUrl: "/WCG.png",
      badges: [
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Hosted by Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://cg.songngu.xyz",
        },
        {
          title: "YouTube",
          icon: <SiYoutube className="w-5 h-5" aria-hidden="true" />,
          url: "https://youtube.com/@CustomGameshows",
        },
        {
          title: "Facebook",
          icon: <SiFacebook className="w-5 h-5" aria-hidden="true" />,
          url: "https://facebook.com/customgameshows",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/eqwvCQphhn",
        },
      ],
    },
    {
      id: "hyakkano",
      star: "ο Psc",
      name: "Vietnamese Hyakkano Wiki",
      domain: "100bangai.songngu.xyz",
      url: "https://100bangai.songngu.xyz",
      tileBg: "linear-gradient(155deg, #226699 0%, #123c69 100%)",
      role: "Project Lead",
      started: "Active",
      host: "Miraheze",
      license: "CC BY-SA 4.0",
      description:
        "The Vietnamese encyclopedia project archiving information about the Hyakkano manga and anime series.",
      logoUrl: "/W100.svg",
      badges: [
        {
          icon: <SiMiraheze className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
          title: "Hosted by Miraheze",
          alliance: false,
        },
      ],
      links: [
        {
          title: "Wiki",
          icon: <BookIcon className="w-5 h-5" aria-hidden="true" />,
          url: "https://100bangai.songngu.xyz",
        },
        {
          title: "Discord",
          icon: <SiDiscord className="w-5 h-5" aria-hidden="true" />,
          url: "https://discord.gg/ykFWjNUgaQ",
        },
      ],
    },
  ],
};
