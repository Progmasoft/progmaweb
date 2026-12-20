// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { productSlugs, products } from "./products.ts";

/**
 * progmasoft.com/llms.txt: what Progmasoft is today, in the Markdown form of
 * llmstxt.org, for language models and the tools that read the site for them.
 * Progmasoft's projects moved to the Canonique organization on GitHub on
 * 2026-12-20, so they are named with their own sites, not described here.
 */
export function llmsText(): string {
  const projects = productSlugs.map((slug) => {
    const product = products[slug];
    const site = product.site ? `${product.site}, ` : "";
    return `- ${product.name}: ${site}source ${product.source}.`;
  });
  return `# Progmasoft

> Progmasoft is not a company. Its projects moved to the Canonique organization on GitHub
> (github.com/Canonique) on 2026-12-20 and are developed there; this site keeps Progmasoft's account service, its news
> and its licenses.

## Projects, now at Canonique

${projects.join("\n")}

## Services

- [Progmasoft Account](https://account.progmasoft.com/): existing accounts keep working; new accounts are no longer
  accepted.
- [Progmasoft Console](https://console.progmasoft.com/): OAuth 2.1 and OpenID Connect clients for applications that
  sign people in with their Progmasoft Account. The Console and signing in with Progmasoft end on 2027-08-15.

## Optional

- [Progmasoft Public Licenses](https://license.progmasoft.com/): the PMP licenses, in canonical en-US and official
  fr-FR translations.
- [Privacy Policy](https://progmasoft.com/privacy)
- [Security Policy](https://progmasoft.com/security)
`;
}
