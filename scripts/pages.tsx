import { googleContact, googlePage, googlePrice } from '../src/GoogleOffer';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Plugin } from 'vite';
import { pages } from '../src/SiteInfo';

type Slug = keyof typeof pages;
type Topic = {
  intro: string;
  sections: [string, string, string?, string?][];
  related: Slug[];
};

const topics: Record<Slug, Topic> = {
  'creation-site-internet': {
    intro: 'Depuis Saint-Amarin, je conçois des sites pour les artisans, les commerces et les associations du Haut-Rhin. Quel format convient à votre activité ?',
    sections: [
      ['Une vitrine pour être trouvé', 'Un visiteur sur téléphone doit pouvoir identifier votre métier, vérifier votre secteur et vous joindre en quelques secondes. Une seule page peut suffire si vous proposez une prestation bien définie.'],
      ['Plusieurs métiers, plusieurs pages', 'Un menuisier qui réalise des cuisines et restaure des escaliers a deux publics différents. Pour chacun, je propose une page avec des photos de chantiers, les matériaux utilisés et un accès direct à la demande de devis.'],
      ['Refondre un site existant', 'Envoyez-moi son adresse et indiquez les pages qui vous apportent des demandes. Nous repérerons les contenus à conserver, les liens à rediriger et les tâches à simplifier sur mobile.'],
    ],
    related: ['tarifs', 'realisations', 'creation-site-internet-thann', 'creation-site-internet-saint-amarin'],
  },
  'creation-site-internet-thann': {
    intro: 'Vous tenez un commerce à Thann ou intervenez chez vos clients dans le pays de Thann ? Je vous aide à transformer une recherche locale en visite ou en appel.',
    sections: [
      ['Un commerce en centre-ville', 'Imaginez une personne près de la collégiale Saint-Thiébaut qui cherche où déjeuner. Sur son téléphone, les premières informations utiles sont le menu du jour, les horaires du service et un bouton de réservation. Je construis la page autour de ces décisions.'],
      ['Un artisan qui se déplace', 'Pour une entreprise qui intervient à Thann, Vieux-Thann ou Cernay, je propose de préciser les communes réellement desservies, les frais de déplacement éventuels et les photos des derniers chantiers. Une demande de devis peut ainsi commencer par la commune et le type de travaux.'],
      ['Préparer notre échange', 'Envoyez votre fiche Google, vos horaires habituels et saisonniers, une photo de la devanture ou deux exemples de travaux. Depuis Saint-Amarin, je vous accompagne dans le choix entre une page unique et plusieurs pages métier.'],
    ],
    related: ['creation-site-internet', 'tarifs', 'identite-visuelle'],
  },
  'creation-site-internet-saint-amarin': {
    intro: 'Je suis Jordan Schmidt, installé à Saint-Amarin. Je crée des sites de proximité pour les gîtes, associations et professionnels de la haute vallée de la Thur.',
    sections: [
      ['Accueillir les visiteurs de la vallée', 'Pour un gîte entre Saint-Amarin et le lac de Kruth-Wildenstein, je propose de présenter la capacité, les couchages, les accès et les tarifs de saison avant la galerie photo. Un lien vers votre calendrier existant évite de gérer les disponibilités deux fois.'],
      ['Faire vivre une association', 'Une association peut commencer avec un calendrier, les lieux de rencontre et un contact pour les inscriptions. Avant la création, nous décidons qui publiera les dates et comment retirer les anciens événements.'],
      ['Un rendez-vous à Saint-Amarin', 'Appelez-moi pour convenir d’un rendez-vous. Apportez vos dépliants, vos photos et les trois questions que vos visiteurs posent le plus souvent. Elles serviront à dessiner le plan du site.'],
    ],
    related: ['realisations', 'tarifs', 'depannage-informatique'],
  },
  'depannage-informatique': {
    intro: 'Ordinateur lent, imprimante hors ligne ou nouveau matériel à installer ? Je propose une assistance à domicile ou à distance depuis Saint-Amarin.',
    sections: [
      ['Décrire le problème', 'Notez le modèle de votre appareil, le message exact et ce qui a changé juste avant la panne. En cas de perte de fichiers, évitez de réinstaller le système avant le diagnostic. Ne transmettez aucun mot de passe par formulaire.'],
      ['À distance ou sur place ?', 'Une connexion fonctionnelle peut suffire pour régler une messagerie ou vous guider dans un logiciel. Pour une panne de démarrage, un branchement ou une installation, indiquez votre commune afin de vérifier les possibilités de déplacement.'],
      ['Préparer l’intervention', 'Gardez à portée de main votre chargeur, vos câbles et la date de votre dernière sauvegarde. Nous précisons ensemble la nature de l’intervention et son coût avant de commencer.', 'tel:+33664821835', 'Appeler le 06 64 82 18 35'],
    ],
    related: ['creation-site-internet-saint-amarin', 'creation-site-internet'],
  },
  'identite-visuelle': {
    intro: 'Je crée des logos et des supports graphiques pour les entreprises du Haut-Rhin, de la carte de visite à la vitrine numérique.',
    sections: [
      ['Partir de vos supports', 'Un logo destiné à une camionnette doit se lire de loin. Pour une étiquette ou une photo de profil, il doit rester identifiable en petit. Nous listons vos usages pour choisir les bonnes proportions et les déclinaisons utiles.'],
      ['Choisir les couleurs et les caractères', 'Je travaille la lisibilité sur fond clair, sur fond sombre et en monochrome. Nous pouvons tester les choix sur une maquette de flyer et sur l’en-tête du site avant validation.'],
      ['Préparer les fichiers', 'Précisez les formats demandés par votre imprimeur, les dimensions et vos besoins web. Le devis définit les fichiers à livrer et les droits associés. Si vous avez déjà un logo, envoyez une référence à votre site actuel.'],
    ],
    related: ['realisations', 'creation-site-internet', 'tarifs'],
  },
  'fiche-google-business': {
    intro: `Création ou optimisation complète de votre fiche d’établissement Google pour ${googlePrice}. Une intervention ponctuelle, avec ou sans site internet.`,
    sections: [
      ['Vos clients vous cherchent à proximité', 'Un habitant de Thann cherche un artisan qui intervient à domicile. Un visiteur de Saint-Amarin veut savoir si votre boutique est ouverte. Sur Google et Maps, votre fiche leur permet de vérifier votre secteur, de vous appeler ou de lancer un itinéraire.'],
      ['Ce que comprend le forfait', 'Je vérifie d’abord si une fiche existe pour éviter les doublons. Ensemble, nous choisissons les catégories, précisons les services, les horaires et les coordonnées, puis ajoutons vos photos. Je vous accompagne dans les étapes de validation demandées par Google.'],
      ['Pour démarrer', 'Indiquez le nom de votre établissement, votre commune et le lien de votre fiche si elle existe. Vous gardez la propriété de votre profil. Un accès gestionnaire suffit pour intervenir sur une fiche existante. Ne communiquez jamais vos identifiants.', googleContact, 'Demander un devis pour ma fiche'],
    ],
    related: ['tarifs', 'creation-site-internet-saint-amarin', 'creation-site-internet-thann'],
  },
  tarifs: {
    intro: 'Site vitrine dès 490 € TTC, site de 3 à 5 pages dès 790 € TTC ou projet sur devis. Comparez les prestations avant de choisir votre formule.',
    sections: [
      ['Vitrine · dès 490 € TTC', 'Une page adaptée au mobile avec présentation, coordonnées, formulaire, référencement de base, hébergement et mise en ligne. Un format simple pour lancer une activité locale.', '/?pack=Vitrine#contact', 'Choisir Vitrine'],
      ['Signature · dès 790 € TTC', 'Trois à cinq pages avec design personnalisé, référencement local, formulaire, hébergement et mise en ligne. Utile pour détailler plusieurs prestations.', '/?pack=Signature#contact', 'Choisir Signature'],
      ['Prestige · sur devis', 'Boutique, réservation ou espace client, le prix dépend des fonctionnalités. Précisez le nombre de produits, les modes de paiement ou les outils à connecter.', '/?pack=Prestige#contact', 'Demander un devis Prestige'],
      [`Fiche Google Business · ${googlePrice}`, 'Création ou optimisation complète, seule ou en complément de votre site. Google propose la fiche gratuitement. Le forfait couvre mon intervention.', googlePage, 'Découvrir la prestation'],
      ['Paiement et renouvellement', 'Sauf conditions différentes au devis, le règlement se fait à 50 % à la commande et 50 % à la livraison. Vérifiez la durée de l’hébergement, le nom de domaine, les licences et la maintenance pour connaître vos frais futurs.', '/#cgv', 'Lire les conditions générales'],
    ],
    related: ['creation-site-internet', 'realisations'],
  },
  realisations: {
    intro: 'Découvrez deux projets de L’Agence de Scott, un site vitrine pour un atelier de couture et une application de suivi sportif.',
    sections: [
      ['L’Atelier de Scarlett', 'Pour présenter le travail de Mélissa, le site vitrine donne à voir son univers de couturière. C’est un exemple de format adapté aux artisans dont les créations constituent le premier argument auprès des clients.', 'https://latelierdescarlett.fr/', 'Visiter L’Atelier de Scarlett'],
      ['Gravio', 'Le suivi sportif demande une utilisation régulière sur téléphone. Gravio illustre une autre approche du web, avec une application progressive (PWA) utilisable sur Android pour suivre ses séances.', 'https://gravio.onrender.com/', 'Découvrir Gravio'],
    ],
    related: ['tarifs', 'creation-site-internet', 'identite-visuelle'],
  },
};

