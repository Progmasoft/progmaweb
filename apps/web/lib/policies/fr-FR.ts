// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { PolicyMessages } from "../policies";

export const frFR: PolicyMessages = {
  versionLabel: "Version du",
  versionDate: "5 décembre 2026",
  seeAlso: "Voir aussi",
  privacy: {
    title: "Politique de confidentialité",
    description:
      "Ce que Progmasoft conserve à votre sujet, pourquoi et sur quelle base, qui d’autre y accède, et ce qu’il n’en fait jamais.",
    sections: [
      {
        heading: "Qui sommes-nous",
        paragraphs: [
          "Progmasoft est un projet open source non commercial mené par une seule personne. Il ne vend rien et n’affiche aucune publicité. Il exploite progmasoft.com, Progmasoft Account, Progmasoft Credentials, la Progmasoft Console et les sites de produits Progmasoft qui renvoient à cette politique, et il détermine ce qui est fait des données décrites ici. Pour toute question à ce sujet, écrivez à support@progmasoft.com.",
        ],
      },
      {
        heading: "Ce que nous traitons, pourquoi et sur quelle base",
        paragraphs: [
          "Votre compte : votre nom de compte, votre adresse e-mail, et soit une empreinte (hash) de votre mot de passe, soit l’identifiant que Google donne à votre identité Google ; la date de création du compte ; et la version de ces politiques que vous avez acceptée, avec sa date. Nous en avons besoin pour vous fournir le compte que vous avez demandé (article 6, paragraphe 1, point b) du RGPD, exécution d’un contrat). Ces données sont nécessaires à l’ouverture d’un compte : sans elles, il n’y a pas de compte. Nous ne conservons jamais votre mot de passe lui-même.",
          "Vos sessions : tant que vous êtes connecté, une empreinte de votre jeton de session et le moment où la session prend fin. Le jeton lui-même n’existe que dans votre navigateur. Base : le contrat.",
          "Vos applications : ce que vous saisissez pour une application que vous enregistrez dans la Progmasoft Console. Base : le contrat.",
          "Mesure d’audience, uniquement avec votre consentement : sur progmasoft.com, product.progmasoft.com, news.progmasoft.com et blog.progmasoft.com, et seulement après votre accord, Google Analytics enregistre les pages que vous ouvrez, y compris celles que vous atteignez sans rechargement, la durée de votre visite, votre navigateur et votre système d’exploitation, votre localisation approximative et le lien par lequel vous êtes arrivé ; ainsi que, pendant votre visite, le moment où vous faites défiler une page jusqu’en bas, suivez un lien vers un autre site, commencez ou envoyez un formulaire (sans ce que vous y saisissez), lisez une vidéo intégrée ou téléchargez un fichier. Il est chargé par Google Tag Manager, et les fonctions publicitaires de Google sont désactivées. Il n’est jamais chargé sur les sites où vous vous connectez ou gérez votre compte ou vos applications. Base : votre consentement (article 6, paragraphe 1, point a)). Vous pouvez le retirer à tout moment avec « Paramètres des cookies » en bas de la page ; ce retrait ne rend pas illicite la mesure effectuée auparavant.",
          "Les messages que vous nous envoyez : lorsque vous écrivez à support@progmasoft.com, votre adresse et ce que vous écrivez, afin de vous répondre. Base : notre intérêt légitime à vous répondre (article 6, paragraphe 1, point f)).",
          "Les avis de nouvelles politiques : nous écrivons aux titulaires de comptes depuis noreply@progmasoft.com avant l’entrée en vigueur d’une nouvelle version de ces politiques. Base : notre intérêt légitime à vous tenir informé.",
        ],
      },
      {
        heading: "Votre adresse IP",
        paragraphs: [
          "Nous ne conservons pas les adresses IP avec votre compte, avec vos sessions ni dans les journaux d’accès de nos serveurs web. Pour freiner les tentatives de deviner un mot de passe, le service de connexion compte les requêtes par adresse pendant quelques minutes, dans notre intérêt légitime à protéger les comptes ; ce décompte reste en mémoire et n’est jamais écrit. Google Analytics, si vous l’acceptez, ne conserve pas non plus votre adresse IP : il s’en sert pour estimer une localisation approximative, puis l’efface.",
        ],
      },
      {
        heading: "Nous ne vendons pas vos données",
        paragraphs: [
          "Nous ne vendons, ne louons ni n’échangeons vos données avec qui que ce soit. Nous ne les utilisons pas à des fins publicitaires, nous ne dressons pas de profil de vous et nous ne prenons aucune décision vous concernant par des moyens automatisés.",
        ],
      },
      {
        heading: "Qui d’autre les traite",
        paragraphs: [
          "Hébergement : nos serveurs sont loués auprès de Hosting Dünyam Bilişim Teknolojileri Ticaret Limited Şirketi, dont le serveur situé en Turquie conserve les comptes, et de Contabo GmbH, dont le serveur situé dans un pays de l’Union européenne conserve nos sauvegardes chiffrées.",
          "Cloudflare, Inc. achemine chaque requête vers nos sites et les protège contre les attaques. Pour cela, il traite votre adresse IP.",
          "Google LLC nous communique l’identifiant et l’adresse e-mail de votre identité Google si vous vous connectez avec Google, et rien d’autre de votre compte Google. Il exploite aussi Google Analytics, si vous l’avez accepté.",
        ],
      },
      {
        heading: "Données hors de l’Union européenne",
        paragraphs: [
          "Cloudflare et Google traitent des données aux États-Unis, dans le cadre du Data Privacy Framework UE–États-Unis, auquel tous deux ont adhéré. Le serveur qui conserve les comptes se trouve en Turquie, pays pour lequel la Commission européenne n’a pas adopté de décision d’adéquation ; nos sauvegardes se trouvent dans l’Union européenne.",
        ],
      },
      {
        heading: "Combien de temps nous les conservons",
        paragraphs: [
          "Les données d’un compte sont conservées tant que le compte existe. Une fois le compte supprimé, elles restent dans nos sauvegardes chiffrées pendant 12 mois au plus, puis disparaissent.",
          "Une session est supprimée dès qu’elle a pris fin.",
          "Google Analytics conserve ce qu’il a mesuré pendant 14 mois ; ses cookies durent 13 mois au plus. Votre réponse au bandeau des cookies est conservée 6 mois, après quoi nous vous la demandons à nouveau.",
          "Les messages adressés à support@progmasoft.com sont conservés pendant 12 mois au plus après le dernier message d’un échange.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "Strictement nécessaires, et déposés sans vous le demander : le cookie de votre session (30 jours au plus) ; les cookies de courte durée de la connexion Google et de Progmasoft Credentials ; les cookies qui retiennent votre langue et votre thème (un an chacun) ; et le cookie qui retient votre réponse au bandeau des cookies (6 mois). Aucun ne sert à vous suivre.",
          "Uniquement avec votre consentement : les cookies de Google Analytics, _ga et _ga_ suivi de l’identifiant de notre propriété, pendant 13 mois au plus.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Vous pouvez demander à accéder aux données que nous conservons à votre sujet, à les rectifier, à les effacer, à en limiter l’utilisation, à vous opposer à leur utilisation et à les recevoir dans un format portable. Vous pouvez retirer à tout moment votre consentement à la mesure d’audience. En vertu du droit français, vous pouvez aussi définir des directives relatives au sort de vos données après votre décès. Écrivez à support@progmasoft.com, depuis l’adresse de votre compte lorsque la demande concerne un compte. Nous répondons dans un délai d’un mois ; lorsqu’une demande est complexe, il peut nous falloir deux mois de plus, et nous vous en informons dans le premier mois.",
          "Vous pouvez aussi introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL, www.cnil.fr) ou de l’autorité du pays où vous résidez.",
        ],
      },
      {
        heading: "Enfants",
        paragraphs: [
          "Nos sites ne s’adressent pas aux enfants de moins de 15 ans, et nous n’ouvrons pas sciemment de compte pour eux.",
        ],
      },
      {
        heading: "Langues",
        paragraphs: [
          "Cette politique est publiée en plusieurs langues. En cas de divergence, le texte français prévaut.",
        ],
      },
      {
        heading: "Modifications",
        paragraphs: [
          "Une nouvelle version de cette politique porte une nouvelle date sur cette page. Nous écrivons aux titulaires de comptes au moins 30 jours avant l’entrée en vigueur d’une nouvelle version lorsqu’elle réduit vos droits ou ajoute une nouvelle utilisation de vos données, et avant son entrée en vigueur dans tous les autres cas.",
        ],
      },
    ],
  },
  security: {
    title: "Politique de sécurité",
    description:
      "Comment Progmasoft protège votre compte et vos connexions, et comment signaler une faille.",
    sections: [
      {
        heading: "Votre compte",
        paragraphs: [
          "Un mot de passe compte au moins 12 caractères et n’est conservé que sous forme d’empreinte. Le nombre de tentatives de connexion est limité.",
          "Une session dure au plus 30 jours et prend fin lorsque vous vous déconnectez. Son cookie ne peut pas être lu par les scripts de la page et n’est envoyé qu’en HTTPS.",
        ],
      },
      {
        heading: "Connexions",
        paragraphs: [
          "Chaque site Progmasoft n’est servi qu’en HTTPS, et les navigateurs sont invités à s’y tenir (HSTS). Chaque page porte une Content Security Policy qui n’autorise que les scripts que la page désigne elle-même ; sur les sites où la mesure d’audience fonctionne, elle autorise aussi Google Tag Manager et Google Analytics, qui ne se chargent qu’après votre accord. Les sites où vous vous connectez n’autorisent aucun script extérieur.",
        ],
      },
      {
        heading: "Ce que nous vous demandons",
        paragraphs: [
          "Choisissez un mot de passe que vous n’utilisez nulle part ailleurs, connectez-vous uniquement sur des appareils de confiance, et déconnectez-vous sur un ordinateur partagé.",
        ],
      },
      {
        heading: "Signaler une faille",
        paragraphs: [
          "Si vous découvrez une faille de sécurité dans un site, un produit ou un paquet Progmasoft, écrivez à support@progmasoft.com en décrivant ce que vous avez trouvé ; https://progmasoft.com/.well-known/security.txt indique la même adresse. Laissez-nous le temps de la corriger avant de la rendre publique, et ne lisez ni ne modifiez les données d’autres personnes pendant vos tests.",
          "Nous n’engagerons aucune poursuite contre quiconque nous signale une faille de bonne foi et respecte ces règles. En France, vous pouvez aussi la signaler à l’Agence nationale de la sécurité des systèmes d’information (ANSSI).",
        ],
      },
    ],
  },
};
