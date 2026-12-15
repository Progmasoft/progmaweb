// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { restrictedLicenses } from "./license-restricted-1-1.ts";
import {
  pmpBssl11En,
  pmpBssl11Fr,
  pmpSbssl11En,
  pmpSbssl11Fr,
} from "./license-texts-1-1.ts";
import type { Locale } from "./localization.ts";

export type LicenseSlug =
  | "pmp-bssl"
  | "pmp-sbssl"
  | "pmp-nrl"
  | "pmp-nd-bssl"
  | "pmp-nc-bssl"
  | "pmp-ndnc-bssl";
export type LicenseTrack = "open-source" | "source-available";
export type LicenseVersionId = "1.0" | "1.1";
export type LicenseSection = "guide" | "faq" | "compatibility" | "adopt";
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
  "compatibility",
  "adopt",
];

export interface LicenseMatrix {
  commercial: boolean;
  closedSource: boolean;
  modify: boolean;
  redistribute: boolean;
  preserveCopyright: boolean;
  preserveLicense: boolean;
  patentClause: "comprehensive" | "unconditional" | "none";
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
  spdxOrLater?: string;
  releasedAt: string;
  canonicalUrl: string;
  texts: Record<LicenseTextLocale, string>;
  checksums: Record<LicenseTextLocale, Record<LicenseFormat, string>>;
}

export interface LicenseDefinition {
  slug: LicenseSlug;
  track: LicenseTrack;
  accent: "teal" | "slate" | "green" | "blue" | "orange" | "violet";
  shortName: string;
  fullName: string;
  latestVersion: LicenseVersionId;
  repoUrl: string;
  textLicense: string;
  textLicenseUrl: string;
  matrix: LicenseMatrix;
  copy: Record<"en-US" | "fr-FR", LicenseLocalizedCopy>;
  versions: Partial<Record<LicenseVersionId, LicenseVersion>>;
}

const pmpBsslEn = `Progmasoft Public BSD-style Source License, Version 1.0 (PMP-BsSL 1.0)
Canonical URL: https://license.progmasoft.com/pmp-bssl/1.0

Copyright (c) <YEAR> <COPYRIGHT HOLDER>

1. Definitions

"Software" means the source code, object code, documentation, and other files made available under this License.

"Licensor" means the copyright holder or entity authorized by the copyright holder that is granting this License.

"Contributor" means the Licensor and any individual or legal entity on behalf of whom a Contribution has been received by the Licensor and subsequently incorporated within the Software.

"Contribution" means any work of authorship, including the original version of the Software and any modifications or additions to that Software, that is intentionally submitted to the Licensor for inclusion in the Software by the copyright owner or by an individual or legal entity authorized to submit on behalf of the copyright owner. For the purposes of this definition, "submitted" means any form of electronic, verbal, or written communication sent to the Licensor or its representatives for the purpose of discussing and improving the Software, excluding communication that is conspicuously marked or otherwise designated in writing by the copyright owner as "Not a Contribution."

"You" (or "Your") means an individual or legal entity exercising permissions granted by this License.

2. Grant of Copyright License and Contributions

(a) Copyright Grant. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to use, copy, reproduce, modify, prepare derivative works of, publicly display, publicly perform, distribute (in source or binary form), sell, and sublicense the Software and any derivative works, for any purpose, including commercial and proprietary (closed-source) purposes. You are not required to mark or state any modifications You make to the Software.

(b) Sublicensing Limits. Any sublicense You grant may not remove or weaken the disclaimers or non-endorsement limitations of this License as applied to the Licensor or Contributors, and may not grant patent rights broader than those You received under Section 4.

(c) Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Software by You to the Licensor shall be licensed under the terms and conditions of this License, without any additional terms or conditions. Submitting a Contribution does not transfer copyright ownership; You retain ownership of Your Contribution and warrant only that You have the authority to grant the licenses herein for Your Contribution. The Licensor is under no obligation to review, accept, or incorporate any Contribution, and the copyright and patent licenses granted by a Contributor with respect to a Contribution apply upon its incorporation into the Software or its distribution by the Contributor under this License.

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

7. Future Versions, Severability, and Canonical Language

If the copyright holder designates the Software under LicenseRef-PMP-BsSL-1.0-or-later, You may, at Your option, follow the terms and conditions either of this Version 1.0 or of any later version published by Progmasoft.

If any provision of this License is held invalid or unenforceable under applicable law, that provision shall be limited or reformed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect.

The English (en-US) version of this License is the sole canonical and legally binding text. Any translation is provided for convenience only and has no legal effect in the event of a discrepancy.

---
License of this license text: CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
You may replace <YEAR> and <COPYRIGHT HOLDER> when adopting this License for a work; no other modifications to the license text are permitted.`;

