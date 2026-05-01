import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatWidget } from "@/components/chat/chat-widget"
import { Section, SectionHeader } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Target,
  Microscope,
  Network,
  Beaker,
  ClipboardCheck,
  TrendingUp,
  Shield,
  Leaf,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Nos Objectifs - LARQEK",
  description: "Découvrez les objectifs stratégiques du LARQEK pour la protection et le suivi de la qualité des ressources en eau de la Haute Guinée.",
}

const mainObjectives = [
  {
    icon: Microscope,
    title: "Analyse de la qualité des eaux",
    description: "Réaliser des analyses régulières et fiables de la qualité des eaux de surface et souterraines de la région.",
    details: [
      "Échantillonnage systématique des points d'eau stratégiques",
      "Analyses conformes aux normes OMS",
      "Détection précoce des contaminations",
      "Évaluation continue de la potabilité",
    ],
  },
  {
    icon: Network,
    title: "Mise en place d'un réseau de suivi",
    description: "Développer et maintenir un réseau de surveillance couvrant l'ensemble de la Haute Guinée.",
    details: [
      "Identification des points de prélèvement prioritaires",
      "Couverture des 6 préfectures de la région",
      "Coordination avec les acteurs locaux",
      "Harmonisation des protocoles de suivi",
    ],
  },
  {
    icon: Beaker,
    title: "Analyses physico-chimiques et microbiologiques",
    description: "Assurer la réalisation d'analyses complètes pour une évaluation globale de la qualité des eaux.",
    details: [
      "Mesure des paramètres physico-chimiques essentiels",
      "Détection des agents pathogènes",
      "Recherche de polluants chimiques",
      "Suivi des métaux lourds",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Propositions de mesures correctives",
    description: "Formuler des recommandations concrètes pour améliorer et protéger la qualité des ressources en eau.",
    details: [
      "Diagnostic des sources de pollution",
      "Plans d'action adaptés au contexte local",
      "Accompagnement des collectivités",
      "Sensibilisation des populations",
    ],
  },
]

const strategicGoals = [
  {
    icon: TrendingUp,
    title: "Amélioration continue",
    description: "Renforcer constamment nos capacités techniques et notre couverture territoriale.",
  },
  {
    icon: Shield,
    title: "Protection sanitaire",
    description: "Contribuer à la réduction des maladies hydriques par une surveillance efficace.",
  },
  {
    icon: Leaf,
    title: "Durabilité environnementale",
    description: "Préserver les écosystèmes aquatiques pour les générations futures.",
  },
]

const impacts = [
  { value: "6", label: "Préfectures couvertes", suffix: "" },
  { value: "50", label: "Points de surveillance", suffix: "+" },
  { value: "400", label: "Analyses annuelles", suffix: "+" },
  { value: "2M", label: "Habitants concernés", suffix: "+" },
]

export default function ObjectivesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
                <Target className="h-5 w-5" />
                <span className="text-sm font-medium">Notre vision</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Nos Objectifs
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Des objectifs clairs et ambitieux pour assurer la qualité et la durabilité 
                des ressources en eau de la Haute Guinée.
              </p>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <Section className="py-12 lg:py-16 bg-primary">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {impacts.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-primary-foreground">
                  {stat.value}{stat.suffix}
                </div>
                <div className="mt-1 text-sm text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Main Objectives */}
        <Section>
          <SectionHeader 
            title="Objectifs principaux" 
            description="Les quatre axes majeurs qui guident l'action quotidienne du LARQEK."
          />
          
          <div className="space-y-8">
            {mainObjectives.map((objective, index) => (
              <Card key={objective.title} className="border-border/50 overflow-hidden">
                <div className="grid lg:grid-cols-3">
                  <CardHeader className="lg:col-span-1 bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <objective.icon className="h-7 w-7" />
                      </div>
                      <div className="text-5xl font-bold text-primary/20">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>
                    <CardTitle className="text-xl mt-4">{objective.title}</CardTitle>
                    <CardDescription className="text-base">
                      {objective.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="lg:col-span-2 p-6 lg:p-8">
                    <h4 className="font-semibold text-foreground mb-4">Actions clés</h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {objective.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-3">
                          <div className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Strategic Goals */}
        <Section className="bg-muted/30">
          <SectionHeader 
            title="Objectifs stratégiques" 
            description="Une vision à long terme pour un impact durable sur la région."
          />
          
          <div className="grid gap-6 md:grid-cols-3">
            {strategicGoals.map((goal) => (
              <Card key={goal.title} className="border-border/50 text-center">
                <CardContent className="p-8">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground">
                    <goal.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{goal.title}</h3>
                  <p className="mt-3 text-muted-foreground">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Vision */}
        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Notre engagement pour l&apos;avenir
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Le LARQEK s&apos;engage à poursuivre et renforcer sa mission de surveillance 
              de la qualité des eaux, en contribuant activement à la protection de la santé 
              publique et de l&apos;environnement en Haute Guinée.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              À travers une collaboration étroite avec les autorités locales, les organisations 
              internationales et les communautés, nous œuvrons pour garantir un accès durable 
              à une eau de qualité pour tous.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/services">
                  Découvrir nos services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </Section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  )
}
