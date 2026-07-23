import { Product } from '../types';
import productIndoorBamboo from '../assets/images/product_indoor_bamboo_1784769942698.jpg';
import productDiyKit from '../assets/images/product_diy_kit_1784769953933.jpg';
import productEcoPot from '../assets/images/product_eco_pot_1784769966235.jpg';
import product3dFilament from '../assets/images/product_3d_filament_1784769979916.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-indoor-01',
    name: '실내용 담양 미니 대나무 화분',
    englishName: 'Damyang Indoor Bamboo Plant',
    category: 'indoor',
    price: 38000,
    originalPrice: 45000,
    summary: '담양의 건강한 조직배양 대나무로 가꾼 우아한 실내 데스크용 미니 대나무 화분입니다.',
    description: '담양의 맑은 공기와 수질에서 무병 조직배양으로 가꾼 수종으로, 실내 음지에서도 강하게 견디며 한겨울에도 청량한 초록 빛을 유지합니다. 프랑스 프로방스 감성의 크림 몰딩 도자기 화분에 담겨 단아한 감성을 전합니다.',
    image: productIndoorBamboo,
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewsCount: 128,
    carbonOffsetKg: 12.4,
    careGuide: {
      sunlight: '반음지 (간접광 3~4시간 권장)',
      watering: '주 1~2회 (겉흙이 마르면 듬뿍)',
      humidity: '50% ~ 70% (잎분무 좋아함)',
      difficulty: '쉬움 (Easy)',
      temperature: '15℃ ~ 28℃ (동해 주의)',
    },
    features: [
      '국내 담양 바이오센터 인증 무병 조직배양 묘목',
      '실내 미세먼지 및 수분 증발을 높이는 천연 공기정화',
      '수제 크림 화이트 도자기 및 백자 흙 받침 포함',
      '선물용 친환경 삼베 리본 및 한지 보자기 패키징'
    ],
    dimensions: '화분 지름 12cm, 식물 포함 총 높이 약 35~45cm',
    material: '수제 도자기, 담양 소형 오죽/신경죽',
    inStock: true
  },
  {
    id: 'prod-diy-02',
    name: '나만의 대나무숲 DIY 심기 키트',
    englishName: 'Craft Your Forest DIY Kit',
    category: 'diy',
    price: 42000,
    originalPrice: 48000,
    summary: '직접 대나무를 고르고 흙을 덮어 나만의 오아시스를 완성하는 식재 경험 키트.',
    description: '흙 냄새를 맡으며 대나무 묘목을 심고, 자갈과 이끼로 표면을 꾸미는 완벽한 힐링 키트입니다. 정갈하게 가공된 각인 목재 라벨에 원하는 메시지를 담아 세상에 단 하나뿐인 대나무숲을 만들 수 있습니다.',
    image: productDiyKit,
    badge: 'MUST HAVE',
    rating: 4.95,
    reviewsCount: 94,
    carbonOffsetKg: 14.2,
    careGuide: {
      sunlight: '반양지 또는 창가 주변',
      watering: '식재 후 첫 분무 듬뿍, 이후 겉흙 마름 확인',
      humidity: '40% ~ 60%',
      difficulty: '쉬움 (Easy)',
      temperature: '12℃ ~ 26℃',
    },
    features: [
      '뿌리가 발달한 건강한 담양 대나무 묘목 1포기',
      '배수성이 뛰어난 마사토 & 프리미엄 영양 분갈이흙',
      '생분해성 대나무 섬유 화분 (크림 베이지)',
      '천연 현무암 자갈, 비단이끼, 레이저 각인 나무 네임택'
    ],
    dimensions: '패키지 크기: 25cm x 20cm x 15cm',
    material: '대나무 섬유, 천연 원목, 자연 자갈',
    inStock: true
  },
  {
    id: 'prod-eco-03',
    name: 'ESG 실현을 위한 생분해성 대나무 화분',
    englishName: 'Biodegradable Bamboo Eco-Pot',
    category: 'eco_pot',
    price: 24000,
    summary: '폐대나무 분말과 천연 바이오 수지로 제작되어 매립 시 자연으로 돌아가는 친환경 화분.',
    description: '플라스틱 화분 대신 대나무 수확 과정에서 발생하는 톱밥과 가지를 재활용하여 만든 생분해성 화분입니다. 3~5년 동안 실내에서 안전하게 사용 가능하며, 사용 후 흙 속에 매립하면 1년 이내에 완벽히 토양으로 분해됩니다.',
    image: productEcoPot,
    badge: 'ECO CHOICE',
    rating: 4.88,
    reviewsCount: 76,
    carbonOffsetKg: 18.5,
    careGuide: {
      sunlight: '모든 환경 가능',
      watering: '일반 화분과 동일 배수 구조 적용',
      humidity: '습도에 잘 견디는 특수 코팅',
      difficulty: '쉬움 (Easy)',
      temperature: '모든 온도대 가능',
    },
    features: [
      '100% 바이오 기반 재료 (담양 대나무 파우더 + PLA)',
      '미세 플라스틱 발생 0% 인증 토양 분해성 소재',
      '크림 화이트 / 서머 세이지 / 샌드 베이지 3가지 컬러',
      '기업 ESG 로고 각인 및 대량 제작 지원'
    ],
    dimensions: '지름 15cm x 높이 14cm (물받침대 세트)',
    material: '담양 대나무 바이오 플라스틱',
    inStock: true
  },
  {
    id: 'prod-filament-04',
    name: '담양 대나무 생분해성 3D 프린터 필라멘트',
    englishName: 'Damyang Bamboo Bio 3D Filament',
    category: 'filament',
    price: 36000,
    originalPrice: 42000,
    summary: '은은한 대나무 향과 자연스러운 무광 목재 질감을 구현하는 친환경 PLA 3D 필라멘트.',
    description: '담양 미세 대나무 파우더가 20% 함유되어 출력 시 따뜻한 나무 냄새와 섬세한 질감을 연출합니다. ESG 경영을 실천하는 디자인 스튜디오, 건축 모형 제작자, 친환경 시제품 개발 기업을 위한 혁신적인 소재입니다.',
    image: product3dFilament,
    badge: 'NEW INNOVATION',
    rating: 4.92,
    reviewsCount: 52,
    carbonOffsetKg: 25.0,
    features: [
      '담양 천연 대나무 파우더 20% 함유 (1.75mm 스풀 1kg)',
      '출력 온도: 190℃ ~ 210℃ (일반 PLA 스펙 완벽 호환)',
      '출력 후 별도 후가공 없이 목재와 유사한 고급 사틴 결 연출',
      '출력 시 유해 가스 무발생 & ISO 14001 친환경 인증'
    ],
    dimensions: '스풀 직경 200mm, 필라멘트 두께 1.75mm (무게 1kg net)',
    material: '담양 Bamboo Fiber + High Grade Bio-PLA',
    inStock: true
  }
];
