import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatWidget } from "@/components/chat/chat-widget"
import { Section, SectionHeader } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Building2, 
  Target, 
  Users, 
  MapPin, 
  Calendar,
  Award,
  Microscope,
  Globe
} from "lucide-react"

export const metadata: Metadata = {
  title: "Qui sommes-nous - LARQEK",
  description: "Découvrez le Laboratoire Régional Qualité des Eaux de Kankan, son histoire, sa mission et son équipe dédiée à la protection des ressources hydriques.",
}

const timeline = [
  {
    year: "2015",
    title: "Création du LARQEK",
    description: "Établissement du laboratoire dans le cadre du Projet GIRENS pour la gestion intégrée des ressources en eau.",
  },
  {
    year: "2016",
    title: "Démarrage des activités",
    description: "Début des premières campagnes d'analyse et mise en place du réseau de surveillance.",
  },
  {
    year: "2018",
    title: "Extension de la couverture",
    description: "Élargissement du réseau de surveillance à l'ensemble des préfectures de Haute Guinée.",
  },
  {
    year: "2020",
    title: "Modernisation",
    description: "Acquisition de nouveaux équipements et renforcement des capacités techniques.",
  },
]

const values = [
  {
    icon: Target,
    title: "Excellence scientifique",
    description: "Nous appliquons des protocoles rigoureux conformes aux normes internationales pour garantir la fiabilité de nos analyses.",
  },
  {
    icon: Users,
    title: "Service public",
    description: "En tant qu'institution étatique, nous œuvrons pour le bien commun et la protection de la santé publique.",
  },
  {
    icon: Globe,
    title: "Protection environnementale",
    description: "Notre action contribue à la préservation des écosystèmes aquatiques de la région.",
  },
  {
    icon: Award,
    title: "Transparence",
    description: "Nous communiquons de manière claire et accessible sur l'état des ressources en eau.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Qui sommes-nous
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Une institution publique dédiée à la surveillance et la protection 
                des ressources en eau de la Haute Guinée.
              </p>
            </div>
          </div>
        </section>

        {/* Présentation */}
        <Section>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Le LARQEK en bref
              </h2>
              
              <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Le <strong className="text-foreground">Laboratoire Régional Qualité des Eaux de Kankan</strong> (LARQEK) 
                  est une structure étatique créée en 2015 dans le cadre du <strong className="text-foreground">Projet GIRENS</strong> 
                  (Gestion Intégrée des Ressources en Eau du Bassin du Niger Supérieur).
                </p>
                
                <p>
                  Rattaché au Ministère de l&apos;Environnement, des Eaux et Forêts de la République de Guinée, 
                  le LARQEK a pour mission principale d&apos;assurer le suivi régulier de la qualité des eaux 
                  de surface et souterraines dans la région de Haute Guinée.
                </p>
                
                <p>
                  Notre laboratoire dispose d&apos;équipements modernes permettant de réaliser des analyses 
                  physico-chimiques et microbiologiques conformes aux normes établies par l&apos;Organisation 
                  Mondiale de la Santé (OMS) et les standards internationaux.
                </p>
                
                <p>
                  Implanté à Kankan, deuxième ville de Guinée et capitale de la Haute Guinée, le LARQEK 
                  couvre un territoire stratégique comprenant les bassins versants du Niger supérieur, 
                  essentiels pour l&apos;approvisionnement en eau de millions d&apos;habitants.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Structure de rattachement</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Ministère de l&apos;Environnement, des Eaux et Forêts de la République de Guinée
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Zone de couverture</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Région administrative de Haute Guinée (Kankan, Siguiri, Mandiana, Kérouané, Kouroussa, Dabola)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Projet fondateur</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        GIRENS - Gestion Intégrée des Ressources en Eau du Bassin du Niger Supérieur
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Microscope className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Capacités techniques</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Analyses physico-chimiques et microbiologiques selon les normes OMS
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Timeline */}
        <Section className="bg-muted/30">
          <SectionHeader 
            title="Notre parcours" 
            description="Depuis sa création en 2015, le LARQEK n'a cessé de renforcer ses capacités pour mieux servir la population."
          />
          
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={item.year} className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`hidden md:block md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div className="text-4xl font-bold text-primary">{item.year}</div>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-muted-foreground">{item.description}</p>
                  </div>
                  
                  <div className="absolute left-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground md:left-1/2 md:-translate-x-1/2">
                    <div className="h-3 w-3 rounded-full bg-primary-foreground" />
                  </div>
                  
                  <div className="ml-16 md:hidden">
                    <div className="text-2xl font-bold text-primary">{item.year}</div>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Values */}
        <Section>
          <SectionHeader 
            title="Nos valeurs" 
            description="Les principes qui guident notre action au quotidien."
          />
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  )
}
