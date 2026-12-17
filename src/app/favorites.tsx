"use client";

import { Heart, X } from "lucide-react";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { listings, priceLabel, type Listing } from "@/lib/listings";

const key = "zipfinder.favorites";
let fallback: string | undefined;
function read() {
  if (fallback !== undefined) return fallback;
  try { return localStorage.getItem(key) ?? ""; }
  catch { return ""; }
}
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}
function useFavorites() {
  return useSyncExternalStore(subscribe, read, () => "").split(",").filter(Boolean);
}

export function Save({ item, label = false }: { item: Listing; label?: boolean }) {
  const saved = useFavorites();
  const active = saved.includes(item.id);
  function toggle() {
    const next = active ? saved.filter(id => id !== item.id) : [...saved, item.id];
    const value = next.join(",");
    try { localStorage.setItem(key, value); fallback = undefined; }
    catch { fallback = value; }
    window.dispatchEvent(new Event(key));
  }
  return (
    <button className={label ? "favorite-action" : "favorite"} onClick={toggle}
      aria-pressed={active} aria-label={item.name + " 관심 매물 " + (active ? "해제" : "등록")}>
      <Heart size={21} fill={active ? "currentColor" : "none"}/>
      {label && (active ? "관심 매물 해제" : "관심 매물 담기")}
    </button>
  );
}

export function Favorites() {
  const dialog = useRef<HTMLDialogElement>(null);
  const saved = useFavorites();
  const homes = listings.filter(item => saved.includes(item.id));
  return <>
    <button className="saved-open" onClick={() => dialog.current?.showModal()}>
      <Heart size={18}/> 관심 매물 {homes.length > 0 && <b>{homes.length}</b>}
    </button>
    <dialog ref={dialog} aria-labelledby="saved-title" onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div className="saved-body">
        <header>
          <h2 id="saved-title">관심 매물 <span>{homes.length}</span></h2>
          <button aria-label="닫기" onClick={() => dialog.current?.close()}><X/></button>
        </header>
        {homes.length === 0 && <div className="empty">
          <Heart/><h3>아직 담은 매물이 없어요</h3>
          <p>마음에 드는 집의 하트를 눌러 보세요.</p>
          <Link href="/#listings" onClick={() => dialog.current?.close()}>매물 둘러보기</Link>
        </div>}
        {homes.map(item => <div key={item.id} className="saved-row">
          <Link href={`/listings/${item.id}`} onClick={() => dialog.current?.close()}>
            <span style={{backgroundImage: `url(${item.image})`}}/>
            <div><strong>{priceLabel(item)}</strong>{item.name}</div>
          </Link>
          <Save item={item}/>
        </div>)}
      </div>
    </dialog>
  </>;
}
