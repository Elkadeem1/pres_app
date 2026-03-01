'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  TitleSlide,
  AIShapingLife,
  WhatIsAI,
  AIvsMlvsDl,
  AIvsDataScience,
  AIWorkflow,
  UseCaseSpam,
  TypesOfAI,
  AISpecializations,
  MLTypes,
  AICybersecurity,
  AICareer,
  Roadmap,
  BeginnerMistakes,
  EssentialSkills,
  FinalMessage,
  AboutInstructor
} from '@/components/slides'

const slides = [
  { component: TitleSlide, title: 'Title Slide' },
  { component: AIShapingLife, title: 'AI Shaping Life' },
  { component: WhatIsAI, title: 'What is AI' },
  { component: AIvsMlvsDl, title: 'AI vs ML vs DL' },
  { component: AIvsDataScience, title: 'AI vs Data Science' },
  { component: AIWorkflow, title: 'AI Workflow' },
  { component: UseCaseSpam, title: 'Use Case: Spam' },
  { component: TypesOfAI, title: 'Types of AI' },
  { component: AISpecializations, title: 'Specializations' },
  { component: MLTypes, title: 'ML Types' },
  { component: AICybersecurity, title: 'AI Cybersecurity' },
  { component: AICareer, title: 'Career Opportunities' },
  { component: Roadmap, title: 'Roadmap' },
  { component: BeginnerMistakes, title: 'Beginner Mistakes' },
  { component: EssentialSkills, title: 'Essential Skills' },
  { component: FinalMessage, title: 'Final Message' },
  { component: AboutInstructor, title: 'About Instructor' }
]

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const CurrentComponent = slides[currentSlide].component

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="h-screen bg-background overflow-hidden flex flex-col">
      {/* Slide Container */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-background to-secondary">
        <CurrentComponent />
      </div>

      {/* Controls */}
      <div className="bg-white border-t border-border px-6 py-4 flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          className="h-10 w-10 rounded-full"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">
            {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-1">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-primary w-8'
                    : 'bg-border w-2 hover:bg-muted-foreground'
                }`}
              />
            ))}
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          className="h-10 w-10 rounded-full"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
