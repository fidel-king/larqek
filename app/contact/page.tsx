import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatWidget } from "@/components/chat/chat-widget"
import { Section } from "@/components/ui/section"
import { ContactForm } from "@/components/contact/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Building2
} from "lucide-react"

export const metadata: Metadata = {
  title: "Contact - LARQEK",
  description: "Contactez le Laboratoire Régional Qualité des Eaux de Kankan. Formulaire de contact, adresse et informations pratiques.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    details: ["Kankan", "Haute Guinée", "République de Guinée"],
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: ["+224 XXX XXX XXX", "+224 XXX XXX XXX"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["contact@larqek.gov.gn", "info@larqek.gov.gn"],
  },
  {
    icon: Clock,
    title: "Horaires",
    details: ["Lundi - Vendredi", "8h00 - 17h00"],
  },
]

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Contactez-nous
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Une question, une demande d&apos;analyse ou besoin d&apos;informations ? 
                Notre équipe est à votre disposition pour vous répondre.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <Section>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Envoyez-nous un message
              </h2>
              <p className="mt-2 text-muted-foreground">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
              </p>
              
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
            
            {/* Contact Info */}
            <div className="lg:pl-8">
              <h2 className="text-2xl font-bold text-foreground">
                Informations de contact
              </h2>
              <p className="mt-2 text-muted-foreground">
                Vous pouvez également nous joindre directement par téléphone ou email.
              </p>
              
              <div className="mt-8 space-y-4">
                {contactInfo.map((info) => (
                  <Card key={info.title} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <info.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{info.title}</h3>
                          <div className="mt-1 space-y-0.5">
                            {info.details.map((detail) => (
                              <p key={detail} className="text-sm text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Map */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Notre localisation</h3>
                <Card className="border-border/50 overflow-hidden">
                  <div className="relative h-[300px] bg-muted">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126163.68854461932!2d-9.366111!3d10.3833333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe32e01f6e32a5a7%3A0x4f1234567890abcd!2sKankan%2C%20Guinea!5e0!3m2!1sen!2s!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Localisation LARQEK - Kankan, Guinée"
                      className="absolute inset-0"
                    />
                  </div>
                </Card>
              </div>
              
              {/* Ministère */}
              <Card className="mt-8 border-border/50 bg-muted/30">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Building2 className="h-8 w-8 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Ministère de tutelle
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Ministère de l&apos;Environnement, des Eaux et Forêts
                      </p>
                      <p className="text-sm text-muted-foreground">
                        République de Guinée
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  )
}
