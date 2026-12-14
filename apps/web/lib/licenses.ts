// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization.ts";

export type LicenseSlug = "pmp-bssl" | "pmp-sbssl";
export type LicenseVersionId = "1.0";
export type LicenseSection = "guide" | "faq" | "adopt";
export type LicenseTextLocale = "en-us" | "fr-fr";
export type LicenseFormat = "txt" | "md" | "rst" | "texi" | "tex" | "odt";

export const licenseFormats: readonly LicenseFormat[] = [
  "txt",
  "md",
  "rst",
  "texi",
  "tex",
  "odt",
];

export const licenseSections: readonly LicenseSection[] = [
  "guide",
  "faq",
  "adopt",
];

export interface LicenseMatrix {
  commercial: boolean;
  closedSource: boolean;
  modify: boolean;
  redistribute: boolean;
  preserveCopyright: boolean;
  preserveLicense: boolean;
  patentClause: "comprehensive" | "none";
  patentRetaliation: boolean;
  warrantyDisclaimer: boolean;
  stateChanges: boolean;
  nonEndorsement: boolean;
}

export interface LicenseGuideBlock {
  heading: string;
  body: string;
}

export interface LicenseFaqItem {
  question: string;
  answer: string;
}

export interface LicenseLocalizedCopy {
  summary: string;
  whenToChoose: string;
  guide: readonly LicenseGuideBlock[];
  faq: readonly LicenseFaqItem[];
}

export interface LicenseVersion {
  id: LicenseVersionId;
  spdx: string;
  releasedAt: string;
  canonicalUrl: string;
  texts: Record<LicenseTextLocale, string>;
  checksums: Record<LicenseTextLocale, Record<LicenseFormat, string>>;
}

export interface LicenseDefinition {
  slug: LicenseSlug;
  shortName: string;
  fullName: string;
  latestVersion: LicenseVersionId;
  repoUrl: string;
  textLicense: string;
  textLicenseUrl: string;
  matrix: LicenseMatrix;
  copy: Record<"en-US" | "fr-FR", LicenseLocalizedCopy>;
  versions: Record<LicenseVersionId, LicenseVersion>;
}

const pmpBsslEn = `Progmasoft Public BSD-style Source License, Version 1.0 (PMP-BsSL 1.0)
SPDX-License-Identifier: LicenseRef-PMP-BsSL-1.0-only
Canonical URL: https://license.progmasoft.com/pmp-bssl/1.0

Copyright (c) <YEAR> <COPYRIGHT HOLDER>

1. Definitions

"Software" means the source code, object code, documentation, and other files made available under this License.

"Licensor" means the copyright holder or entity authorized by the copyright holder that is granting this License.

"Contributor" means the Licensor and any individual or legal entity on behalf of whom a Contribution has been received by the Licensor and subsequently incorporated within the Software.

"Contribution" means any work of authorship, including the original version of the Software and any modifications or additions to that Software, that is intentionally submitted to the Licensor for inclusion in the Software.

"You" (or "Your") means an individual or legal entity exercising permissions granted by this License.

2. Grant of Copyright License

Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to use, copy, reproduce, modify, prepare derivative works of, publicly display, publicly perform, distribute (in source or binary form), sell, and sublicense the Software and any derivative works, for any purpose, including commercial and proprietary (closed-source) purposes.

You are not required to mark or state any modifications You make to the Software.

Any sublicense You grant may not remove or weaken the disclaimers or non-endorsement limitations of this License as applied to the Licensor or Contributors, and may not grant patent rights broader than those You received under Section 4.

3. Conditions

Redistribution and use of the Software or substantial portions of it, in source or binary form, with or without modification, are permitted provided that the following conditions are met:

(a) All copies or substantial portions of the Software in source form must retain the above copyright notice, this list of conditions, the patent provisions, and the disclaimers in this License.

(b) All redistributions in binary form must reproduce the above copyright notice, this list of conditions, the patent provisions, and the disclaimers in this License in the documentation and/or other materials provided with the distribution.

4. Grant of Patent License and Retaliation

(a) Patent Grant. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in Section 4(b)) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Software, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Software to which such Contribution(s) was submitted.

(b) Patent Retaliation. If You institute patent litigation against any entity alleging that the Software or a Contribution incorporated within the Software constitutes direct or contributory patent infringement (other than a defensive counterclaim or cross-claim asserted in response to a patent infringement action brought against You), then any patent licenses granted to You under this License for that Software shall terminate as of the date such litigation is filed.

5. Non-Endorsement

Neither the name of the copyright holder nor the names of its contributors, developer group, or organization may be used to endorse or promote products derived from this Software without specific prior written permission. Nothing in this License grants any rights in any trademarks, service marks, or logos.

6. Disclaimer of Warranty and Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE COPYRIGHT HOLDER, CONTRIBUTORS, DEVELOPER GROUP, OR ORGANIZATION BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

7. Severability and Canonical Language

If any provision of this License is held invalid or unenforceable under applicable law, that provision shall be limited or reformed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect.

The English (en-US) version of this License is the sole canonical and legally binding text. Any translation is provided for convenience only and has no legal effect in the event of a discrepancy.

---
License of this license text: CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
You may replace <YEAR> and <COPYRIGHT HOLDER> when adopting this License for a work; no other modifications to the license text are permitted.`;

