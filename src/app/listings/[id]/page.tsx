import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2, CalendarDays, DoorOpen, MapPin, Ruler } from "lucide-react";
import { notFound } from "next/navigation";
import { listings, priceLabel } from "@/lib/listings";
import { Brand } from "../../brand";
import { Favorites, Save } from "../../favorites";

export function generateStaticParams() { return listings.map(({ id }) => ({ id })); }

export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = listings.find(listing => listing.id === id);
  if (!item) notFound();
  return <>
    <header className="wrap detail-nav"><Brand/><Favorites/></header>
    <main className="wrap detail">
      <Link href="/#listings" className="back"><ArrowLeft size={17}/> 매물 목록</Link>
      <div className="detail-photo">
        <Image src={item.image} alt={item.name + " 예시 사진"} fill priority unoptimized/>
        <div>
          <span>{item.type} · {item.deal}</span>
          <h1>{item.name}</h1>
          <p><MapPin size={18}/>{item.address}</p>
        </div>
      </div>
      <div className="detail-main">
        <section>
          <h2>공간 소개</h2>
          <p>{item.description}</p>
          <div className="tags">{item.tags.map(tag => <span key={tag}>#{tag}</span>)}</div>
          <dl>
            <div><dt><Ruler/>전용 면적</dt><dd>{item.area}㎡</dd></div>
            <div><dt><DoorOpen/>방 개수</dt><dd>{item.rooms}개</dd></div>
            <div><dt><Building2/>층수</dt><dd>{item.floor}</dd></div>
            <div><dt><CalendarDays/>준공</dt><dd>{item.built}년</dd></div>
          </dl>
        </section>
        <aside>
          <small>{item.deposit ? "보증금 / 월세 (만 원)" : "매물 가격"}</small>
          <strong>{priceLabel(item)}</strong>
          <Save item={item} label/>
          <p>사진과 매물 정보는 모두 예시입니다.</p>
        </aside>
      </div>
    </main>
  </>;
}
