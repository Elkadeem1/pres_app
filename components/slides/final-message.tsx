import { Sparkles } from 'lucide-react'

export function FinalMessage() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 px-8">
      <div className="max-w-4xl w-full space-y-12 text-center">
        <div className="flex justify-center mb-8">
          <div className="bg-primary/20 p-8 rounded-3xl">
            <Sparkles className="h-20 w-20 text-primary" strokeWidth={1.5} />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
            AI is not magic.
          </h2>
          <p className="text-4xl md:text-5xl font-light text-foreground leading-tight">
            It is <span className="font-semibold">skill</span>, <span className="font-semibold">discipline</span>, and <span className="font-semibold">consistent effort</span>.
          </p>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-2xl p-8 border-2 border-primary shadow-sm mt-12">
          <h3 className="text-2xl font-bold text-primary mb-4">Your Next Steps</h3>
          <div className="space-y-3">
            <p className="flex items-center justify-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Start learning Python today
            </p>
            <p className="flex items-center justify-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Join online communities and forums
            </p>
            <p className="flex items-center justify-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Build projects and share them
            </p>
            <p className="flex items-center justify-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Never stop learning
            </p>
          </div>
        </div>

        <div className="pt-4">
          <p className="text-lg text-muted-foreground">
            The future of AI is being built by people like you. Let's go!
          </p>
        </div>
      </div>
    </div>
  )
}
