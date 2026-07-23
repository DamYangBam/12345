import { CustomerReview } from '../types';
import productIndoorBamboo from '../assets/images/product_indoor_bamboo_1784769942698.jpg';
import productDiyKit from '../assets/images/product_diy_kit_1784769953933.jpg';
import productEcoPot from '../assets/images/product_eco_pot_1784769966235.jpg';

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-01',
    author: '김소현 님',
    location: '서울 성수동',
    productName: '실내용 담양 미니 대나무 화분',
    rating: 5,
    date: '2026.06.18',
    comment: '사무실 내 책상 위에 두었는데, 하얀 도자기와 푸른 대나무의 조화가 너무 고즈넉하고 아름답습니다. 일하다 지칠 때마다 멍하니 바라보면 마음에 깊은 쉼이 찾아옵니다.',
    image: productIndoorBamboo,
    tag: '내돈내산 · 감성 플랜테리어',
    likes: 24
  },
  {
    id: 'rev-02',
    author: '박준서 님',
    location: '경기 분당',
    productName: '나만의 대나무숲 DIY 심기 키트',
    rating: 5,
    date: '2026.06.22',
    comment: '주말에 아이와 함께 흙을 만지며 대나무를 심었습니다. 나무 태그에 아이 이름을 직접 적어주니 너무 좋아하네요. 설명서도 잘 되어 있어서 초보자도 쉽게 성공했어요!',
    image: productDiyKit,
    tag: '아이와 함께 · 자녀 자연교육',
    likes: 31
  },
  {
    id: 'rev-03',
    author: '이유진 님 (스튜디오 디자인 오아시스)',
    location: '서울 용산',
    productName: 'ESG 실현을 위한 생분해성 대나무 화분',
    rating: 5,
    date: '2026.07.05',
    comment: '스튜디오 개원 선물용으로 10개를 주문했습니다. 친환경 생분해 소재라는 스토리가 너무 가치있고, 패키징도 프로방스 카페처럼 고급스러워서 받는 분들이 모두 감탄하셨습니다.',
    image: productEcoPot,
    tag: '기업 선물 · 친환경 ESG',
    likes: 19
  }
];
