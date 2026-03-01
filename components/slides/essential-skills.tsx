import { Globe, Brain, MessageSquare, Zap, Lightbulb } from 'lucide-react'

export function EssentialSkills() {
  const skills = [
    {
      icon: Globe,
      title: 'English Proficiency',
      description: 'Read documentation and research papers'
    },
    {
      icon: Brain,
      title: 'Logical Thinking',
      description: 'Break problems into smaller parts'
    },
    {
      icon: MessageSquare,
      title: 'Communication',
      description: 'Explain your ideas clearly'
    },
    {
      icon: Zap,
      title: 'Consistency',
      description: 'Practice regularly, build habits'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Think creatively and analytically'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Essential Skills Beyond Coding
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-accent/15 p-3 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {skill.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {skill.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Why These Matter */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20 shadow-sm mt-8">
          <h3 className="text-lg font-semibold text-primary mb-4">Why These Skills Matter</h3>
          <p className="text-foreground mb-4">
            AI is not just about coding. Success in AI requires a combination of technical and soft skills. These foundations will help you:
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">Stay motivated during challenging projects</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">Collaborate effectively with teams</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">Continuously learn and adapt</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
