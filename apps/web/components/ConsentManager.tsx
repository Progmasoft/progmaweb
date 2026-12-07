// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { PreferenceControls } from "./PreferenceControls";
import {
  analyticsCookieNames,
  consentCookie,
  consentFromCookies,
  tagManagerContainer,
  type Consent,
} from "@/lib/consent";
import type { ConsentMessages } from "@/lib/consent-messages";
import type { Locale } from "@/lib/localization";
import { policyUrls } from "@/lib/policies";

/** The event the footer link sends to open the prompt again. */
export const consentOpenEvent = "progmasoft-consent-open";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

interface ConsentManagerProps {
  locale: Locale;
  nonce: string | undefined;
  messages: ConsentMessages;
  labels: { dark: string; language: string; light: string; theme: string };
}

let loaded = false;

/** The event the prompt sends when the answer changes in this tab. */
const consentChangeEvent = "progmasoft-consent-change";

/** Cross-tab channel for propagating consent changes immediately on the same origin. */
const consentChannelName = "progmasoft-consent";

function subscribe(onChange: () => void) {
  window.addEventListener(consentChangeEvent, onChange);
  const onVisible = () => {
    if (document.visibilityState === "visible") {
      onChange();
    }
  };
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onVisible);
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== "undefined") {
    channel = new BroadcastChannel(consentChannelName);
    channel.addEventListener("message", onChange);
  }
  return () => {
    window.removeEventListener(consentChangeEvent, onChange);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onVisible);
    channel?.close();
  };
}

/** The answer, "unanswered" before one, and "server" while the server renders. */
type Answer = "granted" | "denied" | "unanswered" | "server";

function readAnswer(): Answer {
  return consentFromCookies(document.cookie) ?? "unanswered";
}

function serverAnswer(): Answer {
  return "server";
}

/** The Arguments object of a call, which is what Google's tag reads. */
function argumentsOf(): IArguments {
  // eslint-disable-next-line prefer-rest-params
  return arguments;
}

/**
 * Loads Google Tag Manager, which loads the GA4 tag of the container. It runs
 * only after the visitor accepted. Advertising storage and signals are denied
 * before the container starts, so GA4 measures and nothing else.
 */
function loadTagManager(nonce: string | undefined) {
  if (loaded) {
    return;
  }
  loaded = true;
  const layer = (window.dataLayer = window.dataLayer ?? []);
  // The consent API of Google reads an Arguments object, not an array.
  layer.push(
    Reflect.apply(argumentsOf, undefined, [
      "consent",
      "default",
      {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      },
    ]) as IArguments,
  );
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  if (nonce) {
    script.nonce = nonce;
  }
  script.src = `https://www.googletagmanager.com/gtm.js?id=${tagManagerContainer}`;
  document.head.append(script);
}

/** Removes the cookies of Google Analytics from this host and the registrable domain. */
function removeAnalyticsCookies() {
  const host = location.hostname;
  for (const name of analyticsCookieNames(document.cookie)) {
    document.cookie = `${name}=; Path=/; Max-Age=0`;
    document.cookie = `${name}=; Path=/; Max-Age=0; Domain=.${host.split(".").slice(-2).join(".")}`;
  }
}

/** Immediately revokes Google Consent Mode and tears down analytics cookies in this tab. */
function revokeTagManager() {
  const layer = (window.dataLayer = window.dataLayer ?? []);
  layer.push(
    Reflect.apply(argumentsOf, undefined, [
      "consent",
      "update",
      {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      },
    ]) as IArguments,
  );
  removeAnalyticsCookies();
}

/** Broadcasts a consent change to other open tabs on the same origin. */
function broadcastConsent(consent: Consent) {
  if (typeof BroadcastChannel === "undefined") {
    return;
  }
  try {
    const channel = new BroadcastChannel(consentChannelName);
    channel.postMessage(consent);
    channel.close();
  } catch {
    // Ignore when BroadcastChannel is unavailable in restricted contexts.
  }
}

/**
 * The prompt that asks whether Google Analytics may run, shown on the public
 * hosts when the visitor has not answered, and again from the footer link.
 * Refusing is one click, like accepting, and the site works the same either
 * way. On the first visit it also offers the theme and the language.
 */
export function ConsentManager({ locale, nonce, messages, labels }: ConsentManagerProps) {
  const current = useSyncExternalStore(subscribe, readAnswer, serverAnswer);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    if (current === "granted") {
      loadTagManager(nonce);
    } else if (current === "denied" && (loaded || analyticsCookieNames(document.cookie).length > 0)) {
      revokeTagManager();
      location.reload();
    }
  }, [current, nonce]);

  useEffect(() => {
    const reopen = () => {
      setReopened(true);
    };
    window.addEventListener(consentOpenEvent, reopen);
    return () => {
      window.removeEventListener(consentOpenEvent, reopen);
    };
  }, []);

  function answer(consent: Consent) {
    document.cookie = consentCookie(consent, location.hostname, location.protocol === "https:");
    setReopened(false);
    broadcastConsent(consent);
    window.dispatchEvent(new Event(consentChangeEvent));
    if (consent === "denied" && (loaded || analyticsCookieNames(document.cookie).length > 0)) {
      // A refusal after an acceptance: update consent state, remove cookies,
      // and reload without the tag that is already running.
      revokeTagManager();
      location.reload();
    }
  }

  const firstVisit = current === "unanswered";
  if (current === "server" || (!firstVisit && !reopened)) {
    return null;
  }
  return (
    <section className="consent" role="dialog" aria-label={messages.title} aria-describedby="consent-text">
      <div className="consent-body">
        <p id="consent-text">
          {messages.text} <a href={policyUrls.privacy}>{messages.more}</a>
        </p>
      </div>
      <div className="consent-controls">
        {firstVisit ? (
          <div className="consent-preferences" aria-label={messages.preferences}>
            <PreferenceControls locale={locale} labels={labels} />
          </div>
        ) : null}
        <div className="consent-actions">
          <button type="button" className="button consent-button" onClick={() => {
              answer("denied");
            }}>
            {messages.reject}
          </button>
          <button type="button" className="button consent-button" onClick={() => {
              answer("granted");
            }}>
            {messages.accept}
          </button>
        </div>
      </div>
    </section>
  );
}

/** The footer link that opens the prompt again. */
export function ConsentSettingsLink({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="footer-link-button"
      onClick={() => {
        window.dispatchEvent(new Event(consentOpenEvent));
      }}
    >
      {label}
    </button>
  );
}
