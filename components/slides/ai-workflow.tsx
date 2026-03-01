import { AlertCircle, Database, Settings, BarChart3, Zap, GitBranch } from 'lucide-react'

export function AIWorkflow() {
  const steps = [
    { icon: AlertCircle, label: 'Problem' },
    { icon: Database, label: 'Data' },
    { icon: Settings, label: 'Cleaning' },
    { icon: Zap, label: 'Model' },
    { icon: BarChart3, label: 'Training' },
    { icon: GitBranch, label: 'Evaluation' },
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI Development Workflow
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Workflow */}
        <div className="pt-8">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex items-center flex-shrink-0">
                  {/* Step Circle */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-white rounded-2xl p-6 border-2 border-primary shadow-sm hover:border-accent transition-colors">
                      <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center whitespace-nowrap">
                      {step.label}
                    </p>
                  </div>

                  {/* Arrow */}
                  {index < steps.length - 1 && (
                    <div className="mx-4 flex-shrink-0">
                      <div className="h-1 w-8 bg-accent rounded-full" />
                      <div className="text-accent ml-2 text-2xl">›</div>
                    </div>
                  )}

                  {/* Final arrow to Deployment */}
                  {index === steps.length - 1 && (
                    <div className="mx-4 flex-shrink-0">
                      <div className="h-1 w-8 bg-accent rounded-full" />
                      <div className="text-accent ml-2 text-2xl">›</div>
                    </div>
                  )}
                </div>
              )
            })}

            {/* Deployment */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="bg-primary rounded-2xl p-6 text-white shadow-sm">
                <Zap className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-semibold text-foreground whitespace-nowrap">
                Deploy
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="grid md:grid-cols-3 gap-6 pt-12">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-semibold text-primary mb-2">Data Phase</h3>
            <p className="text-sm text-muted-foreground">
              Collect, clean, and prepare data for model training
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-semibold text-accent mb-2">Model Phase</h3>
            <p className="text-sm text-muted-foreground">
              Design and train your AI model on prepared data
            </p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 border border-primary shadow-sm">
            <h3 className="font-semibold text-primary mb-2">Deployment</h3>
            <p className="text-sm text-muted-foreground">
              Deploy model for real-world predictions
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
