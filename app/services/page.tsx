import { Metadata } from "next"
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
  Clock,
  FileText,
  Beaker,
  Activity,
  Thermometer,
  Bug
} from "lucide-react"

export const metadata: Metadata = {
  title: "Nos Services - LARQEK",
  description: "Découvrez les services d'analyse et de suivi de la qualité des eaux proposés par le LARQEK : analyses physico-chimiques, microbiologiques, intervention pollution.",
}

const mainServices = [
  {
    id: "suivi",
    icon: Droplets,
    title: "Suivi trimestriel de la qualité des eaux",
    description: "Programme de surveillance régulier des ressources en eau de la Haute Guinée",
    details: [
      "Campagnes d'échantillonnage trimestrielles",
      "Surveillance des eaux de surface (rivières, fleuves)",
      "Surveillance des eaux souterraines (forages, puits)",
      "Rapports périodiques détaillés",
      "Alertes en cas d'anomalie détectée",
    ],
    color: "bg-chart-1",
  },
  {
    id: "analyse",
    icon: FlaskConical,
    title: "Analyses des eaux",
    description: "Services d'analyse complète pour différents types d'eaux et secteurs d'activité",
    details: [
      "Eaux de consommation humaine",
      "Eaux d'exploitation minière",
      "Eaux de forages et puits",
      "Eaux de surface et cours d'eau",
      "Eaux usées et effluents industriels",
    ],
    color: "bg-chart-2",
  },
  {
    id: "pollution",
    icon: Shield,
    title: "Intervention en cas de pollution",
    description: "Expertise et réponse rapide face aux situations de pollution des ressources hydriques",
    details: [
      "Intervention d'urgence 24h/24",
      "Diagnostic rapide de la contamination",
      "Identification des sources de pollution",
      "Recommandations de mesures correctives",
      "Suivi post-incident",
    ],
    color: "bg-chart-3",
  },
  {
    id: "donnees",
    icon: Database,
    title: "Création et gestion de base de données",
    description: "Archivage et gestion des données hydrologiques de la région",
    details: [
      "Centralisation des données d'analyse",
      "Historique des mesures de qualité",
      "Cartographie des points de prélèvement",
      "Statistiques et tendances",
      "Données accessibles aux partenaires",
    ],
    color: "bg-chart-4",
  },
]

const analysisTypes = [
  {
    icon: Thermometer,
    title: "Analyses physico-chimiques",
    parameters: ["pH", "Température", "Conductivité", "Turbidité", "Oxygène dissous", "Matières en suspension", "Nitrates", "Phosphates", "Métaux lourds"],
  },
  {
    icon: Bug,
    title: "Analyses microbiologiques",
    parameters: ["Coliformes totaux", "Coliformes fécaux", "Escherichia coli", "Entérocoques", "Streptocoques fécaux", "Germes pathogènes"],
  },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Nos Services
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Une gamme complète de services d&apos;analyse et de surveillance pour 
                garantir la qualité des ressources en eau de la Haute Guinée.
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <Section>
          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid gap-8 lg:grid-cols-2 lg:gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${service.color} text-primary-foreground mb-4`}>
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Card className={`border-border/50 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">Délai de traitement</span>
                    </div>
                    <p className="text-3xl font-bold text-primary">
                      {service.id === "pollution" ? "24-48h" : "5-7 jours"}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {service.id === "pollution" ? "Intervention d'urgence" : "Résultats d'analyse standard"}
                    </p>
                    
                    <div className="mt-8 flex items-center gap-4">
                      <FileText className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">Livrable</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Rapport d&apos;analyse détaillé avec interprétation des résultats et recommandations
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </Section>

        {/* Analysis Types */}
        <Section className="bg-muted/30">
          <SectionHeader 
            title="Types d'analyses" 
            description="Nos laboratoires sont équipés pour réaliser une large gamme d'analyses conformes aux normes internationales."
          />
          
          <div className="grid gap-8 md:grid-cols-2">
            {analysisTypes.map((type) => (
              <Card key={type.title} className="border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <type.icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{type.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {type.parameters.map((param) => (
                      <span
                        key={param}
                        className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                      >
                        {param}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Process */}
        <Section>
          <SectionHeader 
            title="Notre processus" 
            description="Un accompagnement complet de la demande à la remise du rapport final."
          />
          
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { step: "1", title: "Demande", desc: "Contactez-nous pour exprimer votre besoin" },
              { step: "2", title: "Prélèvement", desc: "Échantillonnage sur site ou réception des échantillons" },
              { step: "3", title: "Analyse", desc: "Traitement en laboratoire selon les protocoles" },
              { step: "4", title: "Rapport", desc: "Remise des résultats avec interprétation" },
            ].map((item) => (
              <Card key={item.step} className="border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section className="bg-primary">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl text-balance">
              Besoin d&apos;une analyse ?
            </h2>
            <p className="mt-4 text-primary-foreground/90">
              Contactez notre équipe pour discuter de vos besoins et obtenir un devis personnalisé.
            </p>
            <Button size="lg" variant="secondary" className="mt-8" asChild>
              <Link href="/contact">
                Demander un devis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  )
}
