import { Card, CardContent } from "@/components/ui/card"
import { Code, Smartphone, Palette } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          À <span className="text-primary">Propos</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Développeur front-end passionné par l'innovation</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Je crée des interfaces utilisateur modernes et performantes. Mon approche combine créativité technique et expérience utilisateur optimale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-card border-border hover:border-primary transition-colors">
              <CardContent className="p-6 text-center">
                <Code className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Développement Web</h4>
                <p className="text-sm text-muted-foreground">
                  Applications web modernes avec React, Next.js, JavaScript et TypeScript
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary transition-colors">
              <CardContent className="p-6 text-center">
                <Smartphone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Web Mobile</h4>
                <p className="text-sm text-muted-foreground">Applications web mobiles cross-platform avec React Native</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary transition-colors">
              <CardContent className="p-6 text-center">
                <Palette className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold mb-2">UI/UX Design</h4>
                <p className="text-sm text-muted-foreground">Conception d'interfaces utilisateur avec Figma</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
