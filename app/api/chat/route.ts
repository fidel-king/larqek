import { NextResponse } from "next/server"

// FAQ database for the chatbot
const faqResponses: Record<string, string> = {
  // Services
  "services": 
    "Le LARQEK propose plusieurs services :\n\n• Suivi trimestriel de la qualité des eaux\n• Analyses physico-chimiques et microbiologiques\n• Intervention en cas de pollution\n• Création et gestion de base de données\n\nVoulez-vous en savoir plus sur l'un de ces services ?",
  
  "analyse": 
    "Pour demander une analyse, vous pouvez :\n\n1. Nous contacter par téléphone ou email\n2. Remplir le formulaire sur notre page Contact\n3. Vous rendre directement dans nos locaux à Kankan\n\nNous proposons des analyses pour les eaux de consommation, les forages, les eaux minières et les eaux de surface.",
  
  "tarif": 
    "Nos tarifs varient selon le type d'analyse demandée. Pour obtenir un devis personnalisé, veuillez nous contacter directement par email à contact@larqek.gov.gn ou par téléphone.",
  
  "délai": 
    "Les délais standards sont :\n\n• Analyses de routine : 5-7 jours ouvrables\n• Analyses complètes : 7-10 jours ouvrables\n• Interventions d'urgence : 24-48 heures\n\nCes délais peuvent varier selon la charge de travail du laboratoire.",
  
  // Location & Contact
  "horaires": 
    "Nos horaires d'ouverture sont :\n\nLundi - Vendredi : 8h00 - 17h00\n\nNous sommes fermés les week-ends et jours fériés.",
  
  "situés": 
    "Le LARQEK est situé à Kankan, capitale de la Haute Guinée, République de Guinée. Vous pouvez nous localiser sur la carte de notre page Contact.",
  
  "localisation": 
    "Le LARQEK est situé à Kankan, capitale de la Haute Guinée, République de Guinée. Vous pouvez nous localiser sur la carte de notre page Contact.",
  
  "contact": 
    "Vous pouvez nous contacter de plusieurs façons :\n\n• Email : contact@larqek.gov.gn\n• Téléphone : +224 XXX XXX XXX\n• Formulaire en ligne sur notre site\n• En personne à nos bureaux de Kankan",
  
  // About
  "larqek": 
    "Le LARQEK (Laboratoire Régional Qualité des Eaux de Kankan) est une structure étatique créée en 2015 dans le cadre du Projet GIRENS. Nous sommes rattachés au Ministère de l'Environnement et assurons le suivi de la qualité des eaux en Haute Guinée.",
  
  "mission": 
    "Notre mission principale est d'assurer le suivi régulier de la qualité des eaux de surface et souterraines de la Haute Guinée, contribuant ainsi à la protection de la santé publique et de l'environnement.",
  
  "girens": 
    "Le Projet GIRENS (Gestion Intégrée des Ressources en Eau du Bassin du Niger Supérieur) est le programme dans le cadre duquel le LARQEK a été créé en 2015. Il vise à améliorer la gestion des ressources en eau dans la région.",
  
  // Greetings
  "bonjour": 
    "Bonjour ! Comment puis-je vous aider aujourd'hui ? Vous pouvez me poser des questions sur nos services, nos horaires, ou comment nous contacter.",
  
  "salut": 
    "Bonjour ! Je suis l'assistant virtuel du LARQEK. Comment puis-je vous aider ?",
  
  "merci": 
    "Je vous en prie ! N'hésitez pas si vous avez d'autres questions. Vous pouvez aussi nous contacter directement pour des demandes spécifiques.",
  
  "aide": 
    "Je peux vous aider avec :\n\n• Informations sur nos services\n• Comment demander une analyse\n• Nos horaires et localisation\n• Comment nous contacter\n\nQue souhaitez-vous savoir ?",
}

// Keywords to match user messages to FAQ responses
const keywordMapping: Record<string, string[]> = {
  "services": ["service", "proposez", "offrez", "faites"],
  "analyse": ["analyse", "analyser", "demander", "prélèvement", "échantillon"],
  "tarif": ["tarif", "prix", "coût", "combien", "devis"],
  "délai": ["délai", "combien de temps", "durée", "attendre"],
  "horaires": ["horaire", "heure", "ouvert", "fermé", "ouverture"],
  "situés": ["situé", "adresse", "où", "localisation", "emplacement", "trouve"],
  "localisation": ["situé", "adresse", "où", "localisation", "emplacement", "trouve"],
  "contact": ["contact", "joindre", "téléphone", "email", "appeler"],
  "larqek": ["larqek", "laboratoire", "êtes-vous", "qui êtes"],
  "mission": ["mission", "objectif", "but", "rôle"],
  "girens": ["girens", "projet"],
  "bonjour": ["bonjour", "bonsoir"],
  "salut": ["salut", "hello", "hi", "coucou"],
  "merci": ["merci", "remercie"],
  "aide": ["aide", "aider", "help"],
}

function findBestResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  // Check each FAQ category
  for (const [category, keywords] of Object.entries(keywordMapping)) {
    for (const keyword of keywords) {
      if (lowerMessage.includes(keyword)) {
        return faqResponses[category]
      }
    }
  }
  
  // Default response
  return "Je ne suis pas sûr de comprendre votre question. Voici ce que je peux vous aider à trouver :\n\n• Nos services d'analyse\n• Comment nous contacter\n• Nos horaires d'ouverture\n• Notre localisation\n\nPour des questions spécifiques, n'hésitez pas à nous contacter directement."
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message requis" },
        { status: 400 }
      )
    }

    // Simulate processing delay for natural feel
    await new Promise((resolve) => setTimeout(resolve, 500))

    const response = findBestResponse(message)

    return NextResponse.json({ response }, { status: 200 })
  } catch (error) {
    console.error("[Chat API Error]", error)
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    )
  }
}