const pmpBsslFr = `Progmasoft Public BSD-style Source License, Version 1.0 (PMP-BsSL 1.0)
Identifiant SPDX : LicenseRef-PMP-BsSL-1.0-only
URL canonique : https://license.progmasoft.com/pmp-bssl/1.0

AVERTISSEMENT : Ce texte est une traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant en cas de divergence.

Copyright (c) <ANNÉE> <TITULAIRE DES DROITS D'AUTEUR>

1. Définitions

« Logiciel » désigne le code source, le code objet, la documentation et les autres fichiers mis à disposition sous la présente Licence.

« Concédant » désigne le titulaire des droits d'auteur ou l'entité autorisée par celui-ci qui accorde la présente Licence.

« Contributeur » désigne le Concédant ainsi que toute personne physique ou morale au nom de laquelle une Contribution a été reçue par le Concédant puis intégrée au Logiciel.

« Contribution » désigne toute œuvre de l'esprit, y compris la version originale du Logiciel et toute modification ou ajout à celui-ci, soumise intentionnellement au Concédant en vue de son inclusion dans le Logiciel.

« Vous » (ou « Votre ») désigne toute personne physique ou morale exerçant les droits accordés par la présente Licence.

2. Concession de licence de droit d'auteur

Sous réserve des termes et conditions de la présente Licence, chaque Contributeur Vous accorde par les présentes une licence de droit d'auteur perpétuelle, mondiale, non exclusive, gratuite, libre de redevances et irrévocable pour utiliser, copier, reproduire, modifier, créer des œuvres dérivées, afficher publiquement, exécuter publiquement, distribuer (sous forme source ou binaire), vendre et concéder en sous-licence le Logiciel et toute œuvre dérivée, à quelque fin que ce soit, y compris à des fins commerciales et propriétaires (code fermé).

Vous n'êtes pas tenu d'indiquer ou de signaler les modifications que Vous apportez au Logiciel.

Aucune sous-licence que Vous accordez ne peut supprimer ni affaiblir les clauses d'exclusion de garantie, de limitation de responsabilité ou de non-approbation de la présente Licence à l'égard du Concédant ou des Contributeurs, ni accorder des droits de brevet plus étendus que ceux que Vous avez reçus au titre de l'article 4.

3. Conditions

La redistribution et l'utilisation du Logiciel ou de parties substantielles de celui-ci, sous forme source ou binaire, avec ou sans modification, sont autorisées à condition que les conditions suivantes soient remplies :

(a) Toutes les copies ou parties substantielles du Logiciel sous forme source doivent conserver la mention de droit d'auteur ci-dessus, la présente liste de conditions, les dispositions relatives aux brevets et les exclusions de responsabilité de la présente Licence.

(b) Toutes les redistributions sous forme binaire doivent reproduire la mention de droit d'auteur ci-dessus, la présente liste de conditions, les dispositions relatives aux brevets et les exclusions de responsabilité de la présente Licence dans la documentation et/ou les autres éléments fournis avec la distribution.

4. Concession de licence de brevet et clause de réciprocité

(a) Licence de brevet. Sous réserve des termes et conditions de la présente Licence, chaque Contributeur Vous accorde par les présentes une licence de brevet perpétuelle, mondiale, non exclusive, gratuite, libre de redevances et irrévocable (sauf dans le cas prévu à l'article 4(b)) pour fabriquer, faire fabriquer, utiliser, offrir à la vente, vendre, importer et transférer autrement le Logiciel, cette licence s'appliquant uniquement aux revendications de brevet pouvant être concédées par ce Contributeur qui sont nécessairement contrefaites par sa ou ses Contributions seules ou par la combinaison de sa ou ses Contributions avec le Logiciel auquel elles ont été soumises.

(b) Réciprocité en matière de brevets. Si Vous engagez une action judiciaire en contrefaçon de brevet contre toute entité en alléguant que le Logiciel ou une Contribution qui y est incorporée constitue une contrefaçon directe ou indirecte de brevet (autre qu'une demande reconventionnelle ou une demande incidente défensive formée en réponse à une action en contrefaçon de brevet intentée contre Vous), toutes les licences de brevet qui Vous ont été accordées au titre de la présente Licence pour ce Logiciel prennent fin à la date d'introduction de cette action.

5. Absence d'approbation et de promotion

Ni le nom du titulaire des droits d'auteur ni les noms de ses contributeurs, du groupe de développeurs ou de l'organisation ne peuvent être utilisés pour approuver ou promouvoir des produits dérivés de ce Logiciel sans autorisation écrite préalable et spécifique. La présente Licence n'accorde aucun droit sur des marques, marques de service ou logos.

6. Exclusion de garantie et limitation de responsabilité

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, LE LOGICIEL EST FOURNI « EN L'ÉTAT », SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU IMPLICITE, Y COMPRIS, SANS S'Y LIMITER, LES GARANTIES DE QUALITÉ MARCHANDE, D'ADÉQUATION À UN USAGE PARTICULIER, DE TITRE ET D'ABSENCE DE CONTREFAÇON.

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, EN AUCUN CAS LE TITULAIRE DES DROITS D'AUTEUR, LES CONTRIBUTEURS, LE GROUPE DE DÉVELOPPEURS OU L'ORGANISATION NE POURRONT ÊTRE TENUS RESPONSABLES DE TOUT DOMMAGE DIRECT, INDIRECT, ACCESSOIRE, SPÉCIAL, EXEMPLAIRE OU CONSÉCUTIF (Y COMPRIS, SANS S'Y LIMITER, L'ACQUISITION DE BIENS OU SERVICES DE SUBSTITUTION, LA PERTE D'USAGE, DE DONNÉES OU DE BÉNÉFICES, OU L'INTERRUPTION D'ACTIVITÉ), QUELLE QU'EN SOIT LA CAUSE ET QUEL QUE SOIT LE FONDEMENT JURIDIQUE DE LA RESPONSABILITÉ, CONTRACTUELLE, SANS FAUTE OU DÉLICTUELLE (Y COMPRIS LA NÉGLIGENCE OU AUTRE), DÉCOULANT DE QUELQUE MANIÈRE QUE CE SOIT DE L'UTILISATION DE CE LOGICIEL, MÊME S'ILS ONT ÉTÉ AVISÉS DE LA POSSIBILITÉ D'UN TEL DOMMAGE.

7. Divisibilité et langue canonique

Si une disposition quelconque de la présente Licence est jugée invalide ou inapplicable en vertu de la loi applicable, cette disposition sera limitée ou réformée dans la stricte mesure nécessaire pour la rendre applicable, et les autres dispositions resteront pleinement en vigueur.

La version anglaise (en-US) de la présente Licence est le seul texte canonique et juridiquement contraignant. Toute traduction est fournie par commodité uniquement et n'a aucun effet juridique en cas de divergence.

---
Licence du présent texte de licence : CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
Vous pouvez remplacer <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption de la présente Licence pour une œuvre ; aucune autre modification du texte de la licence n'est autorisée.`;

