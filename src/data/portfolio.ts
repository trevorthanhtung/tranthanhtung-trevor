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

export type InstallPlatformId =
  | "windows"
  | "android"
  | "pwa"
  | "ios"
  | "android-pc"
  | "chrome";

export interface InstallGuidePlatform {
  id: InstallPlatformId;
  label: LocalizedText;
  shortLabel?: LocalizedText;
  steps: LocalizedArray;
  note?: LocalizedText;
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
  androidDownloadUrl?: string;
  repoUrl?: string;
  installGuide?: InstallGuidePlatform[];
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
  url?: string;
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
        id: "gemini-faculty",
        name: "Gemini Certified Faculty",
        detail: {
          vi: "Google for Education",
          en: "Google for Education",
        },
        url: "https://edu.google.accredible.com/522afb2a-0210-4d94-bf0f-06c9f4090fb3",
      },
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
      vi: "Mình là Trần Thanh Tùng (2005), sinh viên Toán Ứng Dụng tại TDTU. Ngoài giờ học, mình viết kịch bản cho kênh kể chuyện tiệm đêm. và phát triển tiện ích FormSync cùng ba ứng dụng tự học OnTapGPLX, MOS Desk và TOEIC Desk.",
      en: "I'm Tran Thanh Tung (2005), an Applied Mathematics student at TDTU. Outside classes, I write stories for the tiệm đêm. channel and build the FormSync extension alongside three study apps: OnTapGPLX, MOS Desk, and TOEIC Desk.",
    },
    aboutStory: {
      vi: "Trang web này là nơi mình lưu lại những dự án cá nhân đang làm trong thời gian học tại TDTU - từ kênh kể chuyện tiệm đêm., tiện ích FormSync đến ba ứng dụng ôn thi OnTapGPLX, MOS Desk và TOEIC Desk. Mình vẫn đang học hỏi thêm mỗi ngày; nếu có cơ hội thực tập hay công việc phù hợp, mình rất mong được kết nối và trao đổi thêm.",
      en: "This site gathers the personal projects I'm working on while studying at TDTU - from the tiệm đêm. storytelling channel and the FormSync extension to three study apps: OnTapGPLX, MOS Desk, and TOEIC Desk. I'm still learning every day and open to internship or work opportunities where I can contribute and grow.",
    },
    socials: [
      {
        id: "linkedin",
        name: { vi: "LinkedIn", en: "LinkedIn" },
        handle: "Thanh Tùng Trần",
        url: "https://www.linkedin.com/in/thanh-t%C3%B9ng-tr%E1%BA%A7n-9b35983a9/",
        primary: true,
      },
      {
        id: "github",
        name: { vi: "GitHub", en: "GitHub" },
        handle: "@trevorthanhtung",
        url: "https://github.com/trevorthanhtung",
        primary: true,
      },
      {
        id: "youtube",
        name: { vi: "YouTube", en: "YouTube" },
        handle: "@kat.thanhtungg",
        url: "https://www.youtube.com/@kat.thanhtungg",
      },
      {
        id: "tiktok",
        name: { vi: "TikTok", en: "TikTok" },
        handle: "@kat.thanhtungg",
        url: "https://www.tiktok.com/@kat.thanhtungg",
      },
      {
        id: "instagram",
        name: { vi: "Instagram", en: "Instagram" },
        handle: "@_.thanhtungg._",
        url: "https://www.instagram.com/_.thanhtungg._/",
      },
      {
        id: "facebook",
        name: { vi: "Facebook", en: "Facebook" },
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
      coverImage: "/images/tiem-dem-showcase.webp",
      liveUrl: "https://www.youtube.com/@tiemdem",
      repoUrl: "",
    },
    {
      id: "formsync",
      slug: "formsync",
      featured: false,
      year: "2026",
      category: "Chrome Extension",
      title: {
        vi: "FormSync",
        en: "FormSync",
      },
      tagline: {
        vi: "Tiện ích Chrome (Manifest V3) tự động điền hồ sơ cá nhân, trích xuất đáp án và so khớp Google Form bất kể thứ tự câu hỏi hay lựa chọn bị xáo trộn.",
        en: "Chrome extension (Manifest V3) that autofills personal profile fields, extracts answers, and matches Google Forms even when questions or options are shuffled.",
      },
      highlights: {
        vi: ["So khớp chống xáo trộn", "Tự điền hồ sơ cá nhân", "Loại trừ sai & Thủ công", "100% xử lý cục bộ"],
        en: ["Shuffle-Proof Matching", "Profile Autofill", "Elimination & Manual Mode", "100% Local Processing"],
      },
      overview: {
        vi: "Mình viết FormSync để giảm thao tác lặp lại khi điền khảo sát và bài trắc nghiệm trên Google Form. Tiện ích chạy hoàn toàn cục bộ theo chuẩn Manifest V3 (chỉ xin quyền storage, không gửi dữ liệu ra máy chủ ngoài). Nó tự điền hồ sơ cá nhân (Họ tên, MSSV, Lớp, Email sinh viên/cá nhân, Khoa, SĐT - hỗ trợ thêm dấu nháy đơn giữ số 0 đầu), trích xuất đáp án từ /viewscore, so khớp kể cả khi câu hỏi hoặc phương án bị đảo thứ tự, ghi nhớ đáp án sai để loại trừ và hỗ trợ nạp đáp án thủ công dạng JSON hoặc Q:/A:.",
        en: "Built to cut repetitive typing on Google Forms surveys and quizzes. FormSync runs entirely locally on Manifest V3 (requesting only storage permission, with zero external data transfer). It autofills personal profile fields (name, student ID, class, student/personal email, faculty, phone - including an optional leading apostrophe to preserve leading zeros), extracts answers from /viewscore pages, matches shuffled questions and options, tracks wrong answers for elimination, and supports manual JSON or Q:/A: import.",
      },
      stack: ["JavaScript", "Manifest V3", "Chrome Extension", "Shadow DOM"],
      logoImage: "/images/formsync-logo.png",
      coverImage: "",
      liveUrl: "",
      downloadUrl: "/downloads/FormSync.zip",
      repoUrl: "",
      installGuide: [
        {
          id: "chrome",
          label: {
            vi: "Chrome / Edge / Brave / Cốc Cốc",
            en: "Chrome / Edge / Brave / Coc Coc",
          },
          shortLabel: { vi: "Chromium", en: "Chromium" },
          steps: {
            vi: [
              "Nhấn nút Tải Extension (.zip) bên dưới để tải file FormSync.zip về máy tính rồi giải nén vào một thư mục cố định.",
              "Mở trình duyệt Chrome, Edge, Brave hoặc Cốc Cốc và truy cập chrome://extensions/.",
              "Bật công tắc Developer mode (Chế độ dành cho nhà phát triển) ở góc trên bên phải.",
              "Chọn Load unpacked (Tải tiện ích đã giải nén) và chọn thư mục vừa giải nén có chứa file manifest.json.",
              "Ghim FormSync lên thanh công cụ để lưu hồ sơ cá nhân trong Popup; bảng nổi tự hiển thị khi mở Google Form.",
            ],
            en: [
              "Click Download (.zip) below to save FormSync.zip and extract it into a permanent folder on your computer.",
              "Open Chrome, Edge, Brave, or Coc Coc and navigate to chrome://extensions/.",
              "Enable Developer mode in the top-right corner.",
              "Click Load unpacked and select the extracted folder containing manifest.json.",
              "Pin FormSync to the toolbar to save your autofill profile; the floating widget appears automatically on Google Forms.",
            ],
          },
          note: {
            vi: "Giữ nguyên thư mục sau khi giải nén vì trình duyệt đọc trực tiếp từ đó. Toàn bộ dữ liệu chỉ lưu cục bộ trong chrome.storage.local.",
            en: "Keep the extracted folder intact since the browser loads the extension from it. All data stays strictly local in chrome.storage.local.",
          },
        },
      ],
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
      installGuide: [
        {
          id: "ios",
          label: { vi: "iPhone / iPad", en: "iPhone / iPad" },
          steps: {
            vi: [
              "Nhấn Mở trang bên dưới để truy cập on-tap-gplx.vercel.app bằng trình duyệt Safari.",
              "Nhấn nút Chia sẻ (ô vuông có mũi tên hướng lên) ở thanh công cụ bên dưới.",
              "Cuộn xuống chọn Thêm vào Màn hình chính rồi nhấn Thêm để mở toàn màn hình và ôn tập offline.",
            ],
            en: [
              "Tap Visit site below to open on-tap-gplx.vercel.app in Safari.",
              "Tap the Share button on the bottom toolbar.",
              "Scroll down, select Add to Home Screen, and tap Add for full-screen offline access.",
            ],
          },
        },
        {
          id: "android-pc",
          label: { vi: "Android & PC", en: "Android & PC" },
          steps: {
            vi: [
              "Nhấn Mở trang bên dưới để truy cập on-tap-gplx.vercel.app trên Chrome hoặc Edge.",
              "Trên Android: mở menu trình duyệt (3 chấm góc phải) -> chọn Cài đặt ứng dụng hoặc Thêm vào màn hình chính.",
              "Trên Windows/macOS: nhấn biểu tượng Cài đặt trên thanh địa chỉ để ghim app học offline như ứng dụng độc lập.",
            ],
            en: [
              "Click Visit site below to open on-tap-gplx.vercel.app in Chrome or Edge.",
              "On Android: open the browser menu (three dots) -> tap Install app or Add to Home screen.",
              "On Windows/macOS: click the Install icon in the address bar to pin it as a standalone offline app.",
            ],
          },
        },
      ],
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
        vi: "v1.0.0 - App Windows ôn MOS offline (2016/2019/365) - mở thao tác trực tiếp trên Office, chia màn hình sát phòng thi IIG và tự chấm điểm.",
        en: "v1.0.0 - Offline Windows MOS trainer (2016/2019/365) launching live Word, Excel, and PowerPoint in an IIG-style split screen with auto-grading.",
      },
      highlights: {
        vi: ["24 bộ đề & 165 project", "Office thật", "Tự chấm điểm", "21 slide PDF"],
        en: ["24 Packs & 165 Projects", "Live Office", "Auto-Grading", "21 PDF Slides"],
      },
      overview: {
        vi: "Khi ôn thi chứng chỉ MOS, các phần mềm luyện thi như GMetrix thường cần key bản quyền hoặc khó tự ôn tại nhà. Mình làm MOS Desk để bản thân và bạn bè có thể tự luyện Word, Excel, PowerPoint ngay trên Windows hoàn toàn offline. Ứng dụng gom sẵn 24 bộ đề (165 project, 827 tác vụ) cùng 21 slide lý thuyết, chia đôi màn hình thao tác trực tiếp trên Office thật (2016/2019/365) sát bố cục phòng thi IIG và tự động chấm điểm sau khi nộp bài.",
        en: "Standard MOS practice tools like GMetrix often require paid keys or online access, making solo practice inconvenient. I built MOS Desk so friends and I can practice Word, Excel, and PowerPoint completely offline on Windows. It bundles 24 exam packs (165 projects, 827 tasks) and 21 theory PDFs, docking alongside live Microsoft Office (2016/2019/365) in an IIG-style split screen with local auto-grading.",
      },
      stack: ["Tauri", "Rust", "React", "TypeScript"],
      logoImage: "/images/mos-desk-logo.png",
      coverImage: "",
      liveUrl: "",
      downloadUrl:
        "https://github.com/trevorthanhtung/MOS-Desk-Releases/releases/latest/download/MOS-Desk-Setup-x64.exe",
      repoUrl: "https://github.com/trevorthanhtung/MOS-Desk",
      installGuide: [
        {
          id: "windows",
          label: { vi: "Windows (.exe)", en: "Windows (.exe)" },
          shortLabel: { vi: "Windows", en: "Windows" },
          steps: {
            vi: [
              "Đảm bảo máy tính chạy Windows 10/11 (64-bit) và đã cài sẵn Microsoft Office 2016, 2019, 2021, 2024 hoặc Microsoft 365 (Word, Excel, PowerPoint).",
              "Nhấn nút Tải Windows (.exe) bên dưới để tải bộ cài MOS-Desk-Setup-x64.exe.",
              "Mở file vừa tải. Nếu hiện Windows SmartScreen, chọn More info (Thông tin thêm) rồi bấm Run anyway (Vẫn chạy).",
              "Hoàn tất cài đặt và mở MOS Desk để luyện trực tiếp song song với Office thật, tự chấm điểm offline.",
            ],
            en: [
              "Make sure your PC runs Windows 10/11 (64-bit) with Microsoft Office 2016, 2019, 2021, 2024, or Microsoft 365 (Word, Excel, PowerPoint) installed.",
              "Click Download (.exe) below to download MOS-Desk-Setup-x64.exe.",
              "Run the installer. If Windows SmartScreen prompts, click More info and then Run anyway.",
              "Finish setup and launch MOS Desk to practice offline alongside live Office with local auto-grading.",
            ],
          },
          note: {
            vi: "Cảnh báo SmartScreen chỉ xuất hiện do bộ cài cá nhân chưa mua chữ ký số trả phí; mã nguồn mở công khai trên GitHub.",
            en: "SmartScreen appears only because this personal release is unsigned; full source code is public on GitHub.",
          },
        },
      ],
    },
    {
      id: "toeic-desk",
      slug: "toeic-desk",
      featured: false,
      year: "2026",
      category: "Web & Native",
      title: {
        vi: "TOEIC Desk",
        en: "TOEIC Desk",
      },
      tagline: {
        vi: "App ôn TOEIC Listening & Reading (10 - 990) không quảng cáo - phòng thi máy CBT 7 Part, audio 4 giọng, từ vựng FSRS và học offline trên Web, Windows & Android.",
        en: "Ad-free TOEIC Listening & Reading (10 - 990) trainer with 7-part CBT simulation, 4-accent audio, FSRS vocab review, and offline support across Web, Windows & Android.",
      },
      highlights: {
        vi: ["1,938 câu & 6 đề Full", "1,745 từ FSRS", "417 file audio", "PWA - Windows - Android"],
        en: ["1,938 Items & 6 Full Tests", "1,745 FSRS Words", "417 Audio Tracks", "PWA - Windows - Android"],
      },
      overview: {
        vi: "Mình xây dựng TOEIC Desk để tự luyện thi TOEIC 2 kỹ năng trên máy sát trải nghiệm phòng thi IIG CBT mà không bị quảng cáo làm xao nhãng. Ứng dụng gom 1,938 câu hỏi phủ đủ 7 Part (gồm 6 đề Full 200 câu không trùng lặp, 2 Mini Test 100 câu và bài test đầu vào 30 câu), 417 file audio MP3 4 giọng, 1,745 từ vựng nhắc lịch bằng FSRS cùng cẩm nang lộ trình 0 - 990 (60 cặp paraphrase, 45 họ từ Part 5, 12 công thức ngữ pháp). Chạy đa nền tảng từ một codebase duy nhất: Web/PWA cho iPhone & trình duyệt (đồng bộ đám mây Firebase), bộ cài Windows (.exe) hỗ trợ tự cập nhật 1 chạm và ứng dụng Android (.apk) học offline hoàn toàn.",
        en: "Built for focused, ad-free TOEIC Listening & Reading practice modeled after the IIG computer-based test. It bundles 1,938 questions across all 7 parts (including 6 non-overlapping 200-question full tests, 2 mini tests, and a 30-question diagnostic), 417 multi-accent MP3 audio tracks, 1,745 FSRS spaced-repetition vocabulary items, and a 0 - 990 study guide (60 paraphrase pairs, 45 Part 5 word families, and 12 grammar rules). Ships from a single codebase across Web/PWA (iOS & browsers with Firebase cloud sync), Windows (.exe with 1-click auto-updates), and offline Android (.apk) via Tauri.",
      },
      stack: ["React", "TypeScript", "Vite", "Firebase", "PWA", "Tauri"],
      logoImage: "/images/toeic-desk-logo.png",
      coverImage: "",
      liveUrl: "https://toeic-desk.web.app",
      downloadUrl:
        "https://github.com/trevorthanhtung/toeic-desk-releases/releases/latest/download/TOEIC-Desk-Setup-x64.exe",
      androidDownloadUrl:
        "https://github.com/trevorthanhtung/toeic-desk-releases/releases/latest/download/TOEIC-Desk-Android-arm64.apk",
      repoUrl: "",
      installGuide: [
        {
          id: "windows",
          label: { vi: "Windows (.exe)", en: "Windows (.exe)" },
          shortLabel: { vi: "Windows", en: "Windows" },
          steps: {
            vi: [
              "Nhấn nút Tải Windows (.exe) bên dưới để tải bộ cài TOEIC-Desk-Setup-x64.exe (Windows 10/11 64-bit).",
              "Mở file vừa tải. Nếu hiện hộp thoại Windows SmartScreen, chọn More info (Thông tin thêm) rồi bấm Run anyway (Vẫn chạy).",
              "Hoàn tất cài đặt và mở TOEIC Desk; các bản cập nhật sau có thể cài trực tiếp 1 chạm ngay trong ứng dụng.",
            ],
            en: [
              "Click Download (.exe) below to get TOEIC-Desk-Setup-x64.exe (Windows 10/11 64-bit).",
              "Run the installer. If Windows SmartScreen appears, click More info and then Run anyway.",
              "Finish setup and open TOEIC Desk; future updates can be installed in one click inside the app.",
            ],
          },
          note: {
            vi: "Cảnh báo SmartScreen chỉ xuất hiện do bộ cài cá nhân chưa đăng ký chữ ký số thương mại trả phí.",
            en: "SmartScreen appears only because this personal installer is not signed with a paid commercial certificate.",
          },
        },
        {
          id: "android",
          label: { vi: "Android (.apk)", en: "Android (.apk)" },
          shortLabel: { vi: "Android", en: "Android" },
          steps: {
            vi: [
              "Nhấn nút Tải Android (.apk) bên dưới để tải file TOEIC-Desk-Android-arm64.apk về máy.",
              "Mở file .apk vừa tải. Nếu máy hỏi quyền, bật cho phép Cài đặt ứng dụng không rõ nguồn gốc cho trình duyệt hoặc ứng dụng Tệp.",
              "Xác nhận cài đặt (nếu Play Protect hỏi, chọn Vẫn cài đặt) rồi mở TOEIC Desk để luyện thi offline hoàn toàn.",
            ],
            en: [
              "Tap Android (.apk) below to download TOEIC-Desk-Android-arm64.apk onto your device.",
              "Open the downloaded .apk file. If prompted, allow Install unknown apps for your browser or Files app.",
              "Confirm installation (tap Install anyway if Play Protect asks) and launch TOEIC Desk fully offline.",
            ],
          },
          note: {
            vi: "Dành cho máy Android 64-bit; nếu không muốn cài file .apk, bạn có thể dùng trực tiếp bản Web/PWA.",
            en: "Built for 64-bit Android devices; if you prefer not to sideload an APK, use the Web/PWA version instead.",
          },
        },
        {
          id: "pwa",
          label: { vi: "iOS & Web", en: "iOS & Web" },
          shortLabel: { vi: "iOS", en: "iOS" },
          steps: {
            vi: [
              "Nhấn Mở trang bên dưới để truy cập toeic-desk.web.app bằng Safari (iPhone/iPad) hoặc Chrome/Edge.",
              "Trên iPhone/iPad (Safari): làm theo minh họa bên trên cho phiên bản iOS của bạn.",
              "Trên máy tính (Chrome/Edge): nhấn biểu tượng Cài đặt trên thanh địa chỉ để ghim app học offline và đồng bộ Firebase.",
            ],
            en: [
              "Click Visit site below to open toeic-desk.web.app in Safari (iPhone/iPad) or Chrome/Edge.",
              "On iPhone/iPad (Safari): follow the visual steps above for your iOS version.",
              "On desktop (Chrome/Edge): click Install app in the address bar to pin it with offline cache and Firebase sync.",
            ],
          },
        },
      ],
    },
  ],

  toolkit: ["Storytelling", "React", "TypeScript", "Tauri", "Vercel"],
};
