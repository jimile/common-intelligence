export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 lg:px-8 py-8 text-[13px] text-mid">
        <p className="text-fg font-medium tracking-tight">
          Common Intelligence
        </p>
        <a
          href="mailto:hello@commonintelligence.co"
          className="hover:text-fg transition-colors"
        >
          hello@commonintelligence.co
        </a>
        <p>Made in Melbourne</p>
        <p>&copy; {year}</p>
      </div>
    </footer>
  );
}
