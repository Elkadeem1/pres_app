import { Mail, Linkedin, Github } from 'lucide-react'

export function AboutInstructor() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary px-8">
      <div className="max-w-4xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Avatar */}
          <div className="flex justify-center">
            <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-primary to-accent/60 flex items-center justify-center">
              <div className="text-white text-6xl font-bold">
                ME
              </div>
            </div>
          </div>

          {/* Right Side - Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-5xl font-bold text-primary">
                Your Instructor
              </h2>
              <p className="text-2xl text-muted-foreground">Mahmoud Elkadeem</p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Bio</h3>
                <p className="text-foreground/80 leading-relaxed">
                  I am passionate about AI and data science, with years of experience building intelligent systems. I love sharing knowledge and helping beginners start their journey in this exciting field.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Skills & Experience</h3>
                <div className="space-y-2">
                  <p className="text-sm text-foreground/80">• Machine Learning & Deep Learning</p>
                  <p className="text-sm text-foreground/80">• Python, TensorFlow, PyTorch</p>
                  <p className="text-sm text-foreground/80">• Data Science & Analytics</p>
                  <p className="text-sm text-foreground/80">• 5+ Years Industry Experience</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Why Learn With Me?</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  I focus on making complex concepts simple and practical. Let's build amazing AI projects together!
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Mail className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Linkedin className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Github className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
