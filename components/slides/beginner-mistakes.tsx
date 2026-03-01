import { AlertCircle } from 'lucide-react'

export function BeginnerMistakes() {
  const mistakes = [
    'Jumping into Deep Learning too early',
    'Learning tools without understanding concepts',
    'Not building projects',
    'Copy-paste coding without understanding'
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-5xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Common Beginner Mistakes
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Mistakes List */}
        <div className="space-y-4 pt-8">
          {mistakes.map((mistake, index) => (
            <div
              key={index}
              className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <AlertCircle className="h-8 w-8 text-red-600 flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl font-semibold text-red-900">
                  {mistake}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-200 shadow-sm">
          <h3 className="text-2xl font-bold text-green-900 mb-6">Instead, Do This:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <div>
                <p className="font-semibold text-green-900 mb-1">Master the Fundamentals</p>
                <p className="text-sm text-green-700">Learn math, statistics, and basics first</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <div>
                <p className="font-semibold text-green-900 mb-1">Understand Before Building</p>
                <p className="text-sm text-green-700">Know the "why" behind every tool</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <div>
                <p className="font-semibold text-green-900 mb-1">Build Real Projects</p>
                <p className="text-sm text-green-700">Start with small, then scale up</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <div>
                <p className="font-semibold text-green-900 mb-1">Learn Through Doing</p>
                <p className="text-sm text-green-700">Code, experiment, and debug yourself</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
