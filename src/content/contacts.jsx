import React from "react";
import {
  SiDiscord,
  SiFacebook,
  SiGithub,
  SiGmail,
  SiMiraheze,
  SiWikimediafoundation,
  SiX,
} from "@icons-pack/react-simple-icons";

// Icon mạng xã hội ở footer (dùng Simple Icons).
export const socialLinks = [
  { name: "Facebook", href: "https://facebook.com/songngu.xyz", icon: SiFacebook },
  { name: "X", href: "https://twitter.com/songnguxyz", icon: SiX },
  { name: "GitHub", href: "https://github.com/songnguxyz", icon: SiGithub },
  { name: "Email", href: "mailto:xinchao@songngu.xyz", icon: SiGmail },
];

// Kênh liên hệ chung, hiển thị trên trang Liên hệ.
export const contactChannels = [
  {
    label: "WikiOasis",
    handle: "Pisces",
    href: "https://meta.wikioasis.org/wiki/User:Pisces",
    icon: (
      <img
        src="/wikioasis.png"
        alt=""
        width="28"
        height="28"
        className="w-7 h-7 object-contain"
      />
    ),
    variant: "wikioasis",
  },
  {
    label: "X",
    handle: "@songnguxyz",
    href: "https://twitter.com/songnguxyz",
    icon: <SiX className="w-6 h-6" aria-hidden="true" />,
    variant: "twitter",
  },
  {
    label: "Discord",
    handle: "@songngu.xyz",
    href: "https://discord.com/users/663741516971507772",
    icon: <SiDiscord className="w-7 h-7" aria-hidden="true" />,
    variant: "discord",
  },
  {
    label: "Facebook",
    handle: "songngu.xyz",
    href: "https://facebook.com/songngu.xyz",
    icon: <SiFacebook className="w-7 h-7" aria-hidden="true" />,
    variant: "facebook",
  },
  {
    label: "Wikimedia",
    handle: "Song Ngư",
    href: "https://meta.wikimedia.org/wiki/User:Song_Ng%C6%B0",
    icon: <SiWikimediafoundation className="w-7 h-7" aria-hidden="true" />,
    variant: "wikimedia",
  },
  {
    label: "Miraheze",
    handle: "Pisces",
    href: "https://meta.miraheze.org/wiki/User:Pisces",
    icon: <SiMiraheze className="w-7 h-7" aria-hidden="true" />,
    variant: "miraheze",
  },
];

// Địa chỉ liên hệ riêng của từng dự án wiki, ngoài các kênh chung ở trên.
export const wikiContacts = [
  {
    name: "Cookie Run Wiki",
    url: "https://cookierun.wiki",
    logoUrl: "/CRW.png",
    emails: [{ addr: "pisces@cookierun.wiki" }],
  },
  {
    name: "Wiki Lớp Học Mật Ngữ",
    url: "https://lophocmatngu.wiki",
    logoUrl: "/WLHMN.svg",
    emails: [
      {
        addr: "hotro@lophocmatngu.wiki",
        note: { vi: "Hỗ trợ dự án", en: "Project support" },
      },
      {
        addr: "banquyen@lophocmatngu.wiki",
        note: {
          vi: "Bản quyền & sở hữu trí tuệ",
          en: "Copyright & intellectual property",
        },
      },
    ],
  },
  {
    name: "WikiOasis Foundation",
    url: "https://wikioasis.org",
    logoUrl: "/wikioasis.png",
    emails: [
      {
        addr: "pisces@wikioasis.org",
        note: {
          vi: "Liên hệ cá nhân tại nền tảng",
          en: "Platform personal contact",
        },
      },
    ],
  },
];