const pmpBsslFr = `Progmasoft Public BSD-style Source License, Version 1.0 (PMP-BsSL 1.0)
URL canonique : https://license.progmasoft.com/pmp-bssl/1.0

AVERTISSEMENT : Ce texte est une traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant en cas de divergence.

Copyright (c) <ANNÉE> <TITULAIRE DES DROITS D'AUTEUR>

1. Définitions

« Logiciel » désigne le code source, le code objet, la documentation et les autres fichiers mis à disposition sous la présente Licence.

« Concédant » désigne le titulaire des droits d'auteur ou l'entité autorisée par celui-ci qui accorde la présente Licence.

« Contributeur » désigne le Concédant ainsi que toute personne physique ou morale au nom de laquelle une Contribution a été reçue par le Concédant puis intégrée au Logiciel.

« Contribution » désigne toute œuvre de l'esprit, y compris la version originale du Logiciel et toute modification ou ajout à celui-ci, soumise intentionnellement au Concédant en vue de son inclusion dans le Logiciel par le titulaire des droits d'auteur ou par une personne physique ou morale autorisée à soumettre en son nom. Aux fins de cette définition, « soumise » désigne toute forme de communication électronique, verbale ou écrite adressée au Concédant ou à ses représentants dans le but de discuter et d'améliorer le Logiciel, à l'exclusion des communications manifestement marquées ou désignées par écrit par le titulaire des droits comme « Not a Contribution » (Non-contribution).

« Vous » (ou « Votre ») désigne toute personne physique ou morale exerçant les droits accordés par la présente Licence.

2. Concession de licence de droit d'auteur et Contributions

(a) Licence de droit d'auteur. Sous réserve des termes et conditions de la présente Licence, chaque Contributeur Vous accorde par les présentes une licence de droit d'auteur perpétuelle, mondiale, non exclusive, gratuite, libre de redevances et irrévocable pour utiliser, copier, reproduire, modifier, créer des œuvres dérivées, afficher publiquement, exécuter publiquement, distribuer (sous forme source ou binaire), vendre et concéder en sous-licence le Logiciel et toute œuvre dérivée, à quelque fin que ce soit, y compris à des fins commerciales et propriétaires (code fermé). Vous n'êtes pas tenu d'indiquer ou de signaler les modifications que Vous apportez au Logiciel.

(b) Limites de la sous-licence. Aucune sous-licence que Vous accordez ne peut supprimer ni affaiblir les clauses d'exclusion de garantie, de limitation de responsabilité ou de non-approbation de la présente Licence à l'égard du Concédant ou des Contributeurs, ni accorder des droits de brevet plus étendus que ceux que Vous avez reçus au titre de l'article 4.

(c) Soumission de Contributions. Sauf indication contraire explicite de Votre part, toute Contribution soumise intentionnellement par Vous au Concédant en vue de son inclusion dans le Logiciel est concédée sous les termes et conditions de la présente Licence, sans aucune condition supplémentaire. La soumission d'une Contribution n'emporte aucun transfert de propriété des droits d'auteur ; Vous conservez la propriété de Votre Contribution et déclarez uniquement disposer de l'autorité nécessaire pour accorder les licences prévues aux présentes. Le Concédant n'a aucune obligation d'examiner, d'accepter ou d'intégrer une Contribution, et les licences de droit d'auteur et de brevet accordées par un Contributeur au titre d'une Contribution s'appliquent dès son intégration dans le Logiciel ou sa distribution par le Contributeur sous la présente Licence.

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

7. Versions ultérieures, divisibilité et langue canonique

Si le titulaire des droits d'auteur place le Logiciel sous LicenseRef-PMP-BsSL-1.0-or-later, Vous pouvez, à Votre choix, suivre les termes et conditions de la présente Version 1.0 ou de toute version ultérieure publiée par Progmasoft.

Si une disposition quelconque de la présente Licence est jugée invalide ou inapplicable en vertu de la loi applicable, cette disposition sera limitée ou réformée dans la stricte mesure nécessaire pour la rendre applicable, et les autres dispositions resteront pleinement en vigueur.

La version anglaise (en-US) de la présente Licence est le seul texte canonique et juridiquement contraignant. Toute traduction est fournie par commodité uniquement et n'a aucun effet juridique en cas de divergence.

---
Licence du présent texte de licence : CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
Vous pouvez remplacer <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption de la présente Licence pour une œuvre ; aucune autre modification du texte de la licence n'est autorisée.`;

const pmpSbsslEn = `Progmasoft Public Simplified BSD-style Source License, Version 1.0 (PMP-SBsSL 1.0)
Canonical URL: https://license.progmasoft.com/pmp-sbssl/1.0

Copyright (c) <YEAR> <COPYRIGHT HOLDER>

1. Grant of Rights

Permission is hereby granted, free of charge, to any individual or legal entity obtaining a copy of this software and associated documentation files (the "Software"), to use, copy, reproduce, modify, merge, publish, distribute (in source or binary form), sell, and sublicense copies of the Software and derivative works, for any purpose, including commercial and proprietary (closed-source) purposes, without any requirement to retain copyright notices, reproduce this license text, or state modifications.

To the greatest extent permitted by, but not in contravention of, applicable law, the copyright holder waives, or where waiver is not legally effective under applicable law, grants a limited, non-exclusive, royalty-free authorization to exercise and agrees not to assert, any moral rights (including rights of attribution and integrity) solely to the limited extent strictly necessary to enable You to exercise the rights granted under this Section 1 without attribution or notice requirements. Nothing in this License limits any non-waivable moral right that cannot lawfully be waived, authorized, or restricted under applicable law.

2. Non-Endorsement

Nothing in this License grants any right to use the names, trademarks, service marks, or logos of the copyright holder or contributors to endorse or promote products derived from this Software without specific prior written permission.

3. Disclaimer of Warranty and Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

4. Future Versions, Severability, and Canonical Language

If the copyright holder designates the Software under LicenseRef-PMP-SBsSL-1.0-or-later, You may, at Your option, follow the terms and conditions either of this Version 1.0 or of any later version published by Progmasoft.

If any provision of this License is held invalid or unenforceable under applicable law, that provision shall be limited or reformed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect.

The English (en-US) version of this License is the sole canonical and legally binding text. Any translation is provided for convenience only and has no legal effect in the event of a discrepancy.

---
License of this license text: CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
You may replace <YEAR> and <COPYRIGHT HOLDER> when adopting this License for a work; no other modifications to the license text are permitted.`;

