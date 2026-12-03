import Image from "next/image";

export interface MultiBranchDiagramProps {
  city: string;
  imageSrc?: string;
  imageAlt: string;
  branches: readonly [string, string, string];
  caption: string;
  subCaption: string;
}

export function CityMultiBranchVisual({
  city,
  imageSrc,
  imageAlt,
  branches,
  caption,
  subCaption,
}: MultiBranchDiagramProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-md">
      {imageSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f5f8f6]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={2280}
            height={1425}
            quality={95}
            loading="lazy"
            className="h-full w-full object-cover"
            sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
          />
        </div>
      ) : (
        <div
          aria-label={imageAlt}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f3f6f4] border border-[#E4E2DA]/70 p-3 sm:p-4 flex flex-col justify-between"
          style={{
            backgroundImage: "radial-gradient(#cbd5d1 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Top Pill */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2A26] px-3 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7AE582]" />
              1 Hulm Admin Panel &bull; 3 Connected {city} Branches
            </span>
          </div>

          {/* Main Hub + Branches Grid */}
          <div className="grid grid-cols-12 gap-2.5 sm:gap-3 items-center my-auto py-1">
            {/* Browser Mockup */}
            <div className="col-span-7 rounded-xl border border-[#0F2A26] bg-[#0F2A26] p-1.5 shadow-md">
              <div className="flex items-center justify-between px-2 py-1">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-semibold text-white/90 truncate">
                  Hulm Admin Panel — Branch Management
                </span>
                <span className="rounded bg-[#167c70] px-1.5 py-0.5 text-[7px] font-bold uppercase text-white">
                  3 Outlets
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
                <Image
                  src="/images/home/dashboard/hulm-pos-inventory-management.webp"
                  alt={imageAlt}
                  width={1280}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                  sizes="(min-width: 1024px) 320px, 55vw"
                />
              </div>

              <div className="mt-1.5 flex items-center justify-center gap-1 text-[8px] font-semibold text-[#7AE582]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7AE582]" />
                Central Hulm Admin &bull; Real-Time Sync
              </div>
            </div>

            {/* 3 Connected Branch Cards */}
            <div className="col-span-5 flex flex-col gap-2">
              {branches.map((branchName, idx) => (
                <div
                  key={branchName}
                  className="relative rounded-lg border border-[#CBE0D5] bg-white px-2.5 py-2 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-zinc-500">
                      Branch {idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-[#167c70]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                      Synced
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#0F2A26] leading-tight truncate">
                    {branchName}
                  </p>
                  <p className="text-[8px] sm:text-[9px] text-zinc-500 truncate">
                    POS &amp; Live Stock Connected
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-3 text-center">
        <span className="text-xs font-bold text-[#0F2A26]">{caption}</span>
        <p className="text-[11px] text-zinc-500 mt-0.5">{subCaption}</p>
      </div>
    </div>
  );
}
