export function AIvsMlvsDl() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-4xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            AI vs Machine Learning vs Deep Learning
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Nested Circles Diagram */}
        <div className="flex justify-center pt-8">
          <div className="relative w-96 h-96">
            {/* AI Circle */}
            <div className="absolute inset-0 border-4 border-primary/40 rounded-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-lg font-semibold text-primary/80">Artificial Intelligence</p>
                <p className="text-sm text-muted-foreground">Intelligent Systems</p>
              </div>
            </div>

            {/* ML Circle */}
            <div className="absolute inset-12 border-4 border-accent/60 rounded-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-lg font-semibold text-accent">Machine Learning</p>
                <p className="text-sm text-muted-foreground">Learning from Data</p>
              </div>
            </div>

            {/* DL Circle */}
            <div className="absolute inset-24 border-4 border-primary rounded-full flex items-center justify-center bg-primary/5">
              <div className="text-center">
                <p className="text-lg font-semibold text-primary">Deep Learning</p>
                <p className="text-sm text-muted-foreground">Neural Networks</p>
              </div>
            </div>
          </div>
        </div>

        {/* Descriptions */}
        <div className="grid md:grid-cols-3 gap-6 pt-8">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-semibold text-primary mb-2">AI</h3>
            <p className="text-sm text-muted-foreground">
              Broad field of creating intelligent systems
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-semibold text-accent mb-2">ML</h3>
            <p className="text-sm text-muted-foreground">
              Subset using algorithms that learn from data
            </p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 border border-primary shadow-sm">
            <h3 className="font-semibold text-primary mb-2">DL</h3>
            <p className="text-sm text-muted-foreground">
              Subset using neural networks with layers
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
