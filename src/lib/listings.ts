export type Listing = {
  id: string;
  name: string;
  address: string;
  district: string;
  type: "아파트" | "오피스텔" | "빌라";
  deal: "매매" | "전세" | "월세";
  price: string;
  deposit?: string;
  area: number;
  rooms: number;
  floor: string;
  built: number;
  tags: string[];
  image: string;
  featured?: boolean;
  description: string;
};

export const listings: Listing[] = [
  { id: "seongsu-river", name: "서울숲 리버뷰 아파트", address: "서울 성동구 성수동1가", district: "성동구", type: "아파트", deal: "매매", price: "12억 8,000", area: 84, rooms: 3, floor: "12/20층", built: 2019, tags: ["서울숲 인근", "한강 조망"], image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85", featured: true, description: "서울숲의 여유와 도심의 편리함을 함께 누릴 수 있는 밝고 넓은 공간입니다." },
  { id: "gangnam-studio", name: "역삼 센트럴 오피스텔", address: "서울 강남구 역삼동", district: "강남구", type: "오피스텔", deal: "월세", price: "120", deposit: "2,000", area: 29, rooms: 1, floor: "8/15층", built: 2022, tags: ["역세권", "풀옵션"], image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85", description: "출퇴근이 편리한 입지에 필요한 가구와 가전이 갖춰진 공간입니다." },
  { id: "mapo-house", name: "연남 모던 빌라", address: "서울 마포구 연남동", district: "마포구", type: "빌라", deal: "전세", price: "4억 5,000", area: 59, rooms: 2, floor: "3/5층", built: 2020, tags: ["채광 좋음", "홍대입구 인근"], image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85", description: "연남동의 조용한 골목에 자리한 채광 좋은 주거 공간입니다." },
  { id: "jamsil-view", name: "잠실 레이크 아파트", address: "서울 송파구 잠실동", district: "송파구", type: "아파트", deal: "매매", price: "18억 2,000", area: 99, rooms: 4, floor: "19/27층", built: 2017, tags: ["고층", "공원 인근"], image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85", description: "가족 모두가 편안하게 지낼 수 있는 넉넉한 구조와 탁 트인 전망이 특징입니다." },
  { id: "yongsan-loft", name: "용산 어반 로프트", address: "서울 용산구 한강로2가", district: "용산구", type: "오피스텔", deal: "전세", price: "3억 8,000", area: 42, rooms: 1, floor: "10/18층", built: 2021, tags: ["교통 편리", "신축급"], image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=85", description: "용산 생활권을 가깝게 누릴 수 있는 세련된 로프트형 공간입니다." },
  { id: "seocho-garden", name: "서초 가든 아파트", address: "서울 서초구 서초동", district: "서초구", type: "아파트", deal: "월세", price: "280", deposit: "1억", area: 74, rooms: 3, floor: "6/12층", built: 2018, tags: ["조용한 단지", "남향"], image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85", description: "차분한 주거 환경과 실용적인 평면을 갖춘 남향 아파트입니다." }
];
