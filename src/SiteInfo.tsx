import React from 'react';

export const pages = {
  'fiche-google-business': 'Fiche Google Business dans le Haut-Rhin',
  'creation-site-internet': 'Création de sites internet dans le Haut-Rhin',
  'creation-site-internet-thann': 'Création de sites internet à Thann',
  'creation-site-internet-saint-amarin': 'Création de sites internet à Saint-Amarin',
  'depannage-informatique': 'Dépannage informatique dans la vallée de la Thur',
  'identite-visuelle': 'Logo et identité visuelle dans le Haut-Rhin',
  tarifs: 'Tarifs de création de site internet',
  realisations: 'Réalisations web en Alsace',
};

export function PageLinks() {
  return (
    <nav aria-label="Prestations et projets" className="max-w-6xl mx-auto px-6 py-12 grid sm:grid-cols-2 gap-4 text-slate-300">
      {Object.entries(pages).map(([slug, title]) =>
        <a key={slug} href={`/${slug}/`} className="hover:text-sun-400">{title}</a>
      )}
    </nav>
  );
}

const questions = [
  ['Quand mon site sera-t-il en ligne ?', 'Prévoyez généralement 3 à 4 semaines après validation du devis, versement de l’acompte et réception des contenus. Le délai prévisionnel figure sur votre devis et dépend aussi de vos retours.'],
  ['Quels frais prévoir après la mise en ligne ?', 'Les packs Vitrine et Signature comprennent l’hébergement et la mise en ligne. Vérifiez sur votre devis la durée incluse, le renouvellement, le nom de domaine et les éventuelles licences. Les frais de services tiers sont précisés avant engagement.'],
  ['Qui s’occupe de la maintenance ?', 'Je peux assurer le suivi du site. Les interventions et la maintenance récurrente sont à définir dans le devis ou dans une offre dédiée.'],
  ['Pourrai-je modifier mes contenus ?', 'Indiquez-moi les éléments que vous voulez modifier régulièrement, comme vos horaires, vos photos ou vos tarifs. Nous choisirons ensemble les outils adaptés avant de fixer le périmètre du projet.'],
  ['À qui appartient le site ?', 'Sauf mention contraire au devis, les créations réalisées pour vous vous sont cédées après paiement intégral. Les logiciels, bibliothèques et ressources de tiers conservent leurs licences.'],
  ['Puis-je régler en deux fois ?', 'Oui. Sauf indication contraire sur le devis, vous versez 50 % à la commande et les 50 % restants à la livraison.'],
];

export function Faq() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="font-display font-bold tracking-tight text-4xl md:text-6xl mb-10">Questions fréquentes<span className="text-sun-400">.</span></h2>
      {questions.map(([question, answer]) => (
        <details key={question} className="border-t border-white/15 py-5">
          <summary className="cursor-pointer font-bold text-xl marker:text-sun-400">{question}</summary>
          <p className="mt-4 leading-relaxed text-slate-300">{answer}</p>
        </details>
      ))}
    </section>
  );
}