const pmpSbsslEn = `Progmasoft Public Simplified BSD-style Source License, Version 1.0 (PMP-SBsSL 1.0)
SPDX-License-Identifier: LicenseRef-PMP-SBsSL-1.0-only
Canonical URL: https://license.progmasoft.com/pmp-sbssl/1.0

Copyright (c) <YEAR> <COPYRIGHT HOLDER>

1. Grant of Rights

Permission is hereby granted, free of charge, to any individual or legal entity obtaining a copy of this software and associated documentation files (the "Software"), to use, copy, reproduce, modify, merge, publish, distribute (in source or binary form), sell, and sublicense copies of the Software and derivative works, for any purpose, including commercial and proprietary (closed-source) purposes, without any requirement to retain copyright notices, reproduce this license text, or state modifications.

To the extent permitted by applicable law, the copyright holder waives or agrees not to assert moral rights to the extent necessary to exercise the rights granted under this License.

2. Non-Endorsement

Nothing in this License grants any right to use the names, trademarks, service marks, or logos of the copyright holder or contributors to endorse or promote products derived from this Software without specific prior written permission.

3. Disclaimer of Warranty and Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

4. Severability and Canonical Language

If any provision of this License is held invalid or unenforceable under applicable law, that provision shall be limited or reformed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect.

The English (en-US) version of this License is the sole canonical and legally binding text. Any translation is provided for convenience only and has no legal effect in the event of a discrepancy.

---
License of this license text: CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
You may replace <YEAR> and <COPYRIGHT HOLDER> when adopting this License for a work; no other modifications to the license text are permitted.`;

