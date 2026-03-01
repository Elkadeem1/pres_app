import { MessageSquare, Eye, Zap, Wand2 } from 'lucide-react'

export function AISpecializations() {
  const specializations = [
    {
      icon: MessageSquare,
      title: 'Natural Language Processing',
      description: 'Understanding and generating human language'
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'Teaching computers to see and understand images'
    },
    {
      icon: Zap,
      title: 'Robotics',
      description: 'Building intelligent physical systems'
    },
    {
      icon: Wand2,
      title: 'Generative AI',
      description: 'Creating new content, images, and text'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI Specializations
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Specializations Grid */}
        <div className="grid md:grid-cols-2 gap-8 pt-8">
          {specializations.map((spec, index) => {
            const Icon = spec.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-accent/15 p-4 rounded-xl flex-shrink-0">
                    <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      {spec.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {spec.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Examples */}
        <div className="grid md:grid-cols-4 gap-4 pt-8">
          <div className="bg-secondary rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-muted-foreground mb-1">NLP</p>
            <p className="text-sm font-semibold text-foreground">ChatGPT</p>
          </div>
          <div className="bg-secondary rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-muted-foreground mb-1">Vision</p>
            <p className="text-sm font-semibold text-foreground">Image Recognition</p>
          </div>
          <div className="bg-secondary rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-muted-foreground mb-1">Robotics</p>
            <p className="text-sm font-semibold text-foreground">Autonomous Cars</p>
          </div>
          <div className="bg-secondary rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-muted-foreground mb-1">Generative</p>
            <p className="text-sm font-semibold text-foreground">DALL-E</p>
          </div>
        </div>
      </div>
    </div>
  )
}
