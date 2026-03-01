import { Code2, Calculator, Database, BookOpen, Github } from 'lucide-react'

export function Roadmap() {
  const steps = [
    {
      icon: Code2,
      step: '1',
      title: 'Learn Python',
      description: 'Master Python programming basics'
    },
    {
      icon: Calculator,
      step: '2',
      title: 'Math Basics',
      description: 'Linear algebra, calculus, statistics'
    },
    {
      icon: Database,
      step: '3',
      title: 'Machine Learning',
      description: 'Core ML algorithms and concepts'
    },
    {
      icon: BookOpen,
      step: '4',
      title: 'Build Projects',
      description: 'Apply knowledge to real problems'
    },
    {
      icon: Github,
      step: '5',
      title: 'Publish on GitHub',
      description: 'Showcase your work and build portfolio'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-4xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Your AI Learning Roadmap
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Vertical Roadmap */}
        <div className="pt-8 space-y-6">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="flex gap-6 items-start">
                {/* Left Side - Step Number and Icon */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl mb-2 shadow-sm">
                    {item.step}
                  </div>
                  <div className="bg-accent/40 p-2 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-12 bg-gradient-to-b from-accent to-transparent my-2" />
                  )}
                </div>

                {/* Right Side - Content */}
                <div className="bg-white rounded-2xl p-6 border border-border shadow-sm flex-1 mt-1">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Timeline Estimate */}
        <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6 border border-accent/20 mt-8">
          <p className="text-center">
            <span className="font-semibold text-primary">Timeline:</span>
            <span className="text-muted-foreground ml-2">6-12 months of consistent learning</span>
          </p>
        </div>
      </div>
    </div>
  )
}
