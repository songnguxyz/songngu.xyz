import React from "react";
import { SiMiraheze } from "@icons-pack/react-simple-icons";

// Nền tảng lưu trữ và liên minh, hiển thị ở dải logo trên trang Dự án Wiki.
export const affiliations = {
  vi: [
    {
      id: "miraheze",
      name: "Miraheze",
      icon: <SiMiraheze className="w-6 h-6 shrink-0" aria-hidden="true" />,
      description:
        "Nền tảng wiki mã nguồn mở phi lợi nhuận lâu đời, hiện lưu trữ Wiki Lớp Học Mật Ngữ cùng nhiều dự án cộng đồng khác",
    },
    {
      id: "wikioasis",
      name: "WikiOasis",
      logoUrl: "/wikioasis.png",
      description:
        "Hệ sinh thái wiki mở và linh hoạt để phát triển, quản lý và tùy biến các wiki quy mô vừa và nhỏ",
    },
    {
      id: "abxy",
      name: "ABXY (StrategyWiki)",
      logoUrl: "/joystick.svg",
      description:
        "Hạ tầng máy chủ độc lập và phi thương mại và là đối tác cung cấp giải pháp hosting tự do cho Cookie Run Wiki",
    },
    {
      id: "iwf",
      name: "Independent Wiki Federation",
      logoUrl: "/iwf.svg",
      url: "https://indiewikifederation.org",
      description:
        "Liên minh bảo vệ và thúc đẩy các wiki độc lập, thoát khỏi sự chi phối của các tập đoàn thương mại, mang lại trải nghiệm tốt nhất cho người dùng",
    },
  ],
  en: [
    {
      id: "miraheze",
      name: "Miraheze",
      icon: <SiMiraheze className="w-6 h-6 shrink-0" aria-hidden="true" />,
      description:
        "A non-profit open-source wiki hosting platform home to Custom Gameshows Wiki and other community projects",
    },
    {
      id: "wikioasis",
      name: "WikiOasis",
      logoUrl: "/wikioasis.png",
      description:
        "An open and flexible wiki ecosystem for developing, managing, and customizing small to medium wikis",
    },
    {
      id: "abxy",
      name: "ABXY (StrategyWiki)",
      logoUrl: "/joystick.svg",
      description:
        "Independent and non-commercial server infrastructure providing hosting solutions for Cookie Run Wiki",
    },
    {
      id: "iwf",
      name: "Independent Wiki Federation",
      logoUrl: "/iwf.svg",
      url: "https://indiewikifederation.org",
      description:
        "An alliance protecting and promoting independent wikis, free from commercial wiki farm control, delivering a better user experience",
    },
  ],
};
