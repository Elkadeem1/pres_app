import { Cpu, Brain, Zap } from 'lucide-react'

export function TypesOfAI() {
  const types = [
    {
      icon: Cpu,
      name: 'Narrow AI',
      description: 'Designed for specific tasks (current AI)',
      color: 'bg-blue-50 border-blue-300'
    },
    {
      icon: Brain,
      name: 'General AI',
      description: 'Can learn any intellectual task (theoretical)',
      color: 'bg-purple-50 border-purple-300'
    },
    {
      icon: Zap,
      name: 'Super AI',
      description: 'Surpasses human intelligence (future)',
      color: 'bg-orange-50 border-orange-300'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-5xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Types of AI
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Types Grid */}
        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {types.map((type, index) => {
            const Icon = type.icon
            return (
              <div
                key={index}
                className={`rounded-2xl p-8 border-2 shadow-sm transition-all hover:shadow-md ${type.color}`}
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-white rounded-xl p-4">
                    <Icon className="h-12 w-12 text-primary" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground text-center mb-2">
                  {type.name}
                </h3>
                <p className="text-center text-muted-foreground text-sm">
                  {type.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl p-8 border border-border shadow-sm mt-12">
          <h3 className="text-lg font-semibold text-primary mb-6">Timeline</h3>
          <div className="relative">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="font-semibold text-foreground text-lg">Now</p>
                <p className="text-muted-foreground text-sm">Narrow AI in production</p>
              </div>
              <div className="h-2 w-16 bg-accent rounded-full" />
              <div className="flex-1">
                <p className="font-semibold text-foreground text-lg">Future</p>
                <p className="text-muted-foreground text-sm">General & Super AI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