const pmpSbsslFr = `Progmasoft Public Simplified BSD-style Source License, Version 1.0 (PMP-SBsSL 1.0)
URL canonique : https://license.progmasoft.com/pmp-sbssl/1.0

AVERTISSEMENT : Ce texte est une traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant en cas de divergence.

Copyright (c) <ANNÉE> <TITULAIRE DES DROITS D'AUTEUR>

1. Concession de droits

L'autorisation est accordée par les présentes, gratuitement, à toute personne physique ou morale obtenant une copie de ce logiciel et des fichiers de documentation associés (le « Logiciel »), d'utiliser, copier, reproduire, modifier, fusionner, publier, distribuer (sous forme source ou binaire), vendre et concéder en sous-licence des copies du Logiciel et des œuvres dérivées, à quelque fin que ce soit, y compris à des fins commerciales et propriétaires (code fermé), sans aucune obligation de conserver les mentions de droit d'auteur, de reproduire le présent texte de licence ou d'indiquer les modifications.

Dans toute la mesure permise par la loi applicable et sans y contrevenir, le titulaire des droits d'auteur renonce à ses droits moraux ou, lorsque la renonciation n'est pas juridiquement opposable en vertu de la loi applicable, accorde une autorisation limitée, non exclusive et gratuite d'exercer et s'engage à ne pas invoquer ses droits moraux (y compris les droits de paternité et de respect de l'œuvre) uniquement dans la stricte mesure nécessaire pour Vous permettre d'exercer les droits accordés au présent article 1 sans obligation d'attribution ni de mention. Aucune disposition de la présente Licence ne limite un droit moral inaliénable qui ne peut légalement faire l'objet d'une renonciation, d'une autorisation ou d'une restriction en vertu de la loi applicable.

2. Absence d'approbation et de promotion

La présente Licence n'accorde aucun droit d'utiliser les noms, marques, marques de service ou logos du titulaire des droits d'auteur ou des contributeurs pour approuver ou promouvoir des produits dérivés de ce Logiciel sans autorisation écrite préalable et spécifique.

3. Exclusion de garantie et limitation de responsabilité

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, LE LOGICIEL EST FOURNI « EN L'ÉTAT », SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU IMPLICITE, Y COMPRIS, SANS S'Y LIMITER, LES GARANTIES DE QUALITÉ MARCHANDE, D'ADÉQUATION À UN USAGE PARTICULIER, DE TITRE ET D'ABSENCE DE CONTREFAÇON.

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, EN AUCUN CAS LE TITULAIRE DES DROITS D'AUTEUR OU LES CONTRIBUTEURS NE POURRONT ÊTRE TENUS RESPONSABLES DE TOUT DOMMAGE DIRECT, INDIRECT, ACCESSOIRE, SPÉCIAL, EXEMPLAIRE OU CONSÉCUTIF (Y COMPRIS, SANS S'Y LIMITER, L'ACQUISITION DE BIENS OU SERVICES DE SUBSTITUTION, LA PERTE D'USAGE, DE DONNÉES OU DE BÉNÉFICES, OU L'INTERRUPTION D'ACTIVITÉ), QUELLE QU'EN SOIT LA CAUSE ET QUEL QUE SOIT LE FONDEMENT JURIDIQUE DE LA RESPONSABILITÉ, CONTRACTUELLE, SANS FAUTE OU DÉLICTUELLE (Y COMPRIS LA NÉGLIGENCE OU AUTRE), DÉCOULANT DE QUELQUE MANIÈRE QUE CE SOIT DE L'UTILISATION DE CE LOGICIEL, MÊME S'ILS ONT ÉTÉ AVISÉS DE LA POSSIBILITÉ D'UN TEL DOMMAGE.

4. Versions ultérieures, divisibilité et langue canonique

Si le titulaire des droits d'auteur place le Logiciel sous LicenseRef-PMP-SBsSL-1.0-or-later, Vous pouvez, à Votre choix, suivre les termes et conditions de la présente Version 1.0 ou de toute version ultérieure publiée par Progmasoft.

Si une disposition quelconque de la présente Licence est jugée invalide ou inapplicable en vertu de la loi applicable, cette disposition sera limitée ou réformée dans la stricte mesure nécessaire pour la rendre applicable, et les autres dispositions resteront pleinement en vigueur.

La version anglaise (en-US) de la présente Licence est le seul texte canonique et juridiquement contraignant. Toute traduction est fournie par commodité uniquement et n'a aucun effet juridique en cas de divergence.

---
Licence du présent texte de licence : CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
Vous pouvez remplacer <ANNÉE> et <TITULAIRE DES DROITS D'AUTEUR> lors de l'adoption de la présente Licence pour une œuvre ; aucune autre modification du texte de la licence n'est autorisée.`;