const pmpSbsslFr = `Progmasoft Public Simplified BSD-style Source License, Version 1.0 (PMP-SBsSL 1.0)
Identifiant SPDX : LicenseRef-PMP-SBsSL-1.0-only
URL canonique : https://license.progmasoft.com/pmp-sbssl/1.0

AVERTISSEMENT : Ce texte est une traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant en cas de divergence.

Copyright (c) <ANNÉE> <TITULAIRE DES DROITS D'AUTEUR>

1. Concession de droits

L'autorisation est accordée par les présentes, gratuitement, à toute personne physique ou morale obtenant une copie de ce logiciel et des fichiers de documentation associés (le « Logiciel »), d'utiliser, copier, reproduire, modifier, fusionner, publier, distribuer (sous forme source ou binaire), vendre et concéder en sous-licence des copies du Logiciel et des œuvres dérivées, à quelque fin que ce soit, y compris à des fins commerciales et propriétaires (code fermé), sans aucune obligation de conserver les mentions de droit d'auteur, de reproduire le présent texte de licence ou d'indiquer les modifications.

Dans la mesure permise par la loi applicable, le titulaire des droits d'auteur renonce à ses droits moraux ou s'engage à ne pas les exercer dans la mesure nécessaire à l'exercice des droits accordés par la présente Licence.

2. Absence d'approbation et de promotion

La présente Licence n'accorde aucun droit d'utiliser les noms, marques, marques de service ou logos du titulaire des droits d'auteur ou des contributeurs pour approuver ou promouvoir des produits dérivés de ce Logiciel sans autorisation écrite préalable et spécifique.

3. Exclusion de garantie et limitation de responsabilité

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, LE LOGICIEL EST FOURNI « EN L'ÉTAT », SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU IMPLICITE, Y COMPRIS, SANS S'Y LIMITER, LES GARANTIES DE QUALITÉ MARCHANDE, D'ADÉQUATION À UN USAGE PARTICULIER, DE TITRE ET D'ABSENCE DE CONTREFAÇON.

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, EN AUCUN CAS LE TITULAIRE DES DROITS D'AUTEUR OU LES CONTRIBUTEURS NE POURRONT ÊTRE TENUS RESPONSABLES DE TOUT DOMMAGE DIRECT, INDIRECT, ACCESSOIRE, SPÉCIAL, EXEMPLAIRE OU CONSÉCUTIF (Y COMPRIS, SANS S'Y LIMITER, L'ACQUISITION DE BIENS OU SERVICES DE SUBSTITUTION, LA PERTE D'USAGE, DE DONNÉES OU DE BÉNÉFICES, OU L'INTERRUPTION D'ACTIVITÉ), QUELLE QU'EN SOIT LA CAUSE ET QUEL QUE SOIT LE FONDEMENT JURIDIQUE DE LA RESPONSABILITÉ, CONTRACTUELLE, SANS FAUTE OU DÉLICTUELLE (Y COMPRIS LA NÉGLIGENCE OU AUTRE), DÉCOULANT DE QUELQUE MANIÈRE QUE CE SOIT DE L'UTILISATION DE CE LOGICIEL, MÊME S'ILS ONT ÉTÉ AVISÉS DE LA POSSIBILITÉ D'UN TEL DOMMAGE.

4. Divisibilité et langue canonique

Si une disposition quelconque de la présente Licence est jugée invalide ou inapplicable en vertu de la loi applicable, cette disposition sera limitée ou réformée dans la stricte mesure nécessaire pour la rendre applicable, et les autres dispositions resteront pleinement en vigueur.

La version anglaise (en-US) de la présente Licence est le seul texte canonique et juridiquement contraignant. Toute traduction est fournie par commodité uniquement et n'a aucun effet juridique en cas de divergence.

---
Licence du présent texte de licence : CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
Vous pouvez remplacer <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption de la présente Licence pour une œuvre ; aucune autre modification du texte de la licence n'est autorisée.`;

