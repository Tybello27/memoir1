import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sparkles, Star, Heart } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const slides = [
  {
    title: 'Digital Diary',
    subtitle: 'Welcome to your private safe space. Capture your thoughts, moods, and beautiful memories.',
    hasImage: true,
    gradient: 'from-lavender-100 via-sky-50 to-blush-50',
  },
  {
    title: 'Theme Colors',
    subtitle: 'Setup your calm space with elegant themes designed for peaceful journaling.',
    hasImage: false,
    icon: Palette,
    gradient: 'from-sky-50 via-lavender-50 to-blush-50',
  },
  {
    title: 'Your Journey Awaits',
    subtitle: 'Track your moods, set reminders, and build a beautiful writing habit — all privately on your device.',
    hasImage: false,
    icon: Sparkles,
    gradient: 'from-blush-50 via-lavender-50 to-sky-50',
  },
];

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0);

  const next = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col items-center justify-between py-12 px-6 gradient-lavender relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-lavender-200/30 blur-3xl" />
      <div className="absolute bottom-40 right-5 w-40 h-40 rounded-full bg-sky-200/20 blur-3xl" />
      <div className="absolute top-1/3 right-10 w-20 h-20 rounded-full bg-blush-200/20 blur-2xl" />

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center text-center w-full"
          >
            {slides[step].hasImage ? (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="w-72 h-72 mb-10 rounded-[32px] overflow-hidden shadow-2xl shadow-lavender-400/20 relative"
              >
                <img
                  src="/images/onboarding.png"
                  alt="Digital Diary"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lavender-500/10 to-transparent" />
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="mb-10 relative"
              >
                <div className="w-44 h-44 rounded-full gradient-accent flex items-center justify-center shadow-2xl shadow-lavender-400/30">
                  {(() => {
                    const Icon = slides[step].icon!;
                    return <Icon className="w-20 h-20 text-white" strokeWidth={1.5} />;
                  })()}
                </div>
                {/* Floating decorative elements */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-2 -right-2"
                >
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-1 -left-3"
                >
                  <Heart className="w-5 h-5 text-blush-400 fill-blush-400" />
                </motion.div>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-[28px] font-serif font-bold text-gray-800 mb-3"
            >
              {slides[step].title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-gray-500 text-[15px] leading-relaxed max-w-[280px]"
            >
              {slides[step].subtitle}
            </motion.p>

            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="flex gap-8 mt-8"
              >
                <div className="flex flex-col items-center gap-2.5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-lavender-300 to-lavender-400 shadow-lg shadow-lavender-300/30" />
                  <span className="text-sm text-gray-600 font-medium">Lavender</span>
                </div>
                <div className="flex flex-col items-center gap-2.5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-300 to-sky-400 shadow-lg shadow-sky-300/30" />
                  <span className="text-sm text-gray-600 font-medium">Sky Blue</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Section */}
      <div className="w-full max-w-sm relative z-10 space-y-6">
        {/* Progress Dots */}
        <div className="flex gap-2 justify-center">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === step ? 32 : 8,
                backgroundColor: i === step ? '#9b87f5' : '#d4c4ff',
              }}
              className="h-2 rounded-full"
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={next}
          className="w-full py-4 rounded-2xl gradient-accent text-white font-semibold text-[16px] shadow-xl shadow-lavender-400/25 active:shadow-lg transition-shadow"
        >
          {step === slides.length - 1 ? 'Get Started ✨' : 'Continue'}
        </motion.button>

        {step < slides.length - 1 && (
          <button
            onClick={onComplete}
            className="w-full text-center text-sm text-gray-400 font-medium"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}
