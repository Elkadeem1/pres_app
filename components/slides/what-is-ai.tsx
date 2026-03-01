import { Brain } from 'lucide-react'

export function WhatIsAI() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-4xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            What is AI?
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center pt-8">
          {/* Definition */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <p className="text-2xl font-light text-foreground leading-relaxed">
                AI is the ability of machines to <span className="font-semibold text-primary">learn</span>, make <span className="font-semibold text-primary">decisions</span>, and <span className="font-semibold text-primary">improve</span> from data.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">Key Capabilities:</h3>
              <ul className="space-y-2">
                {['Pattern recognition', 'Problem solving', 'Continuous learning', 'Autonomous decision-making'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visual */}
          <div className="flex items-center justify-center">
            <div className="bg-accent/10 rounded-3xl p-12">
              <Brain className="h-32 w-32 text-primary opacity-60" strokeWidth={1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
