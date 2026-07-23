import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-4 md:px-8">
      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ixigo-orange">
          <span className="text-lg font-bold text-white">i</span>
        </div>
        <span className="text-xl font-bold text-ixigo-dark">ixigo</span>
      </Link>
      <span className="rounded-full bg-ixigo-orange/10 px-3 py-1 text-xs font-semibold text-ixigo-orange">
        International Travel
      </span>
    </header>
  );
}
