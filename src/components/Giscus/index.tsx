import React from 'react';
import { useGlobalState, Theme } from 'gatsby-theme-portfolio-minimal/src/context';

const GISCUS = {
    repo: 'mazenemam19/My-Personal-Website',
    repoId: 'R_kgDOI6lzng',
    category: 'General',
    categoryId: 'DIC_kwDOI6lzns4DOt2r',
};

interface GiscusProps {
    /** Article path, e.g. /blog/my-post — used as the per-article discussion key */
    term: string;
}

export function Giscus(props: GiscusProps): React.ReactElement {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const { globalState } = useGlobalState();
    const giscusTheme = globalState.theme === Theme.Dark ? 'dark' : 'light';

    React.useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const script = document.createElement('script');
        script.src = 'https://giscus.app/client.js';
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.setAttribute('data-repo', GISCUS.repo);
        script.setAttribute('data-repo-id', GISCUS.repoId);
        script.setAttribute('data-category', GISCUS.category);
        script.setAttribute('data-category-id', GISCUS.categoryId);
        script.setAttribute('data-mapping', 'pathname');
        script.setAttribute('data-term', props.term);
        script.setAttribute('data-strict', '0');
        script.setAttribute('data-reactions-enabled', '1');
        script.setAttribute('data-emit-metadata', '0');
        script.setAttribute('data-input-position', 'top');
        script.setAttribute('data-lang', 'en');
        script.setAttribute('data-theme', giscusTheme);
        container.appendChild(script);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    React.useEffect(() => {
        const iframe = containerRef.current?.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
        iframe?.contentWindow?.postMessage({ giscus: { setConfig: { theme: giscusTheme } } }, 'https://giscus.app');
    }, [giscusTheme]);

    return (
        <section aria-label="Comments" style={{ marginTop: '3rem' }}>
            <div ref={containerRef} />
        </section>
    );
}
