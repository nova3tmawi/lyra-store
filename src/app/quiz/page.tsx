// src/app/quiz/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/quiz/ProgressBar";

const quizQuestions = [
  {
    question: "ما هو نوع بشرتكِ؟",
    options: ["جافة", "دهنية", "مختلطة", "عادية", "حساسة"],
  },
  {
    question: "ما هو اهتمامكِ الأساسي؟",
    options: ["التفتيح والنضارة", "علاج حب الشباب", "الترطيب العميق", "مقاومة التجاعيد"],
  },
  {
    question: "كم خطوة تفضلين في روتينكِ اليومي؟",
    options: ["خطوتين (بسيط وسريع)", "3-4 خطوات (متوسط)", "5+ خطوات (احترافي)"],
  },
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const router = useRouter();
  const totalSteps = quizQuestions.length;

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // انتهى الاختبار، قم بإنشاء رابط النتائج وقم بالتوجيه
      const queryParams = new URLSearchParams();
      newAnswers.forEach(answer => queryParams.append('a', answer));
      
      router.push(`/quiz/results?${queryParams.toString()}`); 
    }
  };

  const currentQuestion = quizQuestions[currentStep];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-8">
        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
        
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold mb-8">
            {currentQuestion.question}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="w-full p-4 border-2 border-gray-200 rounded-lg text-lg font-semibold text-gray-700 hover:border-pink-500 hover:bg-pink-50 transition-all duration-200"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {currentStep > 0 && (
           <button 
             onClick={() => setCurrentStep(currentStep - 1)}
             className="mt-8 text-sm text-gray-500 hover:underline"
           >
             &larr; العودة للسؤال السابق
           </button>
        )}
      </div>
    </div>
  );
}