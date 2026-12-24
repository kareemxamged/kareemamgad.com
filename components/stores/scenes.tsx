import Image from "next/image";
import { Star } from "lucide-react";
import { FeedAd, ProductArt, StatusBar, StoreHeader, TapMarker, UrlBar, WhatsAppBubble } from "./phone";
import type { ExampleId } from "./copy";

/*
  The five examples on the /stores page. Only "rawkey" is a real screenshot
  (logo and product code hidden). The other four redraw what we found,
  because no screenshot was kept for them. Every scene's base style is the
  problem state; stores.css animates toward it.
*/

function Stars() {
  return (
    <span className="flex items-center gap-0.5 text-amber-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-2.5 w-2.5 fill-amber-400" />
      ))}
    </span>
  );
}

function TextLines({ widths }: { widths: string[] }) {
  return (
    <div className="space-y-1.5" aria-hidden>
      {widths.map((w, i) => (
        <div key={i} className="h-1.5 rounded-full bg-zinc-200" style={{ width: w }} />
      ))}
    </div>
  );
}

export function Ad404Scene({ paused }: { paused: boolean }) {
  return (
    <div className={`st-scene absolute inset-0 ${paused ? "st-paused" : ""}`}>
      <StatusBar />
      <div className="st-404-ad absolute inset-x-0 bottom-0 top-9 bg-white">
        <FeedAd
          art="box"
          store="متجرك"
          sponsored="إعلان ممول"
          caption="عرض الموسم على الذبائح الكاملة، والتوصيل في نفس اليوم."
          cta="اطلب الآن"
          tapClassName="st-tap"
        />
      </div>
      <div className="st-404-err absolute inset-x-0 bottom-0 top-9 flex flex-col bg-white">
        <UrlBar path="/products/offer" bad="-1" />
        <div className="mt-2">
          <StoreHeader />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="font-mono text-[64px] font-bold leading-none text-zinc-200">404</div>
          <p className="mt-3 text-[13px] font-bold">الصفحة غير موجودة</p>
          <p className="mt-1 text-[10px] text-zinc-500">ربما حُذفت أو تغير رابطها</p>
          <span className="mt-4 rounded-md bg-zinc-900 px-3 py-1.5 text-[10px] font-semibold text-white">العودة للرئيسية</span>
        </div>
      </div>
    </div>
  );
}

