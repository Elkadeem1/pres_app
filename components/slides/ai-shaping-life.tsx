import { Smartphone, Shield, TrendingUp } from 'lucide-react'

export function AIShapingLife() {
  const examples = [
    {
      icon: Smartphone,
      title: 'Recommendation Systems',
      description: 'Netflix, Spotify, Amazon'
    },
    {
      icon: Shield,
      title: 'Face Recognition',
      description: 'Phone unlocking, Security'
    },
    {
      icon: TrendingUp,
      title: 'Fraud Detection',
      description: 'Banking, Credit Cards'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI is Already Shaping Your Life
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {examples.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:border-accent transition-colors"
              >
                <div className="mb-4">
                  <div className="bg-accent/15 p-4 rounded-xl w-fit">
                    <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center pt-4">
          <p className="text-lg text-muted-foreground font-light">
            AI is everywhere. Let's understand how it works.
          </p>
        </div>
      </div>
    </div>
  )
}