const origin = 'https://lagencedescott.fr';
function renderPage(slug: Slug) {
  const topic = topics[slug];
  const title = pages[slug];
  const isGoogle = slug === 'fiche-google-business';
  const contact = isGoogle ? googleContact : '/#contact';
  const url = origin + '/' + slug + '/';
  return '<!doctype html>' + renderToStaticMarkup(
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title + ' | L’Agence de Scott'}</title>
        <meta name="description" content={topic.intro} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={topic.intro} />
        <meta property="og:image" content={origin + '/assets/images/logo.jpg'} />
        <link rel="icon" href="/favicon.png" />
        <link rel="stylesheet" href="/pages.css" />
      </head>
      <body>
        <header><a href="/"><img src="/scott.webp" width="56" height="56" alt="" />L’Agence de Scott</a><a href={contact}>Contact ↗</a></header>
        <main>
          {isGoogle && <img className="local-map" src="/local-map.svg" alt="" />}
          <h1>{title}<span>.</span></h1>
          <p>{topic.intro}</p>
          <a className="cta" href={contact}>{isGoogle ? 'Demander un devis pour ma fiche' : slug === 'depannage-informatique' ? 'Demander une intervention' : 'Parler de mon projet'} →</a>
          {topic.sections.map(([heading, body, href, label], index) =>
            <section key={heading}>
              <div>
                <h2>{heading}</h2>
                {slug === 'realisations' && <img className="project" src={index === 0 ? '/atelier.webp' : '/gravio.webp'} alt={'Aperçu de ' + heading} />}
              </div>
              <div><p>{body}</p>{href && <a href={href}>{label} →</a>}</div>
            </section>
          )}
          {isGoogle && (
            <section>
              <h2>Questions fréquentes</h2>
              <div>
                <details><summary>La fiche Google est-elle payante ?</summary><p>Google propose la fiche gratuitement. Les {googlePrice} rémunèrent mon travail de création ou d’optimisation, sans abonnement.</p></details>
                <details><summary>Puis-je en profiter sans boutique ?</summary><p>Oui, si vous vous déplacez pour rencontrer vos clients, vous pouvez indiquer une zone desservie et masquer votre adresse privée. Une activité exclusivement en ligne ne remplit pas ce critère.</p></details>
                <details><summary>Quand serai-je visible sur Maps ?</summary><p>Google décide des modalités de vérification et des délais de publication. Je vous accompagne dans ces démarches sans garantir de date ni de position dans les résultats.</p></details>
              </div>
            </section>
          )}
          <nav aria-label="À découvrir">{topic.related.map(key => <a key={key} href={'/' + key + '/'}>{pages[key]} ↗</a>)}</nav>
        </main>
        <footer><a href="/">← Accueil</a><a href="/#mentions-legales">Mentions légales</a><a href={contact}>Contact</a></footer>
      </body>
    </html>
  );
}

// GitHub Pages serves directory indexes directly. Mirror those routes in Vite dev.
export function localPages(): Plugin {
  const files = new Map<string, string>();
  for (const slug of Object.keys(pages) as Slug[]) {
    files.set('/' + slug + '/', renderPage(slug));
  }
  return {
    name: 'local-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        const html = files.get(path.endsWith('/') ? path : path + '/');
        if (!html) return next();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
      });
    },
    generateBundle() {
      for (const [path, source] of files) {
        this.emitFile({ type: 'asset', fileName: path.slice(1) + 'index.html', source });
      }
    },
  };
}
