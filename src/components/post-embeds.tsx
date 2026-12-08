"use client";

import { useEffect, useRef } from "react";

type DisqusConfig = { page: { url: string; identifier: string } };
type DisqusBrowser = Window & {
  disqus_config?: (this: DisqusConfig) => void;
  DISQUS?: {
    reset(options: {
      reload: boolean;
      config: NonNullable<DisqusBrowser["disqus_config"]>;
    }): void;
  };
};

export function Comments({
  url,
  identifier,
}: {
  url: string;
  identifier: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thread = container.current;
    if (!thread) return;
    const browser = window as DisqusBrowser;
    let script: HTMLScriptElement | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const config = function (this: DisqusConfig) {
          this.page.url = url;
          this.page.identifier = identifier;
        };
        if (browser.DISQUS) {
          browser.DISQUS.reset({ reload: true, config });
          return;
        }
        browser.disqus_config = config;
        script = document.createElement("script");
        script.async = true;
        script.src = "https://tanakamawere.disqus.com/embed.js";
        document.head.appendChild(script);
      },
      { rootMargin: "240px" },
    );
    observer.observe(thread);
    return () => {
      observer.disconnect();
      script?.remove();
    };
  }, [url, identifier]);

  return (
    <div className="reading-comments">
      <div id="disqus_thread" ref={container} aria-label="Comments" />
      <noscript>
        Please enable JavaScript to view the{" "}
        <a href="https://disqus.com/?ref_noscript">
          comments powered by Disqus
        </a>
        .
      </noscript>
    </div>
  );
}

export function PollEmbed() {
  useEffect(() => {
    type PollCommand = ((...args: unknown[]) => void) & { q?: IArguments[] };
    const browser = window as Window & { QP?: string; qp?: PollCommand };
    browser.QP = "qp";
    if (!browser.qp) {
      const queue: PollCommand = function () {
        (queue.q ??= []).push(arguments);
      };
      browser.qp = queue;
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://scripts.poll-maker.com/3012/pollembed.js";
    document.body.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}
