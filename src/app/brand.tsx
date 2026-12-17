import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Zipfinder 홈">
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path fill="currentColor" fillRule="evenodd" d="M20 1.5C11 1.5 4 8.3 4 17c0 9.3 10.2 18 14.5 21a2.6 2.6 0 0 0 3 0C25.8 35 36 26.3 36 17 36 8.3 29 1.5 20 1.5Zm-8.2 14L19 9.7a1.6 1.6 0 0 1 2 0l7.2 5.8v8.2c0 .9-.7 1.5-1.5 1.5h-4.4v-6.8h-4.6v6.8h-4.4c-.8 0-1.5-.6-1.5-1.5Z"/>
      </svg>
      zipfinder
    </Link>
  );
}
