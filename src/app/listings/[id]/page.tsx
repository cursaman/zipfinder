import Link from "next/link";
import { ArrowLeft, Building2, CalendarDays, DoorOpen, MapPin, MoveUpRight, Ruler } from "lucide-react";
import { listings } from "@/lib/listings";
import { notFound } from "next/navigation";

export function generateStaticParams() { return listings.map(({ id }) => ({ id })); }

export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = listings.find((listing) => listing.id === id);
  if (!item) notFound();
  return <><header className="site-header"><div className="container nav-inner"><Link className="brand" href="/"><span className="brand-mark"><Building2 size={21}/></span>zipfinder<span className="brand-dot">.</span></Link><Link className="back-link" href="/"><ArrowLeft size={16}/> 목록으로 돌아가기</Link></div></header><main className="detail-main container"><Link className="detail-breadcrumb" href="/">홈</Link><span className="detail-breadcrumb"> / {item.district} / {item.name}</span><div className="detail-title"><div><span className="section-kicker">HOME DETAILS</span><h1>{item.name}</h1><p><MapPin size={17}/>{item.address}</p></div><span className="detail-type">{item.type} · {item.deal}</span></div><div className="detail-image" style={{ backgroundImage: `url('${item.image}')` }}/><div className="detail-content"><div><h2>이 공간을 소개합니다</h2><p className="detail-description">{item.description}</p><h3>매물 정보</h3><div className="detail-facts"><div><Ruler size={21}/><span>전용 면적<strong>{item.area}㎡</strong></span></div><div><DoorOpen size={21}/><span>방 개수<strong>{item.rooms}개</strong></span></div><div><Building2 size={21}/><span>층수<strong>{item.floor}</strong></span></div><div><CalendarDays size={21}/><span>준공<strong>{item.built}년</strong></span></div></div><div className="detail-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><aside className="price-panel"><span>매물 가격</span><strong>{item.deal} {item.deposit ? `${item.deposit} / ` : ""}{item.price}{item.deal === "월세" ? "만" : "만원"}</strong><p>이 페이지는 예시 매물로 구성된 데모입니다. 실제 거래 정보가 아닙니다.</p><Link href="/"><ArrowLeft size={17}/> 다른 매물 보기 <MoveUpRight size={17}/></Link></aside></div></main></>;
}
