import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function ChristmasOfferBanner() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mt-12 mb-8">
      <div className="qazs-christmas-card rounded-2xl p-6 sm:p-9">
        <div className="relative z-10 flex flex-col items-center justify-center gap-6 text-center">
          <div className="w-full max-w-3xl flex flex-col items-center text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#83B9FF] mb-3">
              SEASON'S GREETINGS FROM QAZS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Merry Christmas &amp; Happy New Year!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B6C5DA] leading-relaxed">
              Celebrate the season by taking your next digital idea forward.
              We wish you a joyful Christmas and a successful year ahead.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d6bd8d]/25 bg-[#d6bd8d]/[0.07] px-3 py-2 text-xs sm:text-sm text-[#f0d9a8]">
              <span aria-hidden="true">✦</span>
              Complimentary website performance &amp; SEO audit
            </div>
            <p className="mt-3 text-xs text-[#8FA2BD] leading-relaxed">
              Available with a new website or mobile app project confirmed by 31 December 2026.
              Subject to project scope and agreement.
            </p>
          </div>
          <Link
            to="/contact"
            data-cursor="nav"
            className="relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#3478F6] hover:bg-[#4686FA] px-6 py-3.5 text-sm font-semibold text-white transition-colors"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute right-8 top-4 text-5xl text-white/[0.035] pointer-events-none" aria-hidden="true">✧</div>
      </div>
    </div>
  );
}
