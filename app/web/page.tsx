import { Button } from "@/components/ui/button";
import { Search, LayoutDashboard, Sparkles } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-3xl border bg-background/80 p-10 shadow-xl backdrop-blur">
        <div className="mb-8 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Sparkles className="h-8 w-8" />
          </div>
        </div>

        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-black tracking-tight">
             سلام، خوش اومدی!
          </h1>

          <p className="mx-auto max-w-xl text-lg leading-8 text-muted-foreground">
            آماده‌ای تجربه‌های دانشجویی خودت رو با بقیه به اشتراک بذاری یا
            بهترین <span className="font-semibold text-foreground">استاد</span>،
            <span className="font-semibold text-foreground"> درس</span>،
            <span className="font-semibold text-foreground"> رشته</span> و
            <span className="font-semibold text-foreground"> دانشگاه</span> رو
            پیدا کنی؟
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              <Search className="mr-2 h-5 w-5" />
              جست‌وجو
            </Button>
          </Link>

          <Link href="/console">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <LayoutDashboard className="mr-2 h-5 w-5" />
              داشبورد
            </Button>
          </Link>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
           استادبان، جایی که تجربه‌های واقعی دانشجوها به انتخاب‌های بهتر کمک
          می‌کنه.
        </div>
      </div>
    </div>
  );
};

export default Page;