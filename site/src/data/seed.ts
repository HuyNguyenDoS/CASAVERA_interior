/**
 * DEMO CONTENT — used only when SANITY_PROJECT_ID is not configured.
 * These are NOT real CASA VERA projects. Photography is placeholder stock.
 * Once Sanity is connected, none of this is shown.
 */
import type { Home, Img, L, Project, Service, Settings } from '~/lib/types';

const U = (id: string, w = 2400, h = 1600): Img => ({ src: `https://images.unsplash.com/${id}`, w, h });
const withAlt = (i: Img, en: string, vi: string): Img => ({ ...i, alt: { en, vi } });

const P = {
  livingWarm: U('photo-1600210492486-724fe5c67fb0', 2400, 1600),
  lounge: U('photo-1618221195710-dd6b41faaea6', 2400, 1600),
  bedroom: U('photo-1616486338812-3dadae4b4ace', 1600, 2400),
  kitchen: U('photo-1600607687939-ce8a6c25118c', 2400, 1600),
  villa: U('photo-1600585154340-be6161a56a0c', 2400, 1600),
  detail: U('photo-1631679706909-1844bbd07221', 1600, 2400),
  stairs: { src: '/images/tho.jpg', w: 1024, h: 1126 } as Img, // local photo (public/images/tho.jpg)
  sofa: U('photo-1618219908412-a29a1bb7b86e', 2400, 1600),
  dining: U('photo-1600566753190-17f0baa2a6c3', 2400, 1600),
  corner: U('photo-1600607688969-a5bfcd646154', 1600, 2400),
  bath: U('photo-1598928506311-c55ded91a20c', 1600, 2400),
  lobby: U('photo-1540518614846-7eded433c457', 2400, 1600),
  study: U('photo-1600607688969-a5bfcd646154', 2400, 1600),
  terrace: U('photo-1600121848594-d8644e57abab', 2400, 1600),
  bed2: U('photo-1505693416388-ac5ce068fe85', 2400, 1600),
  chair: U('photo-1594026112284-02bb6f3352fe', 1600, 2400),
};

const lorem = (en: string, vi: string): L => ({ en, vi });
const sampleDesc: L = {
  en: 'Placeholder description. Replace this text from the CMS with the real design concept: the brief, the spatial strategy, and the materials chosen.\n\nA second paragraph can describe how the design responds to light, climate and the way the client lives.',
  vi: 'Mô tả minh hoạ. Hãy thay thế bằng ý tưởng thiết kế thực tế từ CMS: yêu cầu của gia chủ, chiến lược không gian và vật liệu được lựa chọn.\n\nĐoạn thứ hai có thể mô tả cách thiết kế phản hồi ánh sáng, khí hậu và lối sống của gia chủ.',
};

const mk = (
  n: number, slug: string, title: L, location: L, category: Project['category'], year: number,
  cover: Img, gallery: Img[], extra: Partial<Project> = {},
): Project => ({
  id: `seed-${n}`, slug, title, location, category, year,
  shortDescription: lorem('Demo project — placeholder photography.', 'Dự án demo — ảnh minh hoạ.'),
  description: sampleDesc,
  cover: withAlt(cover, 'Placeholder interior photograph', 'Ảnh nội thất minh hoạ'),
  gallery: gallery.map((g, i) => ({
    ...withAlt(g, 'Placeholder interior photograph', 'Ảnh nội thất minh hoạ'),
    caption: i % 2 === 0 ? { en: 'Placeholder caption', vi: 'Chú thích minh hoạ' } : undefined,
  })),
  featured: n <= 5, order: n,
  designStyle: { en: 'Warm minimalism', vi: 'Tối giản ấm áp' },
  materials: { en: 'Oak veneer, travertine, linen, brushed brass', vi: 'Ván sồi, travertine, vải lanh, đồng chải xước' },
  ...extra,
});