export const licenses: Record<LicenseSlug, LicenseDefinition> = {
  "pmp-bssl": {
    slug: "pmp-bssl",
    shortName: "PMP-BsSL",
    fullName: "Progmasoft Public BSD-style Source License",
    latestVersion: "1.0",
    repoUrl: "https://github.com/Progmasoft/pmp-bssl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: true,
      closedSource: true,
      modify: true,
      redistribute: true,
      preserveCopyright: true,
      preserveLicense: true,
      patentClause: "comprehensive",
      patentRetaliation: true,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: true,
    },
    copy: {
      "en-US": {
        summary:
          "Permissive BSD-style license combining notice preservation and non-endorsement with a comprehensive patent grant and defensive patent retaliation, without NOTICE or change-marking overhead.",
        whenToChoose:
          "Choose PMP-BsSL 1.0 when you want permissive commercial and closed-source adoption with clear patent protection and attribution preservation, without requiring downstream users to mark every edited file.",
        guide: [
          {
            heading: "Permissions",
            body: "You may use, copy, modify, distribute in source or binary form, sell, and sublicense the software for any purpose, including commercial and closed-source products, without marking changes.",
          },
          {
            heading: "Conditions",
            body: "Preserve the copyright notice, license conditions, patent provisions, and disclaimers in all source copies and in the documentation or materials accompanying binary redistributions.",
          },
          {
            heading: "Patent Grant and Retaliation",
            body: "Contributors grant a royalty-free patent license covering claims necessarily infringed by their contributions. If someone files an offensive patent lawsuit alleging that the software infringes a patent, their patent licenses under PMP-BsSL 1.0 terminate immediately; defensive counterclaims are excluded.",
          },
          {
            heading: "Non-Endorsement and Liability",
            body: "Names of the copyright holder, contributors, developer group, or organization may not be used to endorse or promote derived products without prior written permission. The software is provided as-is to the maximum extent permitted by applicable law.",
          },
        ],
        faq: [
          {
            question: "Can I use PMP-BsSL 1.0 software in a commercial or closed-source product?",
            answer: "Yes. PMP-BsSL 1.0 explicitly allows commercial use, proprietary closed-source use, selling, and sublicensing, provided you preserve the copyright notice and license text.",
          },
          {
            question: "Do I have to document or mark every file I modify?",
            answer: "No. Unlike Apache-2.0, PMP-BsSL 1.0 does not require you to state or mark modifications made to the files.",
          },
          {
            question: "How does the patent retaliation clause work?",
            answer: "If an entity initiates patent litigation claiming that the licensed software or a contribution in it infringes a patent, the patent licenses granted to that entity under PMP-BsSL 1.0 terminate on the filing date. Defensive counterclaims in response to a suit brought against you do not trigger termination, and copyright licenses remain unaffected.",
          },
          {
            question: "Which language is legally binding?",
            answer: "The English (en-US) text is the sole canonical and legally binding version. The French (fr-FR) text is an official informative translation.",
          },
          {
            question: "Why is the license text itself under CC-BY-ND-4.0?",
            answer: "CC-BY-ND-4.0 prevents anyone from modifying the license clauses while still distributing it under the PMP-BsSL 1.0 name. Replacing <YEAR> and <COPYRIGHT HOLDER> when adopting the license is explicitly permitted.",
          },
          {
            question: "Do Progmasoft products have to use PMP-BsSL?",
            answer: "No. Progmasoft publishes PMP-BsSL and PMP-SBsSL as public licenses for anyone to adopt; Progmasoft chooses each project's license independently.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Licence permissive de style BSD combinant conservation des mentions et clause de non-approbation avec une concession complète de brevets et une réciprocité défensive, sans fichier NOTICE ni marquage des modifications.",
        whenToChoose:
          "Choisissez PMP-BsSL 1.0 lorsque vous souhaitez une adoption commerciale et propriétaire simple avec une protection explicite en matière de brevets et la conservation des mentions, sans imposer de signaler chaque fichier modifié.",
        guide: [
          {
            heading: "Autorisations",
            body: "Vous pouvez utiliser, copier, modifier, distribuer sous forme source ou binaire, vendre et concéder en sous-licence le logiciel à toute fin, y compris commerciale et à code fermé, sans obligation d'indiquer vos modifications.",
          },
          {
            heading: "Conditions",
            body: "Conservez la mention de droit d'auteur, les conditions, les dispositions relatives aux brevets et les exclusions de responsabilité dans toutes les copies sources et dans la documentation des distributions binaires.",
          },
          {
            heading: "Licence de brevet et réciprocité",
            body: "Chaque contributeur accorde une licence de brevet gratuite sur les revendications nécessairement contrefaites par ses contributions. Si une entité engage une action offensive en contrefaçon de brevet contre le logiciel, ses licences de brevet prennent fin immédiatement ; les demandes reconventionnelles défensives sont exclues.",
          },
          {
            heading: "Non-approbation et responsabilité",
            body: "Les noms du titulaire des droits, des contributeurs, du groupe de développeurs ou de l'organisation ne peuvent pas être utilisés à des fins d'approbation ou de promotion sans accord écrit préalable. Le logiciel est fourni en l'état dans la mesure maximale permise par la loi applicable.",
          },
        ],
        faq: [
          {
            question: "Puis-je utiliser un logiciel sous PMP-BsSL 1.0 dans un produit commercial ou à code fermé ?",
            answer: "Oui. PMP-BsSL 1.0 autorise explicitement l'usage commercial, l'usage propriétaire à code fermé, la vente et la sous-licence, à condition de conserver les mentions de droit d'auteur et le texte de la licence.",
          },
          {
            question: "Dois-je indiquer les modifications apportées aux fichiers ?",
            answer: "Non. Contrairement à Apache-2.0, PMP-BsSL 1.0 n'impose aucune obligation de signaler les modifications.",
          },
          {
            question: "Comment fonctionne la clause de réciprocité en matière de brevets ?",
            answer: "Si une entité intente une action en contrefaçon de brevet contre le logiciel ou une contribution qui y est intégrée, les licences de brevet qui lui ont été accordées sous PMP-BsSL 1.0 prennent fin à la date du dépôt. Les demandes reconventionnelles défensives ne déclenchent pas cette résiliation.",
          },
          {
            question: "Quelle langue fait juridiquement foi ?",
            answer: "La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant. La version française (fr-FR) est une traduction officielle fournie à titre informatif.",
          },
          {
            question: "Pourquoi le texte de la licence est-il lui-même sous CC-BY-ND-4.0 ?",
            answer: "CC-BY-ND-4.0 empêche toute altération des clauses sous le nom PMP-BsSL 1.0. Le remplacement des champs <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption est expressément autorisé.",
          },
          {
            question: "Les produits de Progmasoft doivent-ils utiliser PMP-BsSL ?",
            answer: "Non. Progmasoft publie ces licences pour le public sans obliger ses propres projets à les adopter.",
          },
        ],
      },
    },
    versions: {
      "1.0": {
        id: "1.0",
        spdx: "LicenseRef-PMP-BsSL-1.0-only",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-bssl/1.0",
        texts: {
          "en-us": pmpBsslEn,
          "fr-fr": pmpBsslFr,
        },
        checksums: {
          "en-us": {
            txt: "ec31ececa50520d832c2651c45ad92b2ce64f9e377346213e4929461953389f2",
            md: "32235485ec5a48041860b67f57650e632a96bc95b14bd8b35a55a1d8f5a335da",
            rst: "c47f438299c7772635302c3eda44ca25d788b486e349c33747eb65bf1687d356",
            texi: "031011879aa6b9a9b05d9d7addcfc26bc4f1d4a147541f356286a86c3b9c6c33",
            tex: "dabd69c4a031eef28f5cf2c9ef6c08db83e691877e7240e7254dd4a8b127ae47",
            odt: "41a82d01d052a7a45ec4b2d29076901eb5e94cca73a99cc931f8a06c94afb5b6",
          },
          "fr-fr": {
            txt: "e426f69e8c879c410537ee9ab6a1ba9ce9ff6437ee7cbdfd162a98bc0976f583",
            md: "9fe24bf0c9983fc5ee7a7c23f26b8c2a29b456c35c74ae6839fc71e818f08c40",
            rst: "c0370ac6ab83e9a1a7c86f6361d5a4997b6d41880807fb99b2f34c36d9291865",
            texi: "1d56e92b79d482850c85e82ee690c0c91409d8c821e5869e7b5837fc23cdf671",
            tex: "a229f5b3c914decee5b4fdc5551dcc1583ff7ed3e803bbeaa972aca4655af764",
            odt: "b4640d775304fc164982272fcc2fda176da1937e7e002def7e8d057329d2ad28",
          },
        },
      },
    },
  },
  "pmp-sbssl": {
    slug: "pmp-sbssl",
    shortName: "PMP-SBsSL",
    fullName: "Progmasoft Public Simplified BSD-style Source License",
    latestVersion: "1.0",
    repoUrl: "https://github.com/Progmasoft/pmp-sbssl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: true,
      closedSource: true,
      modify: true,
      redistribute: true,
      preserveCopyright: false,
      preserveLicense: false,
      patentClause: "none",
      patentRetaliation: false,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: true,
    },
    copy: {
      "en-US": {
        summary:
          "Ultra-permissive simplified BSD-style license requiring no copyright or license notice preservation and containing no patent clause, while keeping non-endorsement and warranty disclaimers.",
        whenToChoose:
          "Choose PMP-SBsSL 1.0 for small libraries, snippets, templates, or embedded code where zero attribution and notice-bundling overhead is desired, while still protecting author and contributor names from unauthorized endorsement.",
        guide: [
          {
            heading: "Permissions",
            body: "You may use, copy, modify, merge, publish, distribute, sell, and sublicense the software in source or binary form for any commercial or closed-source purpose, without retaining copyright notices, license text, or change notes.",
          },
          {
            heading: "No Notice or Patent Clauses",
            body: "Unlike PMP-BsSL 1.0, PMP-SBsSL 1.0 removes notice preservation requirements and omits patent grant and retaliation clauses for maximum brevity.",
          },
          {
            heading: "Non-Endorsement Scope Limit",
            body: "The license grants no right to use the names, trademarks, or logos of the copyright holder or contributors to endorse or promote derived products without prior written permission.",
          },
          {
            heading: "Moral Rights and Liability",
            body: "To the extent permitted by applicable law, moral rights are waived or not asserted where needed to exercise the granted rights, and the software is provided as-is without warranty or liability.",
          },
        ],
        faq: [
          {
            question: "Do I have to include the license text in binary distributions?",
            answer: "No. PMP-SBsSL 1.0 does not require preserving copyright notices or reproducing the license text in copies or binaries.",
          },
          {
            question: "How is PMP-SBsSL 1.0 different from 0BSD or MIT-0?",
            answer: "Like 0BSD and MIT-0, PMP-SBsSL 1.0 removes notice-preservation requirements, but it explicitly retains a non-endorsement scope limitation protecting the copyright holder and contributors and includes civil-law-aware severability and moral-rights language.",
          },
          {
            question: "Does PMP-SBsSL 1.0 include a patent grant?",
            answer: "No. If you need an explicit patent grant and defensive patent retaliation, use PMP-BsSL 1.0 instead.",
          },
          {
            question: "Which language is legally binding?",
            answer: "The English (en-US) text is the sole canonical and legally binding version. The French (fr-FR) text is an official informative translation.",
          },
          {
            question: "Why is the license text itself under CC-BY-ND-4.0?",
            answer: "CC-BY-ND-4.0 keeps the license text uniform under the PMP-SBsSL 1.0 name. Replacing <YEAR> and <COPYRIGHT HOLDER> when adopting it is explicitly permitted.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Licence permissive simplifiée de style BSD sans obligation de conserver les mentions ni clause de brevet, tout en préservant l'interdiction d'approbation non autorisée et l'exclusion de garantie.",
        whenToChoose:
          "Choisissez PMP-SBsSL 1.0 pour des bibliothèques légères, extraits ou modèles lorsque vous souhaitez supprimer toute charge de reproduction des mentions tout en protégeant les noms des auteurs contre toute promotion non autorisée.",
        guide: [
          {
            heading: "Autorisations",
            body: "Vous pouvez utiliser, copier, modifier, fusionner, publier, distribuer, vendre et concéder en sous-licence le logiciel sous forme source ou binaire à toute fin commerciale ou propriétaire, sans obligation de conserver les mentions ni d'indiquer vos modifications.",
          },
          {
            heading: "Sans obligation de mention ni clause de brevet",
            body: "Contrairement à PMP-BsSL 1.0, PMP-SBsSL 1.0 supprime l'obligation de conservation des mentions et ne comporte pas de clause de brevet afin de rester aussi concise que possible.",
          },
          {
            heading: "Limite de non-approbation",
            body: "La licence n'accorde aucun droit d'utiliser les noms, marques ou logos du titulaire des droits ou des contributeurs pour approuver ou promouvoir des produits dérivés sans autorisation écrite préalable.",
          },
          {
            heading: "Droits moraux et responsabilité",
            body: "Dans la mesure permise par la loi applicable, le titulaire renonce aux droits moraux ou s'engage à ne pas les exercer pour permettre l'usage prévu, et le logiciel est fourni en l'état sans garantie ni responsabilité.",
          },
        ],
        faq: [
          {
            question: "Dois-je inclure le texte de la licence dans une distribution binaire ?",
            answer: "Non. PMP-SBsSL 1.0 n'exige ni la conservation des mentions de droit d'auteur ni la reproduction du texte de la licence.",
          },
          {
            question: "Quelle différence avec 0BSD ou MIT-0 ?",
            answer: "Comme 0BSD et MIT-0, PMP-SBsSL 1.0 supprime la charge de conservation des mentions, mais conserve explicitement la limite de non-approbation ainsi que des clauses adaptées au droit civil (divisibilité et droits moraux).",
          },
          {
            question: "PMP-SBsSL 1.0 inclut-elle une licence de brevet ?",
            answer: "Non. Pour une concession de brevet explicite avec clause de réciprocité défensive, utilisez PMP-BsSL 1.0.",
          },
          {
            question: "Quelle langue fait juridiquement foi ?",
            answer: "La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant. La version française (fr-FR) est une traduction officielle fournie à titre informatif.",
          },
          {
            question: "Pourquoi le texte de la licence est-il lui-même sous CC-BY-ND-4.0 ?",
            answer: "CC-BY-ND-4.0 garantit l'intégrité du texte sous le nom PMP-SBsSL 1.0. Le remplacement des champs <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption est expressément autorisé.",
          },
        ],
      },
    },
    versions: {
      "1.0": {
        id: "1.0",
        spdx: "LicenseRef-PMP-SBsSL-1.0-only",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-sbssl/1.0",
        texts: {
          "en-us": pmpSbsslEn,
          "fr-fr": pmpSbsslFr,
        },
        checksums: {
          "en-us": {
            txt: "5fd3ede1977e60560e674d7d7def50d1fea155286837d1e0ba8fbe6f0e49504e",
            md: "8f92e529d666a3f179958dd2e4f80dd4318541f16331702ce343ee95baacb195",
            rst: "3f34cc2bda63331fe94ccbfcb217d1dce36fe25673ea700ccdc78f63dfc85b64",
            texi: "f64f00fd21cf69f43991e25eeaf7b2b0b9481f191d07b973ec94ad31e7fe9bc7",
            tex: "b361d754a6f4cce5f95dadfd851c06bccbf75bfbadea7d6a9a0577d021ff19e7",
            odt: "b8df5881f9a35c17de8cdc0f3b8c25fbb84e2b6dacc741406d2b95278025e0bf",
          },
          "fr-fr": {
            txt: "edb9b93dbaa465ef0a16621f14e0bb60b06d7a6b1415ed1afb149bb4cc7740ed",
            md: "4387abcacafa076e5fd5deeaaf654a781b3d9f17783ce113f3a7f67738450b70",
            rst: "a2592c6e53236ed4ff3ea0c9c689be173c1d0caa8d92ecb3302b433ff8e8b1fa",
            texi: "59e098dd8b5768d8f30fc06d1368e7d2b0443edd32c9bfed9e7d3028f363c1ad",
            tex: "5839a31d38d97908fa1ecfcba8e67df463f8405d4d33b729c77e2f00c935ba16",
            odt: "f8ddbd0946a8daa07cf5444e281e84fb99dea8398053abdeb617854cbe15bd41",
          },
        },
      },
    },
  },
};

export const licenseSlugs: readonly LicenseSlug[] = ["pmp-bssl", "pmp-sbssl"];

export function isLicenseSlug(value: string): value is LicenseSlug {
  return Object.prototype.hasOwnProperty.call(licenses, value);
}

export function isLicenseVersion(
  slug: LicenseSlug,
  version: string,
): version is LicenseVersionId {
  return Object.prototype.hasOwnProperty.call(licenses[slug].versions, version);
}

export function isLicenseSection(value: string): value is LicenseSection {
  return (licenseSections as readonly string[]).includes(value);
}

export function licenseCopyFor(
  license: LicenseDefinition,
  locale: Locale,
): LicenseLocalizedCopy {
  return locale === "fr-FR" ? license.copy["fr-FR"] : license.copy["en-US"];
}

export function licenseStorageUrl(
  slug: LicenseSlug,
  version: LicenseVersionId,
  textLocale: LicenseTextLocale,
  format: LicenseFormat,
): string {
  return `https://storage.progmasoft.com/license/${textLocale}/${slug}/${version}/LICENSE-${version}.${format}`;
}

export function licenseChecksumsUrl(
  slug: LicenseSlug,
  version: LicenseVersionId,
  textLocale: LicenseTextLocale,
): string {
  return `https://storage.progmasoft.com/license/${textLocale}/${slug}/${version}/SHA256SUMS`;
}

function trimmed(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
}

/**
 * Maps public paths on license.progmasoft.com to the internal /licenses tree.
 */
export function licenseRoute(pathname: string): string | null {
  const path = trimmed(pathname);
  if (path === "/") {
    return "/licenses";
  }
  const parts = path.slice(1).split("/");
  const slug = parts[0] ?? "";
  if (!isLicenseSlug(slug)) {
    return null;
  }
  if (parts.length === 1) {
    return `/licenses/${slug}`;
  }
  const version = parts[1] ?? "";
  if (!isLicenseVersion(slug, version)) {
    return null;
  }
  if (parts.length === 2) {
    return `/licenses/${slug}/${version}`;
  }
  const section = parts[2] ?? "";
  if (parts.length === 3 && isLicenseSection(section)) {
    return `/licenses/${slug}/${version}/${section}`;
  }
  return null;
}

export function licenseSitemapUrls(): string[] {
  const urls: string[] = ["https://license.progmasoft.com/"];
  for (const slug of licenseSlugs) {
    urls.push(`https://license.progmasoft.com/${slug}`);
    const def = licenses[slug];
    for (const version of Object.keys(def.versions) as LicenseVersionId[]) {
      urls.push(`https://license.progmasoft.com/${slug}/${version}`);
      for (const section of licenseSections) {
        urls.push(
          `https://license.progmasoft.com/${slug}/${version}/${section}`,
        );
      }
    }
  }
  return urls;
}
