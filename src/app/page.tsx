"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, Building2, ChevronDown, ChevronLeft, ChevronRight, Heart,
  MapPin, Menu, Search, Sparkles, TrendingUp, X, ArrowUp, RotateCcw,
} from "lucide-react";
import { listings, priceLabel, type Listing } from "@/lib/listings";
import { Brand } from "./brand";
import { Favorites, Save } from "./favorites";

const deals = ["전체", "매매", "전세", "월세"];
const types = ["전체", "아파트", "오피스텔", "빌라"];
const areas = ["성수동", "연남동", "잠실동", "역삼동"];
const slides = [
  { image: "/seoul.webp", item: listings[0], alt: "저녁 한강이 내려다보이는 거실" },
  { image: listings[2].image, item: listings[2], alt: "햇살과 식물이 가득한 거실" },
  { image: listings[3].image, item: listings[3], alt: "원목과 대리석으로 꾸민 다이닝룸" },
];

function Showcase() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const { image, item, alt } = slides[index];
  const change = (by: number) => setIndex((index + by + slides.length) % slides.length);

  return <>
    <Image key={image} src={image} alt={alt} className="hero-picture" fill unoptimized priority/>
    <header className="topbar wrap">
      <Brand/>
      <nav id="nav" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href="#search">매물 찾기</a><a href="#listings">추천 매물</a><a href="#about">서비스 소개</a>
      </nav>
      <Favorites/>
      <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label="메뉴">
        {open ? <X/> : <Menu/>}
      </button>
    </header>
    <div className="showcase-bar wrap">
      <div className="slide-controls">
        <button onClick={() => change(-1)} aria-label="이전 사진"><ChevronLeft/></button>
        <button onClick={() => change(1)} aria-label="다음 사진"><ChevronRight/></button>
        <span>0{index + 1}</span>
        <div className="track"><i style={{width: (index + 1) / slides.length * 100 + "%"}}/></div>
        <span>0{slides.length}</span>
      </div>
      <Link href={`/listings/${item.id}`} aria-live="polite">
        <MapPin size={17}/>{item.name}<ArrowUpRight size={16}/>
      </Link>
    </div>
  </>;
}

function Card({item}: {item: Listing}) {
  return <article className="home-card">
    <Link href={`/listings/${item.id}`}>
      <div className="photo">
        <Image src={item.image} fill unoptimized alt={item.name + " 예시 사진"}/>
        <span className="badge">{item.deal}</span>
      </div>
      <div className="card-title"><h3>{priceLabel(item)}</h3><ArrowUpRight size={21}/></div>
      <p>{item.name}</p>
      <div className="facts">{item.address.slice(3)}<i/>전용 {item.area}㎡<i/>방 {item.rooms}개</div>
    </Link>
    <Save item={item}/>
  </article>;
}

const initial = { query: "", type: "전체", deal: "전체" };
const normalize = (s: string) => s.replace(/\s/g, "").toLowerCase();

export default function Home() {
  const [draft, setDraft] = useState(initial);
  const [filters, setFilters] = useState(initial);
  const results = listings.filter(item =>
    (filters.deal === "전체" || item.deal === filters.deal) &&
    (filters.type === "전체" || item.type === filters.type) &&
    normalize([item.address, item.name, item.type, ...item.tags].join(" ")).includes(normalize(filters.query))
  );
  const searched = filters.type !== "전체" || !!filters.query || filters.deal !== "전체";

  function search(next: typeof initial) {
    setDraft(next);
    setFilters({...next, query: next.query.trim()});
    document.getElementById("listings")?.scrollIntoView();
  }

  return <>
    <main>
      <section className="hero" id="search">
        <Showcase/>
        <div className="finder wrap">
          <h1>어디에 살고 싶으세요?<svg aria-hidden="true" viewBox="0 0 46 48">
            <path d="M6 20 12 4M19 26 37 12M24 39 42 38" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </svg></h1>
          <p>서울 곳곳의 매매·전세·월세 매물을 한눈에 만나보세요</p>
          <form role="search" onSubmit={e => {e.preventDefault(); search(draft);}}>
            <label className="keyword">
              <MapPin size={23} />
              <input type="search" placeholder="지역 또는 매물명을 입력하세요" aria-label="지역 또는 매물명"
                value={draft.query} onChange={e => setDraft({...draft, query:e.target.value})}/>
            </label>
            <label className="choice">
              <select aria-label="거래 유형" value={draft.deal} onChange={e => setDraft({...draft,deal:e.target.value})}>
                {deals.map(d => <option key={d} value={d}>{d === "전체" ? "거래 유형" : d}</option>)}
              </select><ChevronDown size={18}/>
            </label>
            <label className="choice">
              <select aria-label="주거 유형" value={draft.type} onChange={e => setDraft({...draft,type:e.target.value})}>
                {types.map(t => <option key={t} value={t}>{t === "전체" ? "주거 유형" : t}</option>)}
              </select><ChevronDown size={18}/>
            </label>
            <button className="submit"><Search size={22} strokeWidth={2.4}/>검색</button>
          </form>
          <div className="popular">
            <span><TrendingUp size={17}/>인기 지역</span>
            {areas.map(query => <button key={query} onClick={() => search({...initial,query})}>{query}</button>)}
          </div>
        </div>
      </section>
      <section className="results wrap" id="listings">
        <div className="section-heading">
          <h2 aria-live="polite"><Sparkles className="sparkle" size={30} fill="currentColor" strokeWidth={1.5}/>
            {searched ? `검색 결과 ${results.length}건` : "오늘의 추천 매물"}
          </h2>
          <div className="chips" role="group" aria-label="주거 유형별 매물">
            {types.map(type => <button key={type} aria-pressed={filters.type === type}
              onClick={() => {setDraft({...draft,type});setFilters({...filters,type});}}>{type}</button>)}
          </div>
        </div>
        {searched && <div className="applied">
          {filters.query && <span>“{filters.query}”</span>}
          {filters.deal !== "전체" && <span>{filters.deal}</span>}
          {filters.type !== "전체" && <span>{filters.type}</span>}
          <button onClick={() => search(initial)}><RotateCcw size={15}/>초기화</button>
        </div>}
        {results.length ? <div className="grid">
          {results.map(item => <Card key={item.id} item={item}/>)}
        </div> : <div className="empty">
          <Search/><h3>조건에 맞는 매물이 없어요</h3>
          <p>지역이나 거래 유형을 바꿔 보세요.</p>
          <button onClick={() => search(initial)}>전체 매물 보기</button>
        </div>}
        <p className="disclaimer">사진과 매물 정보는 모두 예시입니다.</p>
      </section>
      <section id="about">
        <div className="wrap about-inner">
          <div><span>ABOUT ZIPFINDER</span><h2>내가 살고 싶은 집을<br/>한곳에서 비교해 보세요.</h2></div>
          <div className="point"><Building2/><h3>집을 찾는 기준</h3><p>동네와 거래 유형을 고르고, 집마다 다른 면적과 방 개수를 확인하세요.</p></div>
          <div className="point"><Heart/><h3>나만의 관심 매물</h3><p>하트를 누른 매물은 이 브라우저에 저장돼요. 관심 매물에서 다시 볼 수 있어요.</p></div>
        </div>
      </section>
    </main>
    <footer className="wrap"><Brand/><span>© Zipfinder</span><a href="#search" aria-label="맨 위로"><ArrowUp/></a></footer>
  </>;
}
