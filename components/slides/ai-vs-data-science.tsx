import { Zap, LineChart } from 'lucide-react'

export function AIvsDataScience() {
  const comparison = [
    {
      aspect: 'Goal',
      ai: 'Build intelligent systems',
      ds: 'Extract insights from data'
    },
    {
      aspect: 'Focus',
      ai: 'Automation & Decision-making',
      ds: 'Analysis & Visualization'
    },
    {
      aspect: 'Output',
      ai: 'Intelligent Models',
      ds: 'Insights & Reports'
    },
    {
      aspect: 'Tools',
      ai: 'TensorFlow, PyTorch',
      ds: 'Pandas, R, Tableau'
    }
  ]

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-5xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI vs Data Science
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Comparison Table */}
        <div className="pt-8">
          <div className="grid grid-cols-3 gap-0 rounded-2xl overflow-hidden border border-border shadow-sm">
            {/* Header */}
            <div className="bg-primary text-white p-6 font-semibold">Aspect</div>
            <div className="bg-accent text-white p-6 font-semibold flex items-center gap-2">
              <Zap className="h-5 w-5" />
              AI
            </div>
            <div className="bg-primary/80 text-white p-6 font-semibold flex items-center gap-2">
              <LineChart className="h-5 w-5" />
              Data Science
            </div>

            {/* Rows */}
            {comparison.map((row, index) => (
              <div key={index} className="contents">
                <div className={`p-6 font-medium text-foreground ${index % 2 ? 'bg-white' : 'bg-secondary'}`}>
                  {row.aspect}
                </div>
                <div className={`p-6 text-foreground/80 ${index % 2 ? 'bg-white' : 'bg-secondary'}`}>
                  {row.ai}
                </div>
                <div className={`p-6 text-foreground/80 ${index % 2 ? 'bg-white' : 'bg-secondary'}`}>
                  {row.ds}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <p className="text-muted-foreground">
            Both fields work together but have different objectives
          </p>
        </div>
      </div>
    </div>
  )
}
