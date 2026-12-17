export interface LocalizedText {
  vi: string;
  en: string;
}

export interface LocalizedArray {
  vi: string[];
  en: string[];
}

export interface SocialLink {
  id: "github" | "facebook" | "instagram" | "youtube" | "tiktok";
  name: string;
  handle: string;
  url: string;
}

export interface LabProject {
  id: string;
  slug: string;
  featured?: boolean;
  logoImage?: string;
  coverImage?: string;
  year: string;
  category: string;
  title: LocalizedText;
  tagline: LocalizedText;
  highlights: LocalizedArray;
  problem: LocalizedText;
  stack: string[];
  liveUrl?: string;
  downloadUrl?: string;
  repoUrl?: string;
}

export interface EducationInfo {
  school: string;
  major: LocalizedText;
  period: LocalizedText;
}

export interface CertificationItem {
  id: string;
  name: string;
  detail: LocalizedText;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    brandMark: string;
    brandWordmark: string;
    birthYear: number;
    email: string;
    phone: string;
    portraitPath: string;
    logoPath: string;
    location: LocalizedText;
    education: EducationInfo;
    certifications: CertificationItem[];
    role: LocalizedText;
    status: LocalizedText;
    bio: LocalizedText;
    aboutStory: LocalizedText;
    socials: SocialLink[];
    vietQr: {
      bankCode: string;
      bankName: string;
      accountNo: string;
      accountName: string;
      baseUrl: string;
    };
  };
  projects: LabProject[];
  toolkit: string[];
}

/**
 * CẤU HÌNH TRUNG TÂM PORTFOLIO - THANHTUNGG.
 * -----------------------------------------------------------------
 * Chỉnh sửa thông tin cá nhân, link MXH, VietQR và danh sách dự án
 * ngay trong file này mà không cần sửa code giao diện JSX.
 */