export function SizesScene({ paused }: { paused: boolean }) {
  const sizes = [52, 54, 56, 58, 60];
  return (
    <div className={`st-scene absolute inset-0 ${paused ? "st-paused" : ""}`}>
      <StatusBar />
      <div className="absolute inset-x-0 top-9">
        <StoreHeader />
        <div className="mx-3 mt-2 aspect-[1/1.02] overflow-hidden rounded-lg">
          <ProductArt variant="garment" />
        </div>
        <div className="px-3 pt-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold">عباية كلوش بأكمام واسعة</span>
          </div>
          <div className="mt-1">
            <Stars />
          </div>
          <div className="mt-2.5 text-[10px] text-zinc-500">المقاس</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {sizes.map((s) => (
              <span
                key={s}
                className={`relative grid h-7 w-9 place-items-center rounded-md border text-[10px] font-semibold ${
                  s === 58 ? "st-size-pick" : "border-zinc-300"
                }`}
              >
                {s}
                {s === 58 && <TapMarker className="st-tap left-1/2 top-1/2 -ml-4 -mt-4" />}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-5 h-10">
        <div className="st-buy-on absolute inset-0 grid place-items-center rounded-lg bg-zinc-900 text-[11px] font-bold text-white">
          أضف للسلة
        </div>
        <div className="st-buy-off absolute inset-0 grid place-items-center rounded-lg bg-zinc-200 text-[11px] font-bold text-zinc-500">
          نفدت الكمية
        </div>
      </div>
    </div>
  );
}

export function RawKeyScene({ alt }: { alt: string }) {
  return (
    <div className="absolute inset-0 bg-white">
      <StatusBar />
      <div className="absolute inset-x-0 bottom-0 top-9">
        <Image
          src="/stores/evidence/raw-key.webp"
          alt={alt}
          fill
          sizes="260px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export function WhatsAppScene({ paused }: { paused: boolean }) {
  return (
    <div className={`st-scene absolute inset-0 ${paused ? "st-paused" : ""}`}>
      <StatusBar />
      <div className="absolute inset-x-0 top-9">
        <StoreHeader />
        <div className="mx-3 mt-2 aspect-square overflow-hidden rounded-lg">
          <ProductArt variant="bottle" />
        </div>
        <div className="px-3 pt-2.5">
          <div className="text-[12px] font-bold">دهن عود كمبودي 12 مل</div>
          <div className="mt-1">
            <Stars />
          </div>
          <div className="mt-3">
            <TextLines widths={["92%", "80%", "86%", "58%"]} />
          </div>
        </div>
      </div>
      {/* WhatsApp button half under the sticky bar */}
      <WhatsAppBubble className="absolute bottom-[42px] right-3 z-0 h-11 w-11" />
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-zinc-100 bg-white px-3 pb-4 pt-2.5 shadow-[0_-8px_18px_rgba(0,0,0,0.08)]">
        <div className="flex gap-2">
          <span className="grid h-9 flex-1 place-items-center rounded-lg bg-zinc-900 text-[11px] font-bold text-white">أضف للسلة</span>
          <span className="grid h-9 w-12 place-items-center rounded-lg border border-zinc-200 text-[11px] font-semibold">1</span>
        </div>
      </div>
      {/* annotation ring above everything */}
      <span aria-hidden className="absolute bottom-[36px] right-[6px] z-20 h-14 w-14 rounded-full border-2 border-rose-500/90" />
      <span aria-hidden className="st-ring absolute bottom-[36px] right-[6px] z-20 h-14 w-14 rounded-full border-2 border-rose-500" />
    </div>
  );
}

export function ShiftScene({ paused }: { paused: boolean }) {
  // Screen y: status 36 + header 36 = content starts at 72px.
  // The buy button sits at 72 + 202 = 274px. The late banner is 80px tall,
  // so after the push the original tap point (y ~ 292) lands on the image.
  return (
    <div
      className={`st-scene absolute inset-0 ${paused ? "st-paused" : ""}`}
      style={{ ["--st-push" as string]: "80px" }}
    >
      <StatusBar />
      <div className="absolute inset-x-0 top-9 z-20 bg-white">
        <StoreHeader />
      </div>
      <div className="absolute inset-x-0 top-[72px] bottom-0 overflow-hidden">
        <div className="st-banner absolute inset-x-0 top-0 z-10 flex h-[80px] flex-col items-center justify-center bg-amber-300 text-zinc-900">
          <span className="text-[12px] font-bold">شحن مجاني اليوم فقط</span>
          <span className="text-[9px]">على كل الطلبات فوق 200</span>
        </div>
        <div className="st-push absolute inset-0">
          <div className="absolute inset-x-3 top-2 h-[150px] overflow-hidden rounded-lg">
            <ProductArt variant="shirt" />
          </div>
          <div className="absolute inset-x-3 top-[162px] text-[12px] font-bold">تيشيرت قطن واسع</div>
          <div className="absolute inset-x-3 top-[182px]">
            <Stars />
          </div>
          <div className="absolute inset-x-3 top-[202px] grid h-9 place-items-center rounded-lg bg-zinc-900 text-[11px] font-bold text-white">
            أضف للسلة
          </div>
          <div className="absolute inset-x-3 top-[252px]">
            <TextLines widths={["90%", "76%", "84%"]} />
          </div>
        </div>
      </div>
      {/* finger aimed at the button's original place */}
      <span
        aria-hidden
        className="st-finger absolute z-30 h-8 w-8 rounded-full border-2 border-sky-500 bg-sky-400/30"
        style={{ top: 276, left: "calc(50% - 16px)" }}
      />
      <span
        aria-hidden
        className="st-miss absolute z-30 flex flex-col items-center"
        style={{ top: 270, left: "calc(50% - 60px)", width: 120 }}
      >
        <span className="h-11 w-11 rounded-full border-2 border-rose-500 bg-rose-500/15" />
        <span className="mt-1 rounded bg-rose-600 px-1.5 py-0.5 text-[9px] font-bold text-white">ضغطة في المكان الخطأ</span>
      </span>
    </div>
  );
}

export function ExampleScene({ id, paused, rawAlt }: { id: ExampleId; paused: boolean; rawAlt: string }) {
  switch (id) {
    case "ad404":
      return <Ad404Scene paused={paused} />;
    case "sizes":
      return <SizesScene paused={paused} />;
    case "rawkey":
      return <RawKeyScene alt={rawAlt} />;
    case "whatsapp":
      return <WhatsAppScene paused={paused} />;
    case "shift":
      return <ShiftScene paused={paused} />;
  }
}
