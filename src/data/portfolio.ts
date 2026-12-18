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
  problem: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText;
  stack: string[];
  liveUrl?: string;
  downloadUrl?: string;
  repoUrl?: string;
}

export interface EducationInfo {
  school: string;
  major: LocalizedText;
  period: LocalizedText;
  focus: LocalizedText;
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
      focus: {
        vi: "Tư duy phân tích định lượng, mô hình hóa logic và ứng dụng vào sản phẩm phần mềm",
        en: "Quantitative reasoning, logical modeling, and applying structured thinking to software",
      },
    },
    certifications: [
      {
        id: "mos",
        name: "MOS 1 & MOS 2",
        detail: {
          vi: "Microsoft Office Specialist - Chương trình chuẩn TDTU",
          en: "Microsoft Office Specialist - TDTU Track",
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
        id: "math",
        label: {
          vi: "Nền tảng Toán & Logic",
          en: "Math & Analytical Logic",
        },
        items: ["Applied Mathematics", "Structured Modeling", "Problem Decomposition"],
      },
      {
        id: "dev",
        label: {
          vi: "Xây dựng sản phẩm",
          en: "Product & Engineering",
        },
        items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      },
      {
        id: "content",
        label: {
          vi: "Nội dung & Công cụ",
          en: "Content & Workflow",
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
      vi: "Mình là Trần Thanh Tùng (2005), sinh viên Toán Ứng Dụng tại TDTU. Mình rèn tư duy logic từ toán học để xây dựng hai ứng dụng tự học OnTapGPLX, MOS Desk và viết kịch bản cho kênh kể chuyện tiệm đêm.",
      en: "I'm Tran Thanh Tung (2005), an Applied Mathematics student at TDTU. I bring structured mathematical thinking to building two study tools—OnTapGPLX and MOS Desk—alongside writing stories for tiệm đêm.",
    },
    aboutStory: {
      vi: "Trang web này lưu lại quá trình mình học Toán Ứng Dụng tại TDTU và biến những vấn đề gặp phải hằng ngày thành sản phẩm cụ thể. Từ việc tổ chức hàng trăm câu hỏi, kiểm tra ràng buộc logic cho app ôn thi đến việc kể những câu chuyện gần gũi ở tiệm đêm., mình tập trung làm ra thứ dùng được thật và rõ ràng. Hiện mình đang tìm kiếm cơ hội thực tập phù hợp để học hỏi thêm trong môi trường thực tế.",
      en: "This site documents my journey studying Applied Mathematics at TDTU and turning everyday study problems into working tools. From structuring question banks and rule-based exam logic to writing narrative scripts for tiệm đêm., I focus on practical clarity. I am currently open to internship opportunities where I can contribute and learn in a real-world team.",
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
        vi: "Kênh YouTube dự án kể về tiền bạc, lựa chọn mưu sinh và câu chuyện đời thường của người trẻ 18-30.",
        en: "Project YouTube channel sharing grounded stories on finances, choices, and everyday life for young adults.",
      },
      highlights: {
        vi: ["Kênh dự án (@tiemdem)", "Vũ trụ nhân vật xuyên suốt", "Chuyện tài chính & đời thực"],
        en: ["Project channel (@tiemdem)", "Recurring cast", "Personal finance & life"],
      },
      problem: {
        vi: "Nhiều nội dung về tiền bạc và áp lực tuổi trẻ thường quá khô khan hoặc nặng lý thuyết, khiến người xem khó đồng cảm và giữ thói quen theo dõi lâu dài.",
        en: "Many discussions around personal finances and early-career pressure feel overly textbook, making it hard for young viewers to connect.",
      },
      solution: {
        vi: "Mình tự xây dựng một thế giới nhân vật cố định (khác với kênh cá nhân @kat.thanhtungg), viết kịch bản theo lối đối thoại tự sự về các tình huống thật như chi tiêu, công việc và tâm lý mưu sinh.",
        en: "Built a recurring cast of characters on a dedicated channel (separate from my personal @kat.thanhtungg channel), scripting short narrative dialogues around real spending and life dilemmas.",
      },
      impact: {
        vi: "Định hình trọn bộ nhận diện hình ảnh, tuyến nhân vật và quy trình sản xuất nội dung độc lập trên YouTube @tiemdem.",
        en: "Established the visual identity, character roster, and repeatable script-to-video pipeline on YouTube @tiemdem.",
      },
      stack: ["YouTube @tiemdem", "Storytelling", "Scriptwriting", "Visual Direction"],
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
        vi: ["600 câu lý thuyết", "Kiểm tra điểm liệt", "Bài tập mô phỏng"],
        en: ["600 Theory Questions", "Critical-Rule Check", "Simulations"],
      },
      problem: {
        vi: "Các trang ôn thi GPLX hiện tại thường nhiều quảng cáo, rối mắt trên điện thoại và không tách rõ nhóm câu hỏi điểm liệt dễ mất điểm oan.",
        en: "Existing exam prep sites are often cluttered with ads on mobile and fail to highlight critical-fail rules clearly.",
      },
      solution: {
        vi: "Chuẩn hóa dữ liệu 600 câu hỏi và quy tắc chấm trượt theo từng câu điểm liệt; thiết kế giao diện tối giản với TypeScript/Next.js kèm phần mẹo nhớ nhanh và bài tập mô phỏng tình huống.",
        en: "Structured the 600-question bank and instant critical-question validation logic in TypeScript/Next.js, paired with quick memory tips and scenario simulations.",
      },
      impact: {
        vi: "Vận hành công khai, miễn phí và phản hồi tức thì trên cả điện thoại lẫn máy tính qua Vercel.",
        en: "Deployed publicly as a fast, ad-free web app accessible across mobile and desktop via Vercel.",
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
        vi: ["29 bộ đề", "190 project - 959 tác vụ", "21 slide tài liệu"],
        en: ["29 Exam Sets", "190 Projects - 959 Tasks", "21 PDF Slides"],
      },
      problem: {
        vi: "Người ôn thi chứng chỉ MOS (Word, Excel, PowerPoint) thường bỡ ngỡ với giao diện thanh tác vụ chia đôi của phòng thi IIG nếu chỉ đọc tài liệu PDF rời rạc.",
        en: "MOS candidates practicing from static PDFs often struggle to adapt to the real split-pane IIG exam interface.",
      },
      solution: {
        vi: "Xây dựng ứng dụng desktop Windows đóng gói file cài đặt (.exe), tổ chức hệ thống dữ liệu gồm 29 bộ đề, 190 project, 959 tác vụ và 21 slide tài liệu theo đúng luồng làm bài thực tế của IIG.",
        en: "Built a standalone Windows desktop app (.exe installer) organizing 29 exam sets, 190 projects, 959 tasks, and 21 slides to mirror the live IIG workflow.",
      },
      impact: {
        vi: "Phát hành bộ cài trực tiếp qua GitHub Releases giúp sinh viên cài đặt và tự luyện thi offline ngay trên Windows.",
        en: "Distributed directly via GitHub Releases so learners can install and practice offline on Windows.",
      },
      stack: ["Windows App", "TypeScript", "MOS Suite", "GitHub Releases"],
      logoImage: "/images/mos-desk-logo.png",
      coverImage: "",
      liveUrl: "",
      downloadUrl:
        "https://github.com/trevorthanhtung/MOS-Desk-Releases/releases/latest/download/MOS-Desk-Setup-x64.exe",
      repoUrl: "https://github.com/trevorthanhtung/MOS-Desk",
    },
  ],

  toolkit: ["Applied Math", "Next.js", "TypeScript", "Storytelling", "AI Workflow"],
};
