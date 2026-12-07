import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_INFO, PROMO_BANNERS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

const SLIDES = [
  {
    title: 'Micro-Encapsulated Gourmet Pearls',
    description:
      'Discover 100% natural Balsamic Vinegar, Extra Virgin Olive Oil, and Fruit Juice pearls crafted with patented technology.',
    image: PROMO_BANNERS[0].image,
    badge: 'Burst Active',
  },
  {
    title: 'Seaweed Vegan Caviar & Delicacies',
    description:
      'Cholesterol-free vegetarian & vegan seaweed caviar and Michelin-inspired olive oil pearls with golden flakes.',
    image: PROMO_BANNERS[1].image,
    badge: 'No GMO • No Preservatives',
  },
  {
    title: 'Curated For Chefs & Home Gourmands',
    description:
      'Order authentic Burst Active products directly from Jupiter, FL with Ground or Priority Overnight delivery.',
    image: PROMO_BANNERS[2].image,
    badge: 'Since 2015 in USA',
  },
];

export function OnboardingScreen() {
  const { setAppFlow, setAuthMode } = useApp();
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];

  return (
    <div className="min-h-full bg-white flex flex-col justify-between px-6 pt-6 pb-8">
      <div className="flex items-center justify-between">
        <img src={BRAND_INFO.logo} alt="Bio Revival" className="h-8 object-contain" />
        <button
          onClick={() => setAppFlow('app')}
          className="text-xs font-semibold text-[#6B7280] hover:text-[#111827] px-3 py-1.5 rounded-full bg-[#F7F8FA]"
        >
          Skip to Store
        </button>
      </div>

      <div className="my-auto py-4">
        <div className="relative rounded-3xl overflow-hidden bg-[#E8F7EF] aspect-[4/3.6] mb-7 border border-[#E5E7EB]">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 text-[#00A859] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
            <Sparkles className="w-3 h-3" />
            {slide.badge}
          </div>
        </div>

        <div className="flex justify-center gap-1.5 mb-5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setStep(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === step ? 'w-7 bg-[#00A859]' : 'w-2 bg-[#E5E7EB]'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <h2 className="text-[22px] font-extrabold text-[#111827] text-center leading-tight">
          {slide.title}
        </h2>
        <p className="text-sm text-[#6B7280] text-center mt-2.5 leading-relaxed px-2">
          {slide.description}
        </p>
      </div>

      <div className="space-y-3">
        {step < SLIDES.length - 1 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#008F4B] transition-colors"
          >
            Next <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => {
              setAuthMode('login');
              setAppFlow('auth');
            }}
            className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm hover:bg-[#008F4B] transition-colors"
          >
            Sign In to Bio Revival
          </button>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setAuthMode('register');
              setAppFlow('auth');
            }}
            className="h-11 rounded-2xl border border-[#E5E7EB] text-[#111827] font-semibold text-xs hover:bg-[#F7F8FA]"
          >
            Create Account
          </button>
          <button
            onClick={() => setAppFlow('app')}
            className="h-11 rounded-2xl bg-[#E8F7EF] text-[#00A859] font-semibold text-xs hover:bg-[#d8f1e4]"
          >
            Explore as Guest
          </button>
        </div>
      </div>
    </div>
  );
}
