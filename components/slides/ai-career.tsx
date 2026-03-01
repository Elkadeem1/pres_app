import { Cpu, BarChart3, Zap, Lock } from 'lucide-react'

export function AICareer() {
  const roles = [
    {
      icon: Cpu,
      title: 'AI Engineer',
      description: 'Build and deploy AI systems in production'
    },
    {
      icon: BarChart3,
      title: 'Data Scientist',
      description: 'Analyze data and create models'
    },
    {
      icon: Zap,
      title: 'ML Engineer',
      description: 'Develop and optimize machine learning models'
    },
    {
      icon: Lock,
      title: 'AI Security Specialist',
      description: 'Ensure AI systems are secure and ethical'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-6xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI Career Opportunities
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Career Roles */}
        <div className="grid md:grid-cols-2 gap-8 pt-8">
          {roles.map((role, index) => {
            const Icon = role.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-all hover:border-accent"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-accent/15 p-4 rounded-xl flex-shrink-0">
                    <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-primary mb-2">
                      {role.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {role.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Salary Info */}
        <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20 shadow-sm">
          <h3 className="text-lg font-semibold text-primary mb-4">Industry Outlook</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-3xl font-bold text-primary mb-1">$150K+</p>
              <p className="text-sm text-muted-foreground">Average salary in tech</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-1">↑ 35%</p>
              <p className="text-sm text-muted-foreground">Job growth projection</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-1">Global</p>
              <p className="text-sm text-muted-foreground">Opportunities worldwide</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-muted-foreground">
            AI skills are in high demand. Start learning today!
          </p>
        </div>
      </div>
    </div>
  )
}
