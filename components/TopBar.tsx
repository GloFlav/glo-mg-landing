export default function TopBar() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] bg-[color:var(--color-field)] text-white"
    >
      <div className="container-x flex h-[34px] items-center justify-between">
        <a
          href="#latest"
          className="flex items-center gap-2 text-caption"
        >
          <span className="h-[7px] w-[7px] rounded-full bg-white/90" />
          Latest release
        </a>
        <div className="hidden text-caption text-white/90 md:block">
          Gasy Mind · RH platform shipped
        </div>
        <a
          href="#latest"
          className="text-caption text-white/90 transition hover:text-white"
        >
          Read case study
        </a>
      </div>
    </div>
  );
}
