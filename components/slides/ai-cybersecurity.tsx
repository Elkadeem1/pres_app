import { Shield, AlertTriangle, Bug } from 'lucide-react'

export function AICybersecurity() {
  const applications = [
    {
      icon: Shield,
      title: 'Intrusion Detection',
      description: 'Identify unauthorized access attempts in real-time'
    },
    {
      icon: AlertTriangle,
      title: 'Fraud Detection',
      description: 'Detect suspicious transactions and patterns'
    },
    {
      icon: Bug,
      title: 'Malware Analysis',
      description: 'Identify and classify malicious software automatically'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-5xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI in Cybersecurity
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Applications */}
        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {applications.map((app, index) => {
            const Icon = app.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-accent/15 p-4 rounded-xl w-fit mb-4">
                  <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {app.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {app.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Benefits */}
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20 shadow-sm">
          <h3 className="text-2xl font-bold text-primary mb-6">Benefits of AI in Security</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                ✓
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Faster Detection</p>
                <p className="text-sm text-muted-foreground">Real-time threat identification</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                ✓
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Reduced False Alarms</p>
                <p className="text-sm text-muted-foreground">Better accuracy in threat detection</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                ✓
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Adaptive Learning</p>
                <p className="text-sm text-muted-foreground">Models improve over time</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                ✓
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">24/7 Monitoring</p>
                <p className="text-sm text-muted-foreground">Continuous protection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
