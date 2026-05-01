import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatWidget } from "@/components/chat/chat-widget"
import { Section, SectionHeader } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Droplets, 
  FlaskConical, 
  Shield, 
  Database, 
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  Award
} from "lucide-react"

const services = [
  {
    icon: Droplets,
    title: "Suivi de la qualité des eaux",
    description: "Surveillance trimestrielle rigoureuse des ressources en eau de la région.",
  },
  {
    icon: FlaskConical,
    title: "Analyses complètes",
    description: "Analyses physico-chimiques et microbiologiques selon les normes internationales.",
  },
  {
    icon: Shield,
    title: "Intervention pollution",
    description: "Réponse rapide et expertise en cas de pollution des ressources hydriques.",
  },
  {
    icon: Database,
    title: "Base de données",
    description: "Gestion et archivage des données hydrologiques de la Haute Guinée.",
  },
]

const stats = [
  { value: "2015", label: "Année de création" },
  { value: "6+", label: "Préfectures couvertes" },
  { value: "100+", label: "Analyses par trimestre" },
  { value: "24/7", label: "Disponibilité" },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
          </div>
          
          <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
                <Droplets className="mr-2 h-4 w-4" />
                Laboratoire Régional de Haute Guinée
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                Préserver la qualité de nos{" "}
                <span className="text-primary">ressources en eau</span>
              </h1>
              
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
                Le LARQEK assure le suivi, l&apos;analyse et la protection des ressources 
                hydriques de la Haute Guinée. Notre mission : garantir une eau de qualité 
                pour les générations présentes et futures.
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
          </div>
        </section>

        {/* Stats Section */}
        <Section className="py-12 lg:py-16 bg-primary">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="mt-1 text-sm text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Mission Section */}
        <Section>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Notre mission au service de l&apos;environnement
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Créé en 2015 dans le cadre du Projet GIRENS (Gestion Intégrée des 
                Ressources en Eau du Bassin du Niger Supérieur), le LARQEK est une 
                structure étatique rattachée au Ministère de l&apos;Environnement.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Notre laboratoire joue un rôle essentiel dans la surveillance de la 
                qualité des eaux de surface et souterraines, contribuant ainsi à la 
                protection de la santé publique et de l&apos;écosystème régional.
              </p>
              
              <ul className="mt-8 space-y-3">
                {[
                  "Analyses conformes aux normes OMS",
                  "Équipe de techniciens qualifiés",
                  "Équipements de laboratoire modernes",
                  "Couverture de toute la Haute Guinée",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Button className="mt-8" asChild>
                <Link href="/a-propos">
                  En savoir plus
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-border/50 bg-gradient-to-br from-card to-secondary/20">
                <CardHeader>
                  <Building2 className="h-10 w-10 text-primary" />
                  <CardTitle className="text-lg">Structure étatique</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Institution publique rattachée au Ministère de l&apos;Environnement
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card className="border-border/50 bg-gradient-to-br from-card to-secondary/20">
                <CardHeader>
                  <Users className="h-10 w-10 text-primary" />
                  <CardTitle className="text-lg">Équipe experte</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Techniciens et ingénieurs spécialisés en analyse des eaux
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card className="border-border/50 bg-gradient-to-br from-card to-secondary/20 sm:col-span-2">
                <CardHeader>
                  <Award className="h-10 w-10 text-primary" />
                  <CardTitle className="text-lg">Projet GIRENS</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Partie intégrante du programme de Gestion Intégrée des Ressources 
                    en Eau du Bassin du Niger Supérieur
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Services Preview */}
        <Section className="bg-muted/30">
          <SectionHeader 
            title="Nos services" 
            description="Le LARQEK offre une gamme complète de services d'analyse et de suivi de la qualité des eaux pour répondre aux besoins des collectivités, entreprises et particuliers."
          />
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="group border-border/50 transition-all hover:border-primary/30 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/services">
                Voir tous nos services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Section>

        {/* CTA Section */}
        <Section>
          <Card className="border-0 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <CardContent className="p-8 lg:p-12">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-bold sm:text-3xl text-balance">
                  Besoin d&apos;une analyse de qualité d&apos;eau ?
                </h2>
                <p className="mt-4 text-primary-foreground/90">
                  Que vous soyez une collectivité, une entreprise minière ou un particulier, 
                  notre équipe est à votre disposition pour répondre à vos besoins en analyse 
                  et suivi de la qualité des eaux.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/contact">
                      Demander un devis
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                    <Link href="/a-propos">
                      En savoir plus
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  )
}
