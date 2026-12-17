"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Heart, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { listings } from "@/lib/listings";

const deals = ["전체", "매매", "전세", "월세"];
const types = ["전체 유형", "아파트", "오피스텔", "빌라"];

export default function Home() {
  const [deal, setDeal] = useState("전체");
  const [type, setType] = useState("전체 유형");
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const filtered = useMemo(() => listings.filter((item) =>
    (deal === "전체" || item.deal === deal) &&
    (type === "전체 유형" || item.type === type) &&
    (!submitted || `${item.name} ${item.address} ${item.district}`.includes(submitted.trim()))
  ), [deal, type, submitted]);

  function toggleSaved(id: string) {
    setSaved((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  }

  return <>
    <header className="site-header"><div className="container nav-inner"><Link className="brand" href="/"><span className="brand-mark"><Building2 size={21} strokeWidth={2.4} /></span>zipfinder<span className="brand-dot">.</span></Link><nav><a href="#listings">매물 찾기</a><a href="#why">서비스 소개</a></nav><a className="nav-cta" href="#listings">매물 둘러보기 <ArrowRight size={16}/></a></div></header>
    <main>
      <section className="hero"><div className="hero-glow"/><div className="container hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>당신의 다음 공간을 만나다</div><h1>마음에 드는 집,<br/><em>여기서</em> 찾아보세요.</h1><p>동네부터 조건까지, 나에게 꼭 맞는 공간을<br className="desktop-break"/> 쉽고 편안하게 발견하세요.</p><a className="hero-link" href="#listings">지금 매물 살펴보기 <ArrowRight size={18}/></a></div><div className="hero-visual"><div className="hero-image"/><div className="hero-image-overlay"/><div className="floating-card"><span className="floating-icon"><MapPin size={18}/></span><span><strong>좋은 집을 찾는 새로운 방법</strong><small>서울의 다양한 공간을 한눈에</small></span></div><div className="hero-visual-tag">FIND YOUR PLACE <span>↗</span></div></div></div></section>
      <section className="search-wrap container" aria-label="매물 검색"><div className="search-panel"><div className="search-top"><div><span className="section-kicker">FIND A HOME</span><h2>어떤 집을 찾고 계신가요?</h2></div><span className="search-subtext">원하는 조건으로 매물을 찾아보세요</span></div><div className="search-controls"><div className="deal-tabs" role="group" aria-label="거래 유형">{deals.map((option) => <button key={option} type="button" className={deal === option ? "active" : ""} onClick={() => setDeal(option)}>{option}</button>)}</div><form onSubmit={(event) => { event.preventDefault(); setSubmitted(query); }} className="search-form"><label className="input-wrap"><MapPin size={19}/><input aria-label="지역 또는 매물 이름" placeholder="지역 또는 매물 이름 검색" value={query} onChange={(event) => setQuery(event.target.value)}/></label><label className="select-wrap"><SlidersHorizontal size={18}/><select aria-label="매물 유형" value={type} onChange={(event) => setType(event.target.value)}>{types.map((option) => <option key={option}>{option}</option>)}</select></label><button className="search-button" type="submit"><Search size={19}/> 검색하기</button></form></div></div></section>
      <section id="listings" className="listing-section container"><div className="listing-heading"><div><span className="section-kicker">CURATED HOMES</span><h2>새롭게 만나는 공간</h2><p>당신의 일상에 꼭 맞는 집을 찾아보세요.</p></div><span className="result-count">총 <strong>{filtered.length}</strong>개의 매물</span></div><div className="listing-grid">{filtered.map((item) => <article className="listing-card" key={item.id}><div className="card-image" style={{ backgroundImage: `url('${item.image}')` }}><span className="deal-badge">{item.deal}</span><button type="button" aria-label={`${item.name} 관심 매물 ${saved.includes(item.id) ? "해제" : "등록"}`} aria-pressed={saved.includes(item.id)} className={`save-button ${saved.includes(item.id) ? "saved" : ""}`} onClick={() => toggleSaved(item.id)}><Heart size={19} fill={saved.includes(item.id) ? "currentColor" : "none"}/></button></div><Link href={`/listings/${item.id}`} className="card-body"><div className="card-location"><MapPin size={14}/>{item.address}</div><h3>{item.name}</h3><div className="card-price"><small>{item.deal}{item.deposit ? ` ${item.deposit} /` : ""}</small> {item.price}{item.deal === "월세" ? "만" : "만원"}</div><div className="card-meta"><span>{item.type}</span><i/><span>전용 {item.area}㎡</span><i/><span>방 {item.rooms}개</span></div><div className="card-footer">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}<ArrowRight size={18}/></div></Link></article>)}</div>{filtered.length === 0 && <div className="empty-state"><Search size={28}/><h3>검색 결과가 없습니다</h3><p>다른 지역이나 조건으로 다시 검색해 보세요.</p><button onClick={() => { setDeal("전체"); setType("전체 유형"); setQuery(""); setSubmitted(""); }}>조건 초기화</button></div>}</section>
      <section id="why" className="why-section"><div className="container why-inner"><div><span className="section-kicker">WHY ZIPFINDER</span><h2>집을 찾는 시간이<br/>더 설레도록.</h2><p>복잡한 과정은 덜고, 마음에 드는 공간을 찾는 즐거움에 집중하세요.</p></div><div className="why-points"><div><span>01</span><strong>한눈에 보는 매물</strong><p>필요한 정보만 보기 좋게 모았습니다.</p></div><div><span>02</span><strong>간편한 조건 검색</strong><p>거래 유형과 주거 형태로 빠르게 찾아보세요.</p></div><div><span>03</span><strong>공간의 첫인상</strong><p>사진과 상세 정보를 통해 미리 둘러보세요.</p></div></div></div></section>
    </main><footer className="footer"><div className="container footer-inner"><div><Link className="brand" href="/"><span className="brand-mark"><Building2 size={18}/></span>zipfinder<span className="brand-dot">.</span></Link><p>당신의 다음 공간을 찾는 곳</p></div><span>© {new Date().getFullYear()} zipfinder. All rights reserved.</span></div></footer>
  </>;
}
