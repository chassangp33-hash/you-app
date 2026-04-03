'use client';

import { motion } from 'framer-motion';

interface QuizStepProps {
  question: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string) => void;
  step: number;
  total: number;
  icon?: React.ReactNode;
}

export default function QuizStep({ question, options, selected, onSelect, step, total, icon }: QuizStepProps) {
  const progress = (step / total) * 100;

  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="w-full"
    >
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-nuit/50">Question {step} / {total}</span>
          <span className="text-sm font-bold text-coral">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-nuit/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-coral to-mandarine rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        {icon && (
          <div className="flex justify-center mb-4 text-coral">
            {icon}
          </div>
        )}
        <h2 className="text-xl font-bold text-nuit text-center mb-6">{question}</h2>
        <div className="flex flex-col gap-3">
          {options.map((option) => {
            const isSelected = selected === option;
            return (
              <button
                key={option}
                onClick={() => onSelect(option)}
                className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-semibold text-base transition-all duration-200 ${
                  isSelected
                    ? 'border-coral bg-coral/10 text-coral'
                    : 'border-nuit/10 bg-creme text-nuit hover:border-coral hover:bg-coral/5 hover:text-coral'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
