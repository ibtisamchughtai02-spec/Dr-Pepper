import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RefreshCcw } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What's your weekend vibe?",
    options: [
      { text: "Gaming marathon", trait: "original" },
      { text: "Outdoor adventure", trait: "zero" },
      { text: "Movie night in", trait: "cream" },
      { text: "Hitting the club", trait: "cherry" },
    ]
  },
  {
    id: 2,
    question: "Pick a snack pairing:",
    options: [
      { text: "Spicy chips", trait: "zero" },
      { text: "Chocolate bar", trait: "cream" },
      { text: "Classic popcorn", trait: "original" },
      { text: "Sour candy", trait: "cherry" },
    ]
  },
  {
    id: 3,
    question: "How do you handle a plot twist?",
    options: [
      { text: "I saw it coming", trait: "zero" },
      { text: "Mind blown", trait: "cherry" },
      { text: "Need to process it", trait: "cream" },
      { text: "Love the drama", trait: "original" },
    ]
  }
];

const results = {
  original: {
    title: "The Classic",
    flavor: "Dr Pepper Original",
    desc: "You respect the classics but march to your own beat. You're complex, bold, and unapologetically yourself.",
    color: "bg-drp-burgundy"
  },
  zero: {
    title: "The Maverick",
    flavor: "Dr Pepper Zero Sugar",
    desc: "All the boldness, none of the compromise. You're adventurous, sharp, and always ready for the next challenge.",
    color: "bg-black"
  },
  cherry: {
    title: "The Wildcard",
    flavor: "Dr Pepper Cherry",
    desc: "You add a spark to every situation. Sweet but with a kick, you're the life of the party.",
    color: "bg-drp-cherry"
  },
  cream: {
    title: "The Smooth Operator",
    flavor: "Dr Pepper Strawberries & Cream",
    desc: "Chill, sweet, and always composed. You know how to take it easy and enjoy the finer things.",
    color: "bg-pink-600"
  }
};

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [resultKey, setResultKey] = useState<keyof typeof results>('original');

  const handleAnswer = (trait: string) => {
    const newAnswers = [...answers, trait];
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate result
      const counts = newAnswers.reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const topTrait = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b) as keyof typeof results;
      setResultKey(topTrait);
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setAnswers([]);
    setShowResult(false);
  };

  return (
    <section id="quiz" className="py-24 bg-drp-dark relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_var(--color-drp-cherry)_0%,_transparent_50%)]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-drp-cream mb-4">
            What's Your <span className="text-drp-cherry">Flavor Persona?</span>
          </h2>
          <p className="text-drp-cream/70 text-lg">Take the quiz to find your perfect 23-flavor match.</p>
        </div>

        <div className="bg-drp-cream rounded-3xl shadow-2xl overflow-hidden min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12 flex-grow flex flex-col"
              >
                <div className="mb-8">
                  <div className="flex justify-between text-sm font-bold text-drp-dark/50 uppercase tracking-widest mb-4">
                    <span>Question {currentQ + 1} of {questions.length}</span>
                  </div>
                  <div className="w-full h-2 bg-drp-dark/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-drp-cherry"
                      initial={{ width: `${(currentQ / questions.length) * 100}%` }}
                      animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                <h3 className="font-display text-3xl md:text-4xl text-drp-dark uppercase tracking-tight mb-8">
                  {questions[currentQ].question}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
                  {questions[currentQ].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(option.trait)}
                      className="group relative p-6 text-left border-2 border-drp-dark/10 rounded-2xl hover:border-drp-cherry transition-colors overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-drp-cherry/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                      <span className="relative z-10 font-bold text-drp-dark text-lg group-hover:text-drp-cherry transition-colors">
                        {option.text}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-8 md:p-12 flex-grow flex flex-col items-center justify-center text-center ${results[resultKey].color} text-white`}
              >
                <span className="text-xs font-bold tracking-widest uppercase opacity-80 mb-2">Your Match</span>
                <h3 className="font-display text-5xl md:text-6xl uppercase tracking-tighter mb-2">
                  {results[resultKey].title}
                </h3>
                <p className="text-xl font-bold mb-6 text-drp-gold">{results[resultKey].flavor}</p>
                <p className="max-w-md mx-auto opacity-90 mb-10 text-lg">
                  {results[resultKey].desc}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-white text-drp-dark px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-drp-cream transition-colors flex items-center justify-center gap-2">
                    Share Result <ArrowRight size={18} />
                  </button>
                  <button 
                    onClick={resetQuiz}
                    className="border border-white/30 px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    Retake <RefreshCcw size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
