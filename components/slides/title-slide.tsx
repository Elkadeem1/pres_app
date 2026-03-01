import { Brain } from 'lucide-react'

export function TitleSlide() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background px-8">
      <div className="max-w-4xl w-full space-y-12 text-center">
        {/* Neural Network Background Element */}
        <div className="absolute inset-0 opacity-5">
          <svg
            className="w-full h-full"
            viewBox="0 0 400 400"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="80" cy="80" r="8" fill="currentColor" />
            <circle cx="320" cy="80" r="8" fill="currentColor" />
            <circle cx="200" cy="320" r="8" fill="currentColor" />
            <circle cx="80" cy="200" r="6" fill="currentColor" />
            <circle cx="320" cy="200" r="6" fill="currentColor" />
            <line x1="80" y1="80" x2="320" y2="80" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="80" x2="200" y2="320" stroke="currentColor" strokeWidth="1" />
            <line x1="320" y1="80" x2="200" y2="320" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="200" x2="200" y2="320" stroke="currentColor" strokeWidth="1" />
            <line x1="320" y1="200" x2="200" y2="320" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        {/* Icon */}
        <div className="flex justify-center">
          <div className="bg-accent/20 p-6 rounded-2xl">
            <Brain className="h-16 w-16 text-primary" strokeWidth={1.5} />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-primary leading-tight">
            AI & Data Science
          </h1>
          <p className="text-4xl font-light text-muted-foreground">
            Where the Future Begins
          </p>
        </div>

        {/* Subtitle */}
        <div className="space-y-2">
          <p className="text-xl text-foreground/70">
            A Beginner-Friendly Workshop
          </p>
        </div>

        {/* Presenter Info */}
        <div className="pt-8 space-y-1">
          <p className="text-sm font-medium text-muted-foreground">Presented by</p>
          <p className="text-lg font-semibold text-primary">Mahmoud Elkadeem</p>
        </div>
      </div>
    </div>
  )
}
