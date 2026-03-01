import { Mail, CheckCircle, XCircle } from 'lucide-react'

export function UseCaseSpam() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-5xl w-full space-y-12">
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-primary">
            Use Case: Spam Email Detection
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </div>

        {/* Use Case Diagram */}
        <div className="grid md:grid-cols-3 gap-8 items-center pt-8">
          {/* Input */}
          <div className="flex flex-col items-center gap-4">
            <div className="bg-white rounded-2xl p-8 border-2 border-primary shadow-sm w-full">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Mail className="h-8 w-8 text-primary" />
                <span className="font-semibold text-primary">Email</span>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Raw email message
              </p>
            </div>
            <p className="text-sm font-medium text-foreground">INPUT</p>
          </div>

          {/* Model */}
          <div className="flex flex-col items-center gap-4">
            <div className="bg-accent/20 rounded-2xl p-8 border-2 border-accent shadow-sm w-full">
              <div className="text-center">
                <p className="text-2xl font-bold text-accent mb-2">AI</p>
                <p className="text-sm text-muted-foreground">
                  Spam Detection Model
                </p>
              </div>
            </div>
            <p className="text-sm font-medium text-foreground">PROCESS</p>
          </div>

          {/* Output */}
          <div className="flex flex-col gap-3">
            <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <span className="font-semibold text-green-700">Legitimate</span>
              </div>
              <p className="text-xs text-green-600">Normal email</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="h-6 w-6 text-red-600" />
                <span className="font-semibold text-red-700">Spam</span>
              </div>
              <p className="text-xs text-red-600">Phishing/Malicious</p>
            </div>
            <p className="text-sm font-medium text-foreground mt-2">OUTPUT</p>
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-2xl p-8 border border-border shadow-sm mt-12">
          <h3 className="text-xl font-semibold text-primary mb-4">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Analyze</p>
              <p className="text-sm text-muted-foreground">Text patterns & sender info</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Compare</p>
              <p className="text-sm text-muted-foreground">Against known spam patterns</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Decide</p>
              <p className="text-sm text-muted-foreground">Filter or deliver email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
