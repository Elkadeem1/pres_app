import { BookOpen, Grid3x3, Lightbulb } from 'lucide-react'

export function MLTypes() {
  const types = [
    {
      icon: BookOpen,
      name: 'Supervised Learning',
      features: ['Learning from labeled data', 'Predicting outcomes', 'Classification & Regression'],
      color: 'border-blue-300 bg-blue-50'
    },
    {
      icon: Grid3x3,
      name: 'Unsupervised Learning',
      features: ['Learning from unlabeled data', 'Finding patterns', 'Clustering & Grouping'],
      color: 'border-purple-300 bg-purple-50'
    },
    {
      icon: Lightbulb,
      name: 'Reinforcement Learning',
      features: ['Learning through rewards', 'Trial and error', 'Game playing, Robotics'],
      color: 'border-orange-300 bg-orange-50'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Machine Learning Types
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* ML Types */}
        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {types.map((type, index) => {
            const Icon = type.icon
            return (
              <div
                key={index}
                className={`rounded-2xl p-8 border-2 shadow-sm ${type.color}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-8 w-8 text-primary flex-shrink-0" strokeWidth={1.5} />
                  <h3 className="text-xl font-bold text-foreground">
                    {type.name}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {type.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Comparison */}
        <div className="bg-white rounded-2xl p-8 border border-border shadow-sm mt-12">
          <h3 className="text-lg font-semibold text-primary mb-4">Quick Comparison</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2 pb-4 border-r border-border">
              <p className="font-semibold text-foreground text-sm">Supervised</p>
              <p className="text-xs text-muted-foreground">Need: Labeled training data</p>
            </div>
            <div className="space-y-2 pb-4 border-r border-border">
              <p className="font-semibold text-foreground text-sm">Unsupervised</p>
              <p className="text-xs text-muted-foreground">Need: Raw data only</p>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-foreground text-sm">Reinforcement</p>
              <p className="text-xs text-muted-foreground">Need: Reward signals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
