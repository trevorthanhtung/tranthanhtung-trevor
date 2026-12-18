export interface LocalizedText {
  vi: string;
  en: string;
}

export interface LocalizedArray {
  vi: string[];
  en: string[];
}

export interface SocialLink {
  id: "linkedin" | "github" | "facebook" | "instagram" | "youtube" | "tiktok";
  name: LocalizedText;
  handle: string;
  url: string;
  primary?: boolean;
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
  overview: LocalizedText;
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

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: string[];
}

export interface PortfolioConfig {
  profile: {
    name: string;
    brandMark: string;
    brandWordmark: string;
    birthYear: number;
    email: string;
    phone: string;
    linkedinUrl: string;
    portraitPath: string;
    logoPath: string;
    location: LocalizedText;
    education: EducationInfo;
    certifications: CertificationItem[];
    skillGroups: SkillGroup[];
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
    linkedinUrl: "https://www.linkedin.com/in/thanh-t%C3%B9ng-tr%E1%BA%A7n-9b35983a9/",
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
        name: "MOS Word & Excel",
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
    skillGroups: [
      {
        id: "dev",
        label: {
          vi: "Web & Ứng dụng",
          en: "Web & Apps",
        },
        items: ["React", "TypeScript", "Tailwind CSS", "Vite", "Tauri", "Vercel"],
      },
      {
        id: "content",
        label: {
          vi: "Nội dung & Công cụ",
          en: "Content & Tools",
        },
        items: ["Storytelling", "Scriptwriting", "AI Workflow"],
      },
    ],
    role: {
      vi: "Toán Ứng Dụng, TDTU",
      en: "Applied Mathematics, TDTU",
    },
    status: {
      vi: "TP.HCM - Sẵn sàng kết nối thực tập & công việc",
      en: "Ho Chi Minh City - Open to internships & opportunities",
    },
    bio: {
      vi: "Mình là Trần Thanh Tùng (2005), sinh viên Toán Ứng Dụng tại TDTU. Ngoài giờ học, mình viết kịch bản cho kênh kể chuyện tiệm đêm. và phát triển hai ứng dụng tự học OnTapGPLX cùng MOS Desk.",
      en: "I'm Tran Thanh Tung (2005), an Applied Mathematics student at TDTU. Outside classes, I write stories for the tiệm đêm. channel and build two study apps: OnTapGPLX and MOS Desk.",
    },
    aboutStory: {
      vi: "Trang web này là nơi mình lưu lại những dự án cá nhân đang làm trong thời gian học tại TDTU - từ kênh kể chuyện tiệm đêm. đến hai ứng dụng ôn thi OnTapGPLX và MOS Desk. Mình vẫn đang học hỏi thêm mỗi ngày; nếu có cơ hội thực tập hay công việc phù hợp, mình rất mong được kết nối và trao đổi thêm.",
      en: "This site gathers the personal projects I'm working on while studying at TDTU - from the tiệm đêm. storytelling channel to two study apps, OnTapGPLX and MOS Desk. I'm still learning every day and open to internship or work opportunities where I can contribute and grow.",
    },
    socials: [
      {
        id: "linkedin",
        name: { vi: "LinkedIn (Công việc & Hồ sơ)", en: "LinkedIn (Work & Profile)" },
        handle: "Thanh Tùng Trần",
        url: "https://www.linkedin.com/in/thanh-t%C3%B9ng-tr%E1%BA%A7n-9b35983a9/",
        primary: true,
      },
      {
        id: "github",
        name: { vi: "GitHub (Mã nguồn & Releases)", en: "GitHub (Code & Releases)" },
        handle: "@trevorthanhtung",
        url: "https://github.com/trevorthanhtung",
        primary: true,
      },
      {
        id: "youtube",
        name: { vi: "YouTube Cá nhân - thanhtungg.", en: "Personal YouTube - thanhtungg." },
        handle: "@kat.thanhtungg",
        url: "https://www.youtube.com/@kat.thanhtungg",
      },
      {
        id: "tiktok",
        name: { vi: "TikTok Cá nhân", en: "Personal TikTok" },
        handle: "@kat.thanhtungg",
        url: "https://www.tiktok.com/@kat.thanhtungg",
      },
      {
        id: "instagram",
        name: { vi: "Instagram Cá nhân", en: "Personal Instagram" },
        handle: "@_.thanhtungg._",
        url: "https://www.instagram.com/_.thanhtungg._/",
      },
      {
        id: "facebook",
        name: { vi: "Facebook Cá nhân", en: "Personal Facebook" },
        handle: "tthanhtung2306",
        url: "https://www.facebook.com/tthanhtung2306/",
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
      category: "AI Storytelling",
      title: {
        vi: "tiệm đêm.",
        en: "tiệm đêm.",
      },
      tagline: {
        vi: "Kênh YouTube kể chuyện đời thực 18-30 - tự dựng vũ trụ nhân vật và diễn hoạt trọn vẹn bằng AI.",
        en: "YouTube storytelling channel for ages 18-30 - an original character universe brought to life with AI.",
      },
      highlights: {
        vi: ["Kênh YouTube (@tiemdem)", "Vũ trụ nhân vật", "Hoạt hình AI"],
        en: ["YouTube (@tiemdem)", "Character Universe", "AI Animation"],
      },
      overview: {
        vi: "Bắt đầu từ niềm thích sáng tạo và kể những câu chuyện đời thực về tiền bạc, mưu sinh và tâm lý người trẻ 18-30. Để tự vận hành trọn vẹn một kênh hoạt hình song song việc học, mình tự xây quy trình AI kết hợp 2D/2.5D Animation Engine bằng code: quản lý dàn nhân vật cố định, góc máy, giọng đọc miền Nam riêng cho từng vai, khớp lip-sync tự động và xuất video 16:9 lẫn Shorts 9:16. Nhân vật Tùng đang vẫy tay ngoài trang cũng chạy trực tiếp từ chính bộ rig này.",
        en: "Born from a love of storytelling around finances, work, and everyday life for ages 18-30. To produce full animated episodes solo alongside university classes, I built an AI workflow paired with a custom-coded 2D/2.5D animation engine handling a recurring cast, camera framing, per-character Vietnamese voices, automated lip-sync, and 16:9 / 9:16 video rendering. The waving Tung character on this card runs directly from that same rig.",
      },
      stack: ["YouTube @tiemdem", "AI Pipeline", "Canvas 2D/2.5D", "Python", "Voice & TTS"],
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
        vi: "Web ôn GPLX đa nền tảng, gọn nhẹ và không quảng cáo - gom đủ lý thuyết, sách mẹo, biển báo cùng clip mô phỏng, cài offline mọi thiết bị.",
        en: "Cross-platform, ad-free driver's license prep web app combining theory, tip books, traffic signs, and simulation clips with offline PWA support.",
      },
      highlights: {
        vi: ["600 câu & 60 điểm liệt", "Sách mẹo & Biển báo", "120 clip mô phỏng", "Đa nền tảng (PWA)"],
        en: ["600 Theory & 60 Critical", "Tip Books & Signs", "120 Simulation Clips", "Cross-Platform PWA"],
      },
      overview: {
        vi: "Mình tự làm trang này để ôn thi bằng lái cho dễ và tránh quảng cáo rối mắt. Ứng dụng hoạt động mượt đa nền tảng (iOS, Android, máy tính bảng, Windows, macOS) và cài dùng offline được qua PWA. Mọi thứ được gom gọn vào một chỗ: 600 câu lý thuyết kèm 60 câu điểm liệt, phần mẹo tổng hợp từ sách mẹo, tra cứu biển báo cùng 120 clip tình huống mô phỏng.",
        en: "Built as an all-in-one study tool to make driver's license prep simpler and ad-free across every platform (iOS, Android, tablet, Windows, and macOS) with offline PWA support. Instead of switching between scattered sources, it brings 600 theory questions (including 60 critical checks), tip books, traffic signs, and 120 video simulation clips into one place.",
      },
      stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "PWA"],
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
        vi: "App Windows ôn MOS offline (2016/2019/365) - mở thao tác trực tiếp trên Office, chia màn hình sát phòng thi IIG và tự chấm điểm.",
        en: "Offline Windows MOS trainer (2016/2019/365) launching live Word, Excel, and PowerPoint in an IIG-style split screen with auto-grading.",
      },
      highlights: {
        vi: ["29 bộ đề & 190 project", "Office thật", "Tự chấm điểm", "21 slide PDF"],
        en: ["29 Packs & 190 Projects", "Live Office", "Auto-Grading", "21 PDF Slides"],
      },
      overview: {
        vi: "Khi ôn thi chứng chỉ MOS, các phần mềm luyện thi như GMetrix thường cần key bản quyền hoặc khó tự ôn tại nhà. Mình làm MOS Desk để bản thân và bạn bè có thể tự luyện Word, Excel, PowerPoint ngay trên Windows hoàn toàn offline. Ứng dụng gom sẵn 29 bộ đề (190 project, 959 tác vụ) cùng 21 slide lý thuyết, chia đôi màn hình thao tác trực tiếp trên Office thật (2016/2019/365) sát bố cục phòng thi IIG và tự động chấm điểm sau khi nộp bài.",
        en: "Standard MOS practice tools like GMetrix often require paid keys or online access, making solo practice inconvenient. I built MOS Desk so friends and I can practice Word, Excel, and PowerPoint completely offline on Windows. It bundles 29 exam packs (190 projects, 959 tasks) and 21 theory PDFs, docking alongside live Microsoft Office (2016/2019/365) in an IIG-style split screen with local auto-grading.",
      },
      stack: ["Tauri", "Rust", "React", "TypeScript"],
      logoImage: "/images/mos-desk-logo.png",
      coverImage: "",
      liveUrl: "",
      downloadUrl:
        "https://github.com/trevorthanhtung/MOS-Desk-Releases/releases/latest/download/MOS-Desk-Setup-x64.exe",
      repoUrl: "https://github.com/trevorthanhtung/MOS-Desk",
    },
  ],

  toolkit: ["Storytelling", "React", "TypeScript", "Tauri", "Vercel"],
};