export const seedProjects: Project[] = [
  mk(1, 'modern-apartment-thao-dien', lorem('Modern Apartment', 'Căn hộ hiện đại'), lorem('Thao Dien, Ho Chi Minh City', 'Thảo Điền, TP. Hồ Chí Minh'), 'apartment', 2024, P.livingWarm, [P.lounge, P.bedroom, P.kitchen, P.detail, P.sofa], { area: 120 }),
  mk(2, 'minimalist-townhouse-district-2', lorem('Minimalist Townhouse', 'Nhà phố tối giản'), lorem('District 2, Ho Chi Minh City', 'Quận 2, TP. Hồ Chí Minh'), 'townhouse', 2023, P.bedroom, [P.stairs, P.dining, P.corner, P.study], { area: 210 }),
  mk(3, 'garden-villa-binh-thanh', lorem('Garden Villa', 'Biệt thự sân vườn'), lorem('Binh Thanh, Ho Chi Minh City', 'Bình Thạnh, TP. Hồ Chí Minh'), 'villa', 2024, P.villa, [P.terrace, P.bath, P.bed2, P.chair, P.lobby], { area: 380 }),
  mk(4, 'boutique-lobby-district-1', lorem('Boutique Lobby', 'Sảnh boutique'), lorem('District 1, Ho Chi Minh City', 'Quận 1, TP. Hồ Chí Minh'), 'commercial', 2022, P.lobby, [P.sofa, P.chair, P.detail], { area: 160 }),
  mk(5, 'quiet-apartment-district-7', lorem('Quiet Apartment', 'Căn hộ yên tĩnh'), lorem('District 7, Ho Chi Minh City', 'Quận 7, TP. Hồ Chí Minh'), 'apartment', 2023, P.dining, [P.kitchen, P.corner, P.bed2, P.study], { area: 95 }),
  mk(6, 'courtyard-townhouse-phu-nhuan', lorem('Courtyard Townhouse', 'Nhà phố giếng trời'), lorem('Phu Nhuan, Ho Chi Minh City', 'Phú Nhuận, TP. Hồ Chí Minh'), 'townhouse', 2021, P.stairs, [P.livingWarm, P.bath, P.detail, P.lounge], { area: 175, featured: false }),
];

export const seedServices: Service[] = [
  { id: 's1', order: 1, title: lorem('Interior Design', 'Thiết kế nội thất'), cover: withAlt(P.sofa, 'Living room', 'Phòng khách'),
    description: lorem('Concept, space planning, materials and detailed drawings — shaped around how you actually live.', 'Ý tưởng, bố trí không gian, vật liệu và bản vẽ chi tiết — xoay quanh cách bạn thực sự sống.') },
  { id: 's2', order: 2, title: lorem('Interior Construction', 'Thi công nội thất'), cover: withAlt(P.stairs, 'Construction detail', 'Chi tiết thi công'),
    description: lorem('Our own site teams build what we design, with on-site supervision and quality control at every stage.', 'Đội thi công của chúng tôi hiện thực hoá bản thiết kế, giám sát tại công trình và kiểm soát chất lượng từng giai đoạn.') },
  { id: 's3', order: 3, title: lorem('Custom Furniture & Fabrication', 'Nội thất đặt riêng & gia công'), cover: withAlt(P.chair, 'Furniture', 'Nội thất'),
    description: lorem('Joinery, cabinetry and bespoke pieces fabricated to the millimetre for your space.', 'Mộc, tủ và đồ nội thất đo ni đóng giày, gia công chính xác đến từng milimet.') },
  { id: 's4', order: 4, title: lorem('Design & Build Solutions', 'Giải pháp thiết kế & thi công trọn gói'), cover: withAlt(P.kitchen, 'Kitchen', 'Bếp'),
    description: lorem('One team, one contract, one timeline — from concept to handover without the gaps between designer and builder.', 'Một đội ngũ, một hợp đồng, một tiến độ — từ ý tưởng đến bàn giao, không còn khoảng cách giữa nhà thiết kế và nhà thầu.') },
];

export const seedSettings: Settings = {
  siteTitle: lorem('CASA VERA | Interior Design & Build', 'CASA VERA | Thiết kế & Thi công Nội thất'),
  siteDescription: lorem('Premium interior design and build studio in Ho Chi Minh City, Vietnam.', 'Studio thiết kế và thi công nội thất cao cấp tại TP. Hồ Chí Minh.'),
  email: 'hello@casavera.example',
  phone: '+84 767 642 448',
  address: lorem('Ho Chi Minh City, Vietnam', 'TP. Hồ Chí Minh, Việt Nam'),
  social: { facebook: 'https://www.facebook.com/people/CASA-VERA-Thi%E1%BA%BFt-k%E1%BA%BF-Thi-c%C3%B4ng-N%E1%BB%99i-th%E1%BA%A5t-theo-y%C3%AAu-c%E1%BA%A7u/61597531633756/', instagram: 'https://instagram.com/', tiktok: 'https://www.tiktok.com/@casavera.interior' },
};

export const seedHome: Home = {
  heroImage: withAlt(U('photo-1600210492486-724fe5c67fb0', 2800, 1800), 'Warm minimalist living room', 'Phòng khách tối giản ấm áp'),
  heroHeadline: lorem('Spaces That Tell Stories.', 'Những không gian kể chuyện.'),
  heroDescription: lorem('Interior Design & Build — Crafted Around the Way You Live.', 'Thiết kế & Thi công Nội thất — Kiến tạo quanh cách bạn sống.'),
  featuredProjectIds: [],
};