export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: "Trần Thanh Tùng",
    brandMark: "tg.",
    brandWordmark: "THANHTUNGG.",
    birthYear: 2005,
    email: "trevorthanhtung@gmail.com",
    phone: "0816158215",
    portraitPath: "/images/portrait.jpg",
    logoPath: "/images/logo-tg.jpg",
    location: {
      vi: "TP.HCM",
      en: "Ho Chi Minh City",
    },
    education: {
      school: "TDTU",
      major: {
        vi: "Toán Ứng Dụng",
        en: "Applied Mathematics",
      },
      period: {
        vi: "2025 - Hiện tại",
        en: "2025 - Present",
      },
    },
    certifications: [
      {
        id: "mos",
        name: "MOS 1 & MOS 2",
        detail: {
          vi: "Microsoft Office Specialist",
          en: "Microsoft Office Specialist",
        },
      },
      {
        id: "aptis",
        name: "Aptis General - B1",
        detail: {
          vi: "British Council",
          en: "British Council",
        },
      },
    ],
    role: {
      vi: "2K5 - TOÁN ỨNG DỤNG, TDTU",
      en: "2K5 - APPLIED MATH, TDTU",
    },
    status: {
      vi: "TP.HCM - Sẵn sàng kết nối thực tập & công việc",
      en: "Ho Chi Minh City - Open to internships & opportunities",
    },
    bio: {
      vi: "Mình là Trần Thanh Tùng (2005), sinh viên ngành Toán Ứng Dụng tại TDTU. Ngoài giờ học, mình dành thời gian sáng tạo nội dung cho kênh kể chuyện tiệm đêm. và phát triển hai dự án tự học là OnTapGPLX cùng MOS Desk.",
      en: "I'm Tran Thanh Tung (2005), an Applied Mathematics student at TDTU. Outside classes, I write and create stories for the tiệm đêm. channel alongside building two study apps: OnTapGPLX and MOS Desk.",
    },
    aboutStory: {
      vi: "Trang web này là nơi mình lưu lại những dự án cá nhân đang theo đuổi trong thời gian đi học tại TDTU. Mình vẫn đang học hỏi mỗi ngày về cách làm sản phẩm và ứng dụng AI hiệu quả hơn. Nếu bạn hoặc anh/chị ghé qua và có cơ hội thực tập hay công việc phù hợp, mình rất mong được kết nối và trao đổi thêm.",
      en: "This site documents the personal projects I'm working on while studying at TDTU. I'm still learning every day about building useful tools and applying AI thoughtfully. If you happen to stop by with an internship or role that might be a good fit, I'd be glad to connect.",
    },
    socials: [
      {
        id: "youtube",
        name: "YouTube - thanhtungg.",
        handle: "@kat.thanhtungg",
        url: "https://www.youtube.com/@kat.thanhtungg",
      },
      {
        id: "tiktok",
        name: "TikTok",
        handle: "@kat.thanhtungg",
        url: "https://www.tiktok.com/@kat.thanhtungg",
      },
      {
        id: "instagram",
        name: "Instagram",
        handle: "@_.thanhtungg._",
        url: "https://www.instagram.com/_.thanhtungg._/",
      },
      {
        id: "facebook",
        name: "Facebook",
        handle: "tthanhtung2306",
        url: "https://www.facebook.com/tthanhtung2306/",
      },
      {
        id: "github",
        name: "GitHub",
        handle: "@trevorthanhtung",
        url: "https://github.com/trevorthanhtung",
      },
    ],
    vietQr: {
      bankCode: "MB",
      bankName: "MB Bank",
      accountNo: "0816158215",
      accountName: "TRAN THANH TUNG",
      baseUrl: "https://img.vietqr.io/image/MB-0816158215-qr_only.png",
    },
  },

  projects: [
    {
      id: "tiem-dem",
      slug: "tiem-dem",
      featured: true,
      year: "2026",
      category: "Storytelling",
      title: {
        vi: "tiệm đêm.",
        en: "tiệm đêm.",
      },
      tagline: {
        vi: "Kênh storytelling kể về những góc khuất, tiền bạc và câu chuyện đời thường của người trẻ 18-30.",
        en: "Storytelling channel sharing perspectives on finances, hidden corners, and everyday choices of young adults.",
      },
      highlights: {
        vi: ["Storytelling 18-30", "Vũ trụ nhân vật", "Chuyện đời thực"],
        en: ["Storytelling 18-30", "Character Universe", "Real Stories"],
      },
      problem: {
        vi: "Bắt đầu từ sở thích viết lách và kể chuyện. Mình muốn xây dựng một không gian tự sự gần gũi, nơi những tình huống về tiền bạc, mưu sinh và tâm lý người trẻ được kể lại qua một nhóm nhân vật xuyên suốt.",
        en: "Started from a love for writing and storytelling. The goal is a quiet narrative space where everyday dilemmas around finances, work, and psychology unfold through a recurring cast of characters.",
      },
      stack: ["YouTube", "Storytelling", "Scriptwriting", "Content"],
      logoImage: "/images/tiem-dem-avatar.png",
      coverImage: "/images/tiem-dem-banner.png",
      liveUrl: "https://www.youtube.com/@tiemdem",
      repoUrl: "",
    },
    {
      id: "ontap-gplx",
      slug: "ontap-gplx",
      featured: false,
      year: "2026",
      category: "Web App",
      title: {
        vi: "OnTapGPLX",
        en: "OnTapGPLX",
      },
      tagline: {
        vi: "Web giúp mọi người ôn thi GPLX gọn nhẹ, có đủ lý thuyết, mẹo ghi nhớ và bài tập mô phỏng.",
        en: "Lightweight web app for driver's license exam prep with theory, study tips, and simulation exercises.",
      },
      highlights: {
        vi: ["600 câu lý thuyết", "Mẹo ôn thi hay", "Bài tập mô phỏng"],
        en: ["Theory Bank", "Study Tips", "Simulations"],
      },
      problem: {
        vi: "Được xây dựng nhằm giúp mọi người ôn thi giấy phép lái xe thuận tiện và nhẹ nhàng hơn. Ngoài bộ câu hỏi lý thuyết và phần chấm điểm liệt, trang có tổng hợp thêm các mẹo ghi nhớ nhanh cùng bài tập mô phỏng tình huống để luyện sát với đề thi thực tế.",
        en: "Built to help learners prepare for driver's license exams more smoothly. Alongside the full theory bank and critical-question checks, it includes quick memory tips and scenario simulation exercises close to the real test.",
      },
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      logoImage: "/images/ontapgplx-logo.jpg",
      coverImage: "",
      liveUrl: "https://on-tap-gplx.vercel.app",
      repoUrl: "https://github.com/trevorthanhtung/OnTapGPLX",
    },
    {
      id: "mos-desk",
      slug: "mos-desk",
      featured: false,
      year: "2026",
      category: "Desktop App",
      title: {
        vi: "MOS Desk",
        en: "MOS Desk",
      },
      tagline: {
        vi: "Ứng dụng hỗ trợ ôn thi MOS trên máy tính, mô phỏng bố cục và trải nghiệm làm bài sát chuẩn phòng thi IIG.",
        en: "Windows desktop MOS exam practice app modeled closely after the real IIG testing experience.",
      },
      highlights: {
        vi: ["29 bộ đề", "190 project - 959 tác vụ", "Sát chuẩn thi IIG"],
        en: ["29 Exam Sets", "190 Projects - 959 Tasks", "IIG Exam Format"],
      },
      problem: {
        vi: "Ứng dụng máy tính (Windows) giúp mọi người ôn thi chứng chỉ MOS (Word, Excel, PowerPoint) thuận tiện hơn với 29 bộ đề, 190 project, 959 tác vụ thực hành và 21 slide tài liệu. Giao diện và cách trình bày bài tập được mô phỏng sát với bài thi thực tế của IIG nhất có thể để người học làm quen trước khi vào phòng thi.",
        en: "Windows desktop app designed to help learners prepare for MOS certifications (Word, Excel, PowerPoint), packing 29 exam sets, 190 projects, 959 practice tasks, and 21 PDF slides. Its layout and workflow closely mirror the real IIG testing experience so you feel ready on exam day.",
      },
      stack: ["Windows App", "TypeScript", "MOS Suite"],
      logoImage: "/images/mos-desk-logo.png",
      coverImage: "",
      liveUrl: "",
      downloadUrl:
        "https://github.com/trevorthanhtung/MOS-Desk-Releases/releases/latest/download/MOS-Desk-Setup-x64.exe",
      repoUrl: "https://github.com/trevorthanhtung/MOS-Desk",
    },
  ],

  toolkit: ["Storytelling", "Next.js", "TypeScript", "AI Tools", "Vercel"],
};
