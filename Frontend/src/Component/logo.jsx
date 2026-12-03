export function Logo() {
  return (
    <a
      href="/"
      className="group relative z-0 inline-flex items-baseline select-none focus:outline-none"
      aria-label="SKJiiGroup Home"
    >
      <h1 className="flex items-baseline text-5xl sm:text-6xl tracking-[-0.05em] text-[#0A0A0A]">
        <span className="font-black">SK</span>
        <span className="font-bold">J</span>

        <span className="relative mx-[1px] inline-flex items-baseline font-bold">
          <span className="relative inline-block">
            ı
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </span>
          <span className="relative inline-block">
            ı
            <span className="absolute -top-2.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#0A0A0A] transition-transform duration-300 group-hover:-translate-y-1" />
          </span>
        </span>

        <span className="font-light tracking-[-0.03em] text-slate-500">
          Group
        </span>
      </h1>
    </a>
  );
}