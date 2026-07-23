import { InstagramPost } from '../types';
import heroImg from '../assets/images/damyang_hero_window_1784769920763.jpg';
import forestImg from '../assets/images/damyang_forest_sunlight_1784769931732.jpg';
import indoorImg from '../assets/images/product_indoor_bamboo_1784769942698.jpg';
import diyImg from '../assets/images/product_diy_kit_1784769953933.jpg';
import ecoImg from '../assets/images/product_eco_pot_1784769966235.jpg';
import filamentImg from '../assets/images/product_3d_filament_1784769979916.jpg';

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'insta-1',
    imageUrl: heroImg,
    likes: 412,
    comments: 28,
    caption: '따스한 햇살이 내려앉는 담양밤부 플래그십 스토어. 오늘 하루도 차분한 쉼과 함께 시작하세요. #담양밤부 #나만의대나무숲 #플랜테리어',
    date: '2026.07.20'
  },
  {
    id: 'insta-2',
    imageUrl: forestImg,
    likes: 589,
    comments: 42,
    caption: '담양의 대나무는 바람 소리마저 특별합니다. 맑은 공기와 수질에서 단단하게 자라난 묘목만을 채취합니다. #담양대나무 #자연의쉼',
    date: '2026.07.18'
  },
  {
    id: 'insta-3',
    imageUrl: indoorImg,
    likes: 320,
    comments: 19,
    caption: '크림 화이트 도자기와 싱그러운 대나무 잎. 창가 옆 작은 오아시스가 완성되었습니다. #실내식물 #홈카페인테리어',
    date: '2026.07.15'
  },
  {
    id: 'insta-4',
    imageUrl: diyImg,
    likes: 476,
    comments: 31,
    caption: '손 끝으로 전해지는 흙의 온기. 나만의 대나무를 직접 심는 특별한 시간, DIY 식재 키트. #DIY플랜트 #식집사일상',
    date: '2026.07.12'
  },
  {
    id: 'insta-5',
    imageUrl: ecoImg,
    likes: 295,
    comments: 14,
    caption: '대나무 부산물로 다시 만든 생분해성 친환경 화분. 지구에 상처를 남기지 않는 고요한 선택. #ESG식물화분 #제로웨이스트',
    date: '2026.07.09'
  },
  {
    id: 'insta-6',
    imageUrl: filamentImg,
    likes: 388,
    comments: 23,
    caption: '대나무 파우더가 함유된 3D 필라멘트. 출력 순간 은은한 대나무 향이 스튜디오를 채웁니다. #친환경3D프린팅 #바이오소재',
    date: '2026.07.05'
  }
];
