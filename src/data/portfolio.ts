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
      category: "Storytelling",
      title: {
        vi: "tiệm đêm.",
        en: "tiệm đêm.",
      },
      tagline: {
        vi: "Kênh YouTube kể chuyện về tiền bạc, mưu sinh và những câu chuyện đời thường của người trẻ 18-30.",
        en: "YouTube storytelling channel sharing perspectives on finances, choices, and everyday life for young adults.",
      },
      highlights: {
        vi: ["Kênh YouTube (@tiemdem)", "Vũ trụ nhân vật", "Chuyện đời thực 18-30"],
        en: ["YouTube channel (@tiemdem)", "Recurring cast", "Real-life stories 18-30"],
      },
      overview: {
        vi: "Bắt đầu từ sở thích viết lách và kể chuyện. Mình muốn xây dựng một không gian tự sự gần gũi trên YouTube @tiemdem, nơi những tình huống về tiền bạc, mưu sinh và tâm lý người trẻ được kể lại qua một nhóm nhân vật xuyên suốt.",
        en: "Started from a love for writing and storytelling. The goal is a quiet narrative space on YouTube @tiemdem where everyday situations around finances, work, and psychology unfold through a recurring group of characters.",
      },
      stack: ["YouTube @tiemdem", "Storytelling", "Scriptwriting"],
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
        vi: "Web hỗ trợ ôn thi GPLX gọn nhẹ, gồm 600 câu lý thuyết, 60 câu điểm liệt, mẹo nhớ và 120 tình huống mô phỏng.",
        en: "Lightweight web app for driver's license prep with 600 theory questions, 60 critical checks, tips, and 120 simulations.",
      },
      highlights: {
        vi: ["600 câu lý thuyết - 60 điểm liệt", "Mẹo nhớ nhanh", "120 tình huống mô phỏng"],
        en: ["600 Theory - 60 Critical", "Quick Tips", "120 Simulations"],
      },
      overview: {
        vi: "Được xây dựng nhằm giúp mọi người ôn thi giấy phép lái xe thuận tiện và nhẹ nhàng hơn trên cả điện thoại lẫn máy tính. Ứng dụng gom đủ 600 câu hỏi lý thuyết theo từng hạng bằng, 60 câu điểm liệt, mẹo ghi nhớ nhanh và 120 tình huống mô phỏng.",
        en: "Built to help learners prepare for driver's license exams more smoothly across mobile and desktop. It brings together all 600 theory questions by license class, 60 critical questions, quick memory tips, and 120 scenario simulations.",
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
        vi: "Ứng dụng Windows hỗ trợ ôn thi MOS, mô phỏng bố cục và trải nghiệm làm bài sát chuẩn phòng thi IIG.",
        en: "Windows desktop MOS exam practice app modeled closely after the real IIG testing experience.",
      },
      highlights: {
        vi: ["29 bộ đề", "190 project - 959 tác vụ", "21 slide tài liệu"],
        en: ["29 Exam Sets", "190 Projects - 959 Tasks", "21 PDF Slides"],
      },
      overview: {
        vi: "Ứng dụng máy tính (Windows) giúp mọi người ôn thi chứng chỉ MOS (Word, Excel, PowerPoint) thuận tiện hơn với 29 bộ đề, 190 project, 959 tác vụ thực hành và 21 slide tài liệu. Giao diện và cách trình bày bài tập được mô phỏng sát với bài thi thực tế của IIG nhất có thể để người học làm quen trước khi vào phòng thi.",
        en: "Windows desktop app designed to help learners prepare for MOS certifications (Word, Excel, PowerPoint), packing 29 exam sets, 190 projects, 959 practice tasks, and 21 PDF slides. Its layout and task flow closely mirror the actual IIG exam experience so learners feel comfortable before test day.",
      },
      stack: ["Windows App", "Tauri", "React", "TypeScript"],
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
