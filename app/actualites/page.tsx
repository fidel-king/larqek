import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatWidget } from "@/components/chat/chat-widget"
import { Section, SectionHeader } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar,
  ArrowRight,
  Clock,
  User
} from "lucide-react"

export const metadata: Metadata = {
  title: "Actualités - LARQEK",
  description: "Découvrez les dernières actualités, événements et publications du Laboratoire Régional Qualité des Eaux de Kankan.",
}

// Mock data for news - this would typically come from a CMS or database
const newsArticles = [
  {
    id: 1,
    title: "Campagne de surveillance trimestrielle - T1 2026",
    excerpt: "Le LARQEK a lancé sa campagne de surveillance trimestrielle des points d'eau stratégiques de la Haute Guinée. Cette campagne couvre les 6 préfectures de la région.",
    date: "15 janvier 2026",
    category: "Activités",
    author: "Direction LARQEK",
    readTime: "3 min",
    featured: true,
  },
  {
    id: 2,
    title: "Formation des techniciens aux nouvelles normes d'analyse",
    excerpt: "Une session de formation intensive a été organisée pour renforcer les capacités de notre équipe technique sur les dernières normes internationales d'analyse des eaux.",
    date: "8 janvier 2026",
    category: "Formation",
    author: "Service Technique",
    readTime: "4 min",
    featured: false,
  },
  {
    id: 3,
    title: "Partenariat renforcé avec le Ministère de l'Environnement",
    excerpt: "Le LARQEK et le Ministère de l'Environnement ont signé un accord de coopération pour améliorer la surveillance des ressources en eau dans le contexte du changement climatique.",
    date: "22 décembre 2025",
    category: "Partenariat",
    author: "Direction LARQEK",
    readTime: "5 min",
    featured: false,
  },
  {
    id: 4,
    title: "Rapport annuel 2025 : Bilan positif pour la qualité des eaux",
    excerpt: "Le rapport annuel 2025 du LARQEK révèle une amélioration globale de la qualité des eaux de surface dans la région, malgré quelques points de vigilance identifiés.",
    date: "15 décembre 2025",
    category: "Rapports",
    author: "Service Analyse",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 5,
    title: "Acquisition de nouveaux équipements de laboratoire",
    excerpt: "Grâce au soutien du Projet GIRENS, le LARQEK s'est doté de nouveaux équipements permettant d'élargir la gamme d'analyses proposées.",
    date: "1 décembre 2025",
    category: "Équipements",
    author: "Direction LARQEK",
    readTime: "3 min",
    featured: false,
  },
  {
    id: 6,
    title: "Journée mondiale de l'eau : Le LARQEK sensibilise les communautés",
    excerpt: "À l'occasion de la Journée mondiale de l'eau, le LARQEK a organisé des sessions de sensibilisation dans plusieurs villages de la région de Kankan.",
    date: "22 mars 2025",
    category: "Événements",
    author: "Service Communication",
    readTime: "4 min",
    featured: false,
  },
]

const categories = [
  { name: "Tous", count: newsArticles.length },
  { name: "Activités", count: 1 },
  { name: "Formation", count: 1 },
  { name: "Rapports", count: 1 },
  { name: "Partenariat", count: 1 },
  { name: "Événements", count: 1 },
]

export default function NewsPage() {
  const featuredArticles = newsArticles.filter((a) => a.featured)
  const regularArticles = newsArticles.filter((a) => !a.featured)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Actualités
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Restez informé des dernières activités, événements et publications du LARQEK.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <Section className="py-8 border-b border-border">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={category.name === "Tous" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category.name}
                <span className="ml-2 text-xs opacity-70">({category.count})</span>
              </Button>
            ))}
          </div>
        </Section>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <Section>
            <SectionHeader 
              title="À la une" 
              centered={false}
            />
            
            <div className="grid gap-6 lg:grid-cols-2">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="group border-border/50 overflow-hidden hover:border-primary/30 transition-all">
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20" />
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base line-clamp-2">
                      {article.excerpt}
                    </CardDescription>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {article.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary">
                        Lire la suite
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>
        )}

        {/* Regular Articles */}
        <Section className="bg-muted/30">
          <SectionHeader 
            title="Toutes les actualités" 
            centered={false}
          />
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularArticles.map((article) => (
              <Card key={article.id} className="group border-border/50 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {article.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3">
                    {article.excerpt}
                  </CardDescription>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Charger plus d&apos;articles
            </Button>
          </div>
        </Section>

        {/* Newsletter CTA */}
        <Section>
          <Card className="border-0 bg-gradient-to-r from-primary to-primary/80">
            <CardContent className="p-8 lg:p-12">
              <div className="mx-auto max-w-2xl text-center text-primary-foreground">
                <h2 className="text-2xl font-bold sm:text-3xl text-balance">
                  Restez informé
                </h2>
                <p className="mt-4 text-primary-foreground/90">
                  Abonnez-vous à notre newsletter pour recevoir les dernières actualités 
                  et rapports du LARQEK directement dans votre boîte mail.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/contact">
                      Nous contacter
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