export const licenses: Record<LicenseSlug, LicenseDefinition> = {
  "pmp-bssl": {
    slug: "pmp-bssl",
    track: "open-source",
    accent: "teal",
    shortName: "PMP-BsSL",
    fullName: "Progmasoft Public BSD-style Source License",
    latestVersion: "1.1",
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
      "1.1": {
        id: "1.1",
        spdx: "LicenseRef-PMP-BsSL-1.1-only",
        spdxOrLater: "LicenseRef-PMP-BsSL-1.1-or-later",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-bssl/1.1",
        texts: {
          "en-us": pmpBssl11En,
          "fr-fr": pmpBssl11Fr,
        },
        checksums: {
          "en-us": {
            txt: "f6d00e1bbdcc86b8d6cda3b0b9c5d7b6a152c0e9e7fbb72da55c820785b5a4fb",
            md: "505463bd087b43cf3480dba34eb294b21b9bd6c047b7221a2bc2d76c15326655",
            rst: "e12360889b0559b4302ea339b0db78539f9e66e48f1cab90631e9624df083697",
            texi: "6583ee66abf6543d86307852a858a318a0ecb7f0479b3b591c6d019107e18860",
            tex: "9650e9ada8c94de82da05a1f614ae6b9b4112f720557910a56a792f9fa5c8a6c",
            odt: "0cc30d721575f4ac6b13da1d6605306abc83734df7caa69956e50101cc980634",
          },
          "fr-fr": {
            txt: "68499ef433fe92b8555f0ec68c75f0e41b129559e9ffff311f9663cf6c5955ac",
            md: "714dfc47755e034bf9c7b152b3447202e3a8b4939b518436828b52e7e4954694",
            rst: "7f9f5d4a82b4a5d6147597b724d8f293f1f85371785b35f46e3eccb473b5c8c0",
            texi: "1b4f2ca56a5267c73e792b8e5f6bb58f0c94ee32b456844b8d496ab8f6b4be81",
            tex: "83ad2f73d0b02b1f8da60108ee8eee62ca2cd05c5f4fd5e90427658de020ab10",
            odt: "d5243dc45cc9f904565eec7fd302dbf7c268f89a376fe1c635e0a38c1d88fd98",
          },
        },
      },
      "1.0": {
        id: "1.0",
        spdx: "LicenseRef-PMP-BsSL-1.0-only",
        spdxOrLater: "LicenseRef-PMP-BsSL-1.0-or-later",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-bssl/1.0",
        texts: {
          "en-us": pmpBsslEn,
          "fr-fr": pmpBsslFr,
        },
        checksums: {
          "en-us": {
            txt: "bc35baa69b12d9f20c37eb4f9144408db7410cc73afac7af42fcb8f375f66517",
            md: "3b5319774b22bd3288585ef19d7a1604bd6e51f7169a58492c77eff92553d9ef",
            rst: "156a134e20c9870a6e758e6638cdaac88e56262d8fbcd8be7aa339af0eadc8ab",
            texi: "688e189bf02ea3475e38c3e975f76c31df71fbd07d9c35f1fbc08fb9222c0466",
            tex: "edd6e54154ef86d037dcdbfea74c6f3f89b9248748c481890ad71c80342c46c5",
            odt: "9860f634911d4ab8a86236dc3b49b6dcf780398a55e0a7ad5bc5e008a0e91976",
          },
          "fr-fr": {
            txt: "a064289f883613940b9cea600770fd0bd058787e5e7c8b1f28ba96d9833ee433",
            md: "887b6d49f9dec4c37fb981cfdd091d3a5616413a539349a8bb9e7d73e284d9a2",
            rst: "e16d1d14d2cbc9f92d8ef358b0b41ada1a05a3153b4f0fb4e35bafc948a0624e",
            texi: "d232266bc113b89cf8e060d0cafc182f7b4e5bd9f96929a03a27ff7323c55c33",
            tex: "eaf4743a065591814b71bef692c1ef4fd77966d29bcb4a8874d6a2e45c51bad2",
            odt: "8d7e197a7e9ebc2a1532dfa28d6739bb204fa67b508eff552cd3fdbd5b41b3d9",
          },
        },
      },
    },
  },
  "pmp-sbssl": {
    slug: "pmp-sbssl",
    track: "open-source",
    accent: "slate",
    shortName: "PMP-SBsSL",
    fullName: "Progmasoft Public Simplified BSD-style Source License",
    latestVersion: "1.1",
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
      "1.1": {
        id: "1.1",
        spdx: "LicenseRef-PMP-SBsSL-1.1-only",
        spdxOrLater: "LicenseRef-PMP-SBsSL-1.1-or-later",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-sbssl/1.1",
        texts: {
          "en-us": pmpSbssl11En,
          "fr-fr": pmpSbssl11Fr,
        },
        checksums: {
          "en-us": {
            txt: "41ddde81f10a2ae25eb5b8462d5bdc730fe5f556031ef3db07765fb8db41606c",
            md: "30c51ce4f2cbd462ce20cc7d37f6f7a32184ac8d037be6612b0e3432802d0f82",
            rst: "b2f2e3f9f83057607f44c8174aff79fa07d8dd375654ce61f52b9f30fed52b6c",
            texi: "c464a112d90678715024e50cf82614941e282d379548b980a7fdbeaab3fdeca5",
            tex: "ac2e630e746f23a7be05b32e2d85b4f8bfdfcf0a6f88c89e189ed6e3447e4293",
            odt: "ed82f07f0d8f28ca95bb610eecc0af717ad031a4e37a68fa57e5f000430b084c",
          },
          "fr-fr": {
            txt: "b170b6ff402d948d3a7c053529f18120af120b948cef80f9f80099ed91b608f7",
            md: "c768c747e5943da8d10b7861bbf0e18fbd74d7dbed4a8350ce4009d784d434fc",
            rst: "d67db3a898882eb04900554a48c715c7a83fd61d9fa0ef5f5ab05b9478a4c3e5",
            texi: "fb7f9e2fcfb24031c2d8d5e5016c49b0d2740ab070719904ced42335867877b8",
            tex: "01f4071600e13b349aa566f923183006d57050171620c1be36bb5cd5a55ff128",
            odt: "d0333ef091814c5e7ad73386b2aa656d90d8e8273fab910a28c7ea7f044b365e",
          },
        },
      },
      "1.0": {
        id: "1.0",
        spdx: "LicenseRef-PMP-SBsSL-1.0-only",
        spdxOrLater: "LicenseRef-PMP-SBsSL-1.0-or-later",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-sbssl/1.0",
        texts: {
          "en-us": pmpSbsslEn,
          "fr-fr": pmpSbsslFr,
        },
        checksums: {
          "en-us": {
            txt: "85c80d55ec63c31a4138c7a7d9a4b03971a0a6cd2bb7fdaea49a05098e0c37df",
            md: "cfee7600c8af880dc16ecf42d24e446e240fc7448f1d9fa7fafe3f5077c54544",
            rst: "e80bd97c2283d257eec57a16240c212171966dd6d50d3030c376364e4f8ce0be",
            texi: "d48b391233e85db66f715d6de0564872a9154028322e8aac4ff7b5b39d3cf22e",
            tex: "71ad4175055df34e95a41f5f509a89fe2fa27c8f0a1013520c7aef761d9cc43b",
            odt: "b55f0a6d420e3d997995f5c27536471a3d840613dd8bdc66501c6801fe8ec8aa",
          },
          "fr-fr": {
            txt: "5826ea3e9d6c9066c3b8306993c5667ce169cdf2c30cecd0e64f12023d07598b",
            md: "417dff0084db2f2b1c65417bccf656f43d1e0d2c5ecb70a08a1cba346839198d",
            rst: "eb9435698d90f36ac76f18186bf3512d1c08e9642faeaaa3a7685fdba3ed110b",
            texi: "902d80533e698035e3b210bec52fd436f0e8bef60c9ea56b7a18c11911ab5979",
            tex: "ca1d729b06b4a07da25f9102c416a4feb2744127cc501e70607356fb37e67a92",
            odt: "976b9fe86faef40546ac74466f15cc2e9a85e0f10395700f14ebcd3798ba92e8",
          },
        },
      },
    },
  },
  "pmp-nrl": {
    slug: "pmp-nrl",
    track: "open-source",
    accent: "green",
    shortName: "PMP-NRL",
    fullName: "Progmasoft Public No Rights License",
    latestVersion: "1.0",
    repoUrl: "https://github.com/Progmasoft/pmp-nrl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: true,
      closedSource: true,
      modify: true,
      redistribute: true,
      preserveCopyright: false,
      preserveLicense: false,
      patentClause: "unconditional",
      patentRetaliation: false,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: false,
    },
    copy: {
      "en-US": {
        summary:
          "Public domain dedication with an unconditional global copyright and patent fallback license — no attribution, notice, permission, or fee required.",
        whenToChoose:
          "Choose PMP-NRL 1.0 when you want to relinquish all copyright and patent restrictions globally (including jurisdictions where public domain waiver alone is unenforceable) while retaining warranty and liability disclaimers.",
        guide: [
          {
            heading: "Public domain dedication + unconditional fallback",
            body: "Section 1 waives copyright and related rights to the maximum extent permitted by law. Wherever a unilateral waiver is invalid or incomplete (such as many civil-law jurisdictions), Section 2 automatically grants an irrevocable, perpetual, worldwide, royalty-free, unconditional license to use, copy, modify, distribute, sell, and relicense the Software.",
          },
          {
            heading: "Unconditional patent grant",
            body: "Unlike CC0 1.0, Section 4 includes an explicit, irrevocable, worldwide, royalty-free patent license and covenant not to sue with no conditions or retaliation triggers.",
          },
          {
            heading: "No notices, no copyleft, warranty disclaimed",
            body: "Users do not need to preserve copyright notices, license texts, or state modifications, and may relicense under any open-source or proprietary license. Section 5 excludes trademarks, and Section 6 provides an AS IS warranty disclaimer and limitation of liability.",
          },
        ],
        faq: [
          {
            question: "How does PMP-NRL 1.0 differ from CC0 1.0?",
            answer:
              "CC0 1.0 explicitly excludes any patent license. PMP-NRL 1.0 pairs a public domain dedication and civil-law fallback license with an explicit unconditional patent license and covenant not to sue.",
          },
          {
            question: "How does PMP-NRL 1.0 differ from PMP-SBsSL 1.0?",
            answer:
              "PMP-SBsSL 1.0 retains a non-endorsement clause and does not include a patent grant. PMP-NRL 1.0 removes non-endorsement and adds an unconditional patent grant and public domain dedication.",
          },
          {
            question: "Is a copyright notice required in LICENSE?",
            answer:
              "No. PMP-NRL 1.0 requires no copyright notice or attribution; simply include the unmodified license text verbatim and declare SPDX-License-Identifier: LicenseRef-PMP-NRL-1.0.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Versement au domaine public assorti d'une licence mondiale inconditionnelle de substitution (droit d'auteur et brevets) — sans attribution, mention, autorisation ni frais.",
        whenToChoose:
          "Choisissez PMP-NRL 1.0 lorsque vous souhaitez renoncer à toute restriction de droit d'auteur et de brevet dans le monde entier (y compris dans les juridictions où la renonciation seule est inapplicable), tout en conservant l'exclusion de garantie et de responsabilité.",
        guide: [
          {
            heading: "Domaine public et licence de substitution inconditionnelle",
            body: "L'article 1 renonce aux droits d'auteur et droits voisins dans toute la mesure permise par la loi. Là où une renonciation unilatérale est invalide ou incomplète (notamment en droit civil), l'article 2 accorde automatiquement une licence mondiale, perpétuelle, irrévocable, gratuite et sans condition.",
          },
          {
            heading: "Licence de brevet inconditionnelle",
            body: "Contrairement à CC0 1.0, l'article 4 accorde explicitement une licence de brevet mondiale, perpétuelle, irrévocable et gratuite accompagnée d'un engagement de non-poursuite, sans aucune condition ni clause de réciprocité.",
          },
          {
            heading: "Aucune mention, aucun copyleft, garantie exclue",
            body: "Aucune mention de droit d'auteur ni de licence n'est requise, et chacun peut replacer le logiciel sous toute licence libre ou propriétaire. L'article 5 exclut les marques et l'article 6 fournit l'exclusion de garantie et la limitation de responsabilité.",
          },
        ],
        faq: [
          {
            question: "Quelle est la différence entre PMP-NRL 1.0 et CC0 1.0 ?",
            answer:
              "CC0 1.0 exclut explicitement toute licence de brevet. PMP-NRL 1.0 associe un versement au domaine public et une licence de substitution à une licence de brevet inconditionnelle et un engagement de non-poursuite.",
          },
          {
            question: "Quelle est la différence entre PMP-NRL 1.0 et PMP-SBsSL 1.0 ?",
            answer:
              "PMP-SBsSL 1.0 conserve une clause de non-approbation et ne contient pas de licence de brevet. PMP-NRL 1.0 supprime la non-approbation et ajoute une licence de brevet inconditionnelle ainsi qu'un versement au domaine public.",
          },
          {
            question: "Une mention de droit d'auteur est-elle requise dans LICENSE ?",
            answer:
              "Non. PMP-NRL 1.0 n'exige ni mention de droit d'auteur ni attribution ; il suffit d'inclure le texte de licence intact et de déclarer SPDX-License-Identifier: LicenseRef-PMP-NRL-1.0.",
          },
        ],
      },
    },
    versions: {
      "1.0": {
        id: "1.0",
        spdx: "LicenseRef-PMP-NRL-1.0",
        releasedAt: "2026-12-14",
        canonicalUrl: "https://license.progmasoft.com/pmp-nrl/1.0",
        texts: {
          "en-us": `Progmasoft Public No Rights License, Version 1.0 (PMP-NRL 1.0)
Canonical URL: https://license.progmasoft.com/pmp-nrl/1.0

1. Public Domain Dedication and Waiver

To the maximum extent permitted by applicable law, the person or entity that associated this License with this software and associated documentation files (the "Software") hereby waives, abandons, and surrenders all copyright and related or neighboring rights in the Software worldwide, and dedicates the Software to the public domain. No ownership monopoly, exclusivity, or restriction based on copyright is claimed.

2. Unconditional Public License Fallback

To the extent that the dedication or waiver in Section 1 is legally invalid, ineffective, or unenforceable in any jurisdiction, the licensor hereby grants to any person obtaining a copy of the Software a worldwide, perpetual, irrevocable, royalty-free, non-exclusive, transferable, and sublicensable license to exercise all rights in the Software without any conditions or restrictions whatsoever.

Without limitation, anyone may: (a) use, run, execute, study, perform, and display the Software; (b) copy, reproduce, publish, and distribute the Software, in source or object form; (c) modify, adapt, translate, and create derivative works of the Software; (d) sell, commercially exploit, or use the Software for any commercial or non-commercial purpose; and (e) relicense the Software or any derivative work under any license, whether open source or proprietary.

No permission, attribution, copyright notice, license notice, source-code disclosure, copyleft obligation, or fee is required.

3. Moral Rights

To the maximum extent permitted by applicable law, the licensor waives all moral rights in the Software. Where moral rights cannot be waived or assigned under applicable law, the licensor covenants not to assert or enforce such moral rights in any manner that restricts, interferes with, or prevents the exercise of any right granted by this License, to the maximum extent permitted by applicable law.

4. Unconditional Patent License and Covenant Not to Sue

To the maximum extent permitted by applicable law, the licensor hereby grants to any person obtaining a copy of the Software a worldwide, perpetual, irrevocable, royalty-free, non-exclusive, transferable, and sublicensable patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Software, under all patent claims owned or licensable by the licensor that are necessarily infringed by the Software or by its use, modification, or distribution. The licensor further covenants not to assert any such patent claims against any person for exercising any right under this License. No conditions apply to this patent grant.

5. Trademarks

This License does not grant or waive any rights in any trademarks, service marks, trade names, or logos of the licensor or any third party.

6. Disclaimer of Warranty and Limitation of Liability

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE LICENSOR OR ANY CONTRIBUTOR BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT, OR OTHERWISE, ARISING FROM, OUT OF, OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

7. Canonical Language and Severability

The English (en-US) version of this License is the sole canonical and legally binding text. Any translation, including the official French (fr-FR) translation, is provided for informational convenience only. If any provision of this License is held to be invalid or unenforceable under applicable law, such invalidity shall not affect the validity or enforceability of the remaining provisions, which shall continue in full force and effect.

---
License of this license text: CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
You may copy and distribute this license text verbatim, but you may not modify it.
`,
          "fr-fr": `Licence Publique Progmasoft Sans Droits, Version 1.0 (PMP-NRL 1.0)
URL canonique : https://license.progmasoft.com/pmp-nrl/1.0

AVERTISSEMENT : Ce texte est une traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant en cas de divergence.

1. Renonciation et versement au domaine public

Dans toute la mesure permise par la loi applicable, la personne ou l'entité qui a associé la présente Licence à ce logiciel et aux fichiers de documentation associés (le « Logiciel ») renonce par les présentes à tous les droits d'auteur et droits voisins sur le Logiciel dans le monde entier, les abandonne et verse le Logiciel dans le domaine public. Aucun monopole de propriété, aucune exclusivité ni aucune restriction fondée sur le droit d'auteur n'est revendiqué.

2. Licence publique inconditionnelle de substitution

Dans la mesure où le versement au domaine public ou la renonciation prévus à l'article 1 seraient juridiquement invalides, inefficaces ou inapplicables dans une juridiction quelconque, le concédant accorde par les présentes à toute personne obtenant une copie du Logiciel une licence mondiale, perpétuelle, irrévocable, libre de redevances, non exclusive, transférable et pouvant faire l'objet de sous-licences pour exercer tous les droits sur le Logiciel sans aucune condition ni restriction d'aucune sorte.

Sans limitation, toute personne peut : (a) utiliser, exécuter, étudier, représenter et afficher le Logiciel ; (b) copier, reproduire, publier et distribuer le Logiciel, sous forme de code source ou de code objet ; (c) modifier, adapter, traduire le Logiciel et créer des œuvres dérivées ; (d) vendre, exploiter commercialement ou utiliser le Logiciel à toute fin commerciale ou non commerciale ; et (e) placer le Logiciel ou toute œuvre dérivée sous une nouvelle licence de son choix, libre ou propriétaire.

Aucune autorisation, attribution, mention de droit d'auteur, mention de licence, divulgation de code source, obligation de copyleft ni rémunération n'est requise.

3. Droits moraux

Dans toute la mesure permise par la loi applicable, le concédant renonce à tous les droits moraux sur le Logiciel. Lorsque les droits moraux ne peuvent faire l'objet d'une renonciation ou d'une cession en vertu de la loi applicable, le concédant s'engage à ne pas invoquer ni faire valoir ces droits moraux d'une manière qui restreigne, entrave ou empêche l'exercice de tout droit accordé par la présente Licence, dans toute la mesure permise par la loi applicable.

4. Licence de brevet inconditionnelle et engagement de non-poursuite

Dans toute la mesure permise par la loi applicable, le concédant accorde par les présentes à toute personne obtenant une copie du Logiciel une licence de brevet mondiale, perpétuelle, irrévocable, libre de redevances, non exclusive, transférable et pouvant faire l'objet de sous-licences pour fabriquer, faire fabriquer, utiliser, offrir à la vente, vendre, importer et transférer de toute autre manière le Logiciel, au titre de toutes les revendications de brevet détenues ou susceptibles d'être concédées sous licence par le concédant qui sont nécessairement contrefaites par le Logiciel ou par son utilisation, sa modification ou sa distribution. Le concédant s'engage en outre à ne faire valoir aucune de ces revendications de brevet contre quiconque exerce un droit au titre de la présente Licence. Aucune condition ne s'applique à cette concession de brevet.

5. Marques

La présente Licence n'accorde ni n'abandonne aucun droit sur les marques de fabrique, marques de service, noms commerciaux ou logos du concédant ou de tout tiers.

6. Exclusion de garantie et limitation de responsabilité

LE LOGICIEL EST FOURNI « EN L'ÉTAT », SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU IMPLICITE, Y COMPRIS, SANS S'Y LIMITER, LES GARANTIES DE QUALITÉ MARCHANDE, D'ADÉQUATION À UN USAGE PARTICULIER, DE TITRE ET D'ABSENCE DE CONTREFAÇON.

DANS TOUTE LA MESURE PERMISE PAR LA LOI APPLICABLE, LE CONCÉDANT OU TOUT CONTRIBUTEUR NE POURRA EN AUCUN CAS ÊTRE TENU RESPONSABLE DE TOUTE RÉCLAMATION, DE TOUT DOMMAGE OU DE TOUTE AUTRE RESPONSABILITÉ, QUE CE SOIT DANS LE CADRE D'UNE ACTION CONTRACTUELLE, DÉLICTUELLE OU AUTRE, DÉCOULANT DU LOGICIEL, DE SON UTILISATION OU D'AUTRES OPÉRATIONS LIÉES AU LOGICIEL.

7. Langue canonique et divisibilité

La version anglaise (en-US) de la présente Licence constitue l'unique texte canonique et juridiquement contraignant. Toute traduction, y compris la traduction française officielle (fr-FR), est fournie uniquement à titre informatif. Si une disposition quelconque de la présente Licence est jugée invalide ou inapplicable en vertu de la loi applicable, cette invalidité n'affecte pas la validité ni l'applicabilité des autres dispositions, qui demeurent pleinement en vigueur.

---
Licence du présent texte de licence : CC-BY-ND-4.0 (https://creativecommons.org/licenses/by-nd/4.0/).
Vous pouvez copier et distribuer ce texte à l'identique, mais vous ne pouvez pas le modifier.
`,
        },
        checksums: {
          "en-us": {
            txt: "6416a89a1103114797c7133e6c4a299394b77f719e0b6d3835a0f2aadb8e7dd2",
            md: "17bca40fa44933cc5e841debf2e1f355eddb37f2699a9c398e8a4067e37c4386",
            rst: "37ea3da3b9e4588c324a5e5c2c334e070a3a1762351c5162bd3acb6d5eba119a",
            texi: "4f32e96d5d87b4974272dd36eb6fc3ae64d07ba7832a285dd0305fdbee6b2d4b",
            tex: "86885f4e16df5144f11be5faf2224b73afad2a3a4bc24568a3879fc9bcb3ed31",
            odt: "178f0d2b75bf326fc40c6d8d3b614625f4ec8425da23eb5f2b19f453e128af3b",
          },
          "fr-fr": {
            txt: "7e6b22d54ef9455e719bc5722038eb6a7d9a751d4d49fbb9859ddcb100c22c14",
            md: "465f014150abecd79020feecb694c957c5d03e14c9e4977aa6b57006ae8b3141",
            rst: "3456a5b493819702534d0e04a37fa617957dde035226b05de824437bea4f9b5d",
            texi: "ac9c9bd0f4aca901ac3a27a9ad6e2910065c05aa9397b359dd8d950c5199dddf",
            tex: "f3b4c9eb6d8112aedef77db13adb5ef73016920f9636e5a118033960f1380186",
            odt: "dd288fe5a8ca6c0f9c33511a1c467bc02a2374baf0e9f30830d04b6ee08db76c",
          },
        },
      },
    },
  },
  ...restrictedLicenses,
};

export const openSourceLicenseSlugs: readonly LicenseSlug[] = [
  "pmp-bssl",
  "pmp-sbssl",
  "pmp-nrl",
];

export const sourceAvailableLicenseSlugs: readonly LicenseSlug[] = [
  "pmp-nd-bssl",
  "pmp-nc-bssl",
  "pmp-ndnc-bssl",
];

export const licenseSlugs: readonly LicenseSlug[] = [
  ...openSourceLicenseSlugs,
  ...sourceAvailableLicenseSlugs,
];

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

export function licenseVersion(
  slug: LicenseSlug,
  version: LicenseVersionId,
): LicenseVersion {
  const found = licenses[slug].versions[version];
  if (!found) {
    throw new Error(`Unknown version ${version} for license ${slug}`);
  }
  return found;
}

export function latestLicenseVersion(def: LicenseDefinition): LicenseVersion {
  return licenseVersion(def.slug, def.latestVersion);
}

export function licenseVersionIds(def: LicenseDefinition): LicenseVersionId[] {
  return Object.keys(def.versions) as LicenseVersionId[];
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
