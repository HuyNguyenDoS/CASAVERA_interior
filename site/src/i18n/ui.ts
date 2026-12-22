import type { Lang, L } from '~/lib/types';

export const languages: Lang[] = ['en', 'vi'];
export const defaultLang: Lang = 'vi';

/** Localise a CMS field; falls back to the other language if empty. */
export function loc(field: L | string | undefined, lang: Lang): string {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || (lang === 'vi' ? field.en : field.vi) || '';
}

export const ui = {
  en: {
    nav: { home: 'Home', projects: 'Projects', services: 'Services', contact: 'Contact' },
    exploreProjects: 'Explore Our Projects',
    selectedWork: 'Selected Work',
    viewAll: 'All projects',
    servicesLabel: 'What We Do',
    closingTitle: "Let's Create Something Meaningful.",
    startProject: 'Start Your Project',
    haveProject: 'Have a project in mind?',
    letsTalk: "Let's talk.",
    all: 'All Projects',
    filters: { all: 'All Projects', residential: 'Residential', commercial: 'Commercial', apartment: 'Apartment', townhouse: 'Townhouse', villa: 'Villa' },
    categories: { apartment: 'Apartment', townhouse: 'Townhouse', villa: 'Villa', commercial: 'Commercial', other: 'Other' },
    projectsTitle: 'Projects',
    projectsLead: 'A selection of spaces designed and built around the people who live in them.',
    location: 'Location', type: 'Type', area: 'Area', year: 'Completed',
    concept: 'Design concept',
    details: 'Details',
    style: 'Design style', materials: 'Materials', palette: 'Palette', challenges: 'Design challenges', features: 'Special features',
    prev: 'Previous project', next: 'Next project',
    gallery: 'Gallery',
    close: 'Close', previous: 'Previous', nextImg: 'Next',
    contactTitle: "Let's talk about your space.",
    contactLead: 'Tell us about your project. We reply within one working days.',
    form: { name: 'Full name', email: 'Email', phone: 'Phone', type: 'Project type', budget: 'Estimated budget (optional)', message: 'Tell us about your project', send: 'Send enquiry', sending: 'Sending…', ok: 'Thank you — your message has been sent. We will be in touch shortly.', err: 'Something went wrong. Please try again or email us directly.', choose: 'Select…', optional: 'Optional' },
    projectTypes: { apartment: 'Apartment', townhouse: 'Townhouse', villa: 'Villa', commercial: 'Commercial', other: 'Other' },
    budgets: ['Under 500 million VND', '500 million – 1 billion VND', '1 – 2 billion VND', '2 – 5 billion VND', 'Above 5 billion VND', 'Not sure yet'],
    footerTag: 'Interior Design & Build',
    rights: 'All rights reserved.',
    followUs: 'Follow', language: 'Language', menu: 'Menu', skip: 'Skip to content',
    demoNotice: 'Demo content & placeholder photography — connect Sanity to publish real projects.',
    mapPlaceholder: 'Map location placeholder',
    notFound: 'This page could not be found.', backHome: 'Back to home',
    servicesTitle: 'Services', servicesLead: 'From the first sketch to the final handover — one accountable studio.'
  },
  vi: {
    nav: { home: 'Trang chủ', projects: 'Dự án', services: 'Dịch vụ', contact: 'Liên hệ' },
    exploreProjects: 'Khám phá dự án',
    selectedWork: 'Dự án tiêu biểu',
    viewAll: 'Tất cả dự án',
    servicesLabel: 'Chúng tôi làm gì',
    closingTitle: 'Cùng kiến tạo điều ý nghĩa.',
    startProject: 'Bắt đầu dự án',
    haveProject: 'Bạn đang ấp ủ một dự án?',
    letsTalk: 'Hãy trò chuyện cùng chúng tôi.',
    all: 'Tất cả dự án',
    filters: { all: 'Tất cả', residential: 'Nhà ở', commercial: 'Thương mại', apartment: 'Căn hộ', townhouse: 'Nhà phố', villa: 'Biệt thự' },
    categories: { apartment: 'Căn hộ', townhouse: 'Nhà phố', villa: 'Biệt thự', commercial: 'Thương mại', other: 'Khác' },
    projectsTitle: 'Dự án',
    projectsLead: 'Những không gian được thiết kế và thi công xoay quanh con người sống trong đó.',
    location: 'Địa điểm', type: 'Loại hình', area: 'Diện tích', year: 'Hoàn thành',
    concept: 'Ý tưởng thiết kế',
    details: 'Chi tiết',
    style: 'Phong cách', materials: 'Vật liệu', palette: 'Bảng màu', challenges: 'Thách thức thiết kế', features: 'Điểm đặc biệt',
    prev: 'Dự án trước', next: 'Dự án tiếp theo',
    gallery: 'Hình ảnh',
    close: 'Đóng', previous: 'Trước', nextImg: 'Sau',
    contactTitle: 'Hãy nói về không gian của bạn.',
    contactLead: 'Chia sẻ với chúng tôi về dự án. Chúng tôi phản hồi trong chỉ một ngày làm việc.',
    form: { name: 'Họ và tên', email: 'Email', phone: 'Số điện thoại', type: 'Loại dự án', budget: 'Ngân sách dự kiến (không bắt buộc)', message: 'Mô tả dự án của bạn', send: 'Gửi yêu cầu', sending: 'Đang gửi…', ok: 'Cảm ơn bạn — tin nhắn đã được gửi. Chúng tôi sẽ liên hệ sớm.', err: 'Đã có lỗi xảy ra. Vui lòng thử lại hoặc gửi email trực tiếp cho chúng tôi.', choose: 'Chọn…', optional: 'Không bắt buộc' },
    projectTypes: { apartment: 'Căn hộ', townhouse: 'Nhà phố', villa: 'Biệt thự', commercial: 'Thương mại', other: 'Khác' },
    budgets: ['Dưới 500 triệu VND', '500 triệu – 1 tỷ VND', '1 – 2 tỷ VND', '2 – 5 tỷ VND', 'Trên 5 tỷ VND', 'Chưa xác định'],
    footerTag: 'Thiết kế & Thi công Nội thất',
    rights: 'Bảo lưu mọi quyền.',
    followUs: 'Theo dõi', language: 'Ngôn ngữ', menu: 'Menu', skip: 'Chuyển đến nội dung',
    demoNotice: 'Nội dung demo & ảnh minh hoạ — kết nối Sanity để đăng dự án thật.',
    mapPlaceholder: 'Vị trí bản đồ (chưa cấu hình)',
    notFound: 'Không tìm thấy trang.', backHome: 'Về trang chủ',
    servicesTitle: 'Dịch vụ', servicesLead: 'Từ bản phác thảo đầu tiên đến ngày bàn giao — một studio chịu trách nhiệm trọn vẹn.'
  },
} as const;

export type UI = (typeof ui)['en'];
export const useUI = (lang: Lang): UI => ui[lang] as unknown as UI;

export const isLang = (v: string | undefined): v is Lang => v === 'en' || v === 'vi';

/** Build a localised path. */
export const path = (lang: Lang, p = '') => `/${lang}/${p.replace(/^\/+/, '')}`.replace(/\/+$/, '') + '/';
