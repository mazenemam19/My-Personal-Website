import React from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { Helmet } from 'react-helmet';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Page } from 'gatsby-theme-portfolio-minimal/src/components/Page';
import { Seo } from 'gatsby-theme-portfolio-minimal/src/components/Seo';
import { AuthorSnippet } from 'gatsby-theme-portfolio-minimal/src/components/AuthorSnippet';
import { ArticleTemplateData } from 'gatsby-theme-portfolio-minimal/src/templates/Article/data';
import * as classes from 'gatsby-theme-portfolio-minimal/src/templates/Article/style.module.css';
import * as end from './post_end.module.css';

require('gatsby-theme-portfolio-minimal/src/globalStyles/prism.css');

interface ArticleTemplateProps {
    pageContext: {
        article: ArticleTemplateData;
        listingPagePath: string;
        entityName?: string;
    };
}

interface Sibling {
    slug: string;
    title: string;
}

const SITE_URL = 'https://mazenemam19.vercel.app';

export default function ArticleTemplate(props: ArticleTemplateProps): React.ReactElement {
    const article = props.pageContext.article;
    const bannerImage = article.banner?.src?.childImageSharp?.gatsbyImageData.images.fallback?.src;

    // Full ordered list (newest first) to derive prev/next without build-time plumbing.
    const { allArticle } = useStaticQuery(graphql`
        query ArticleSiblingsQuery {
            allArticle(sort: { date: DESC }) {
                siblings: nodes {
                    slug
                    title
                }
            }
        }
    `);
    const siblings: Sibling[] = allArticle.siblings;
    const idx = siblings.findIndex((s) => s.slug === article.slug);
    // date DESC: index-1 = newer, index+1 = older
    const newer = idx > 0 ? siblings[idx - 1] : null;
    const older = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

    const canonicalUrl = `${SITE_URL}${article.slug}`;
    const shareText = encodeURIComponent(article.title);
    const shareUrl = encodeURIComponent(canonicalUrl);

    const articleJSONLD = [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description || undefined,
            datePublished: article.date,
            author: { '@type': 'Person', name: 'Mazen Emam', url: `${SITE_URL}/` },
            publisher: { '@type': 'Person', name: 'Mazen Emam' },
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
            ],
        },
    ];

    return (
        <>
            <Seo
                title={article.title}
                description={article.description || undefined}
                useTitleTemplate={true}
                image={bannerImage}
            />
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(articleJSONLD)}</script>
            </Helmet>
            <Page>
                <article className={classes.Article}>
                    <div className={classes.Breadcrumb}>
                        <Link
                            to={props.pageContext.listingPagePath}
                            title={`Back To All ${props.pageContext.entityName ?? 'Articles'}`}
                        >
                            <span className={classes.BackArrow}>&#10094;</span>
                            All {props.pageContext.entityName ?? 'Articles'}
                        </Link>
                    </div>
                    <section className={classes.Header}>
                        <span className={classes.Category}>{article.categories.join(' / ')}</span>
                        <h1>{article.title}</h1>
                        <div className={classes.Details}>
                            {article.date}
                            <span className={classes.ReadingTime}>{article.readingTime.text}</span>
                        </div>
                    </section>
                    {article.banner && article.banner.src && (
                        <section className={classes.Banner}>
                            <GatsbyImage
                                image={article.banner.src.childImageSharp.gatsbyImageData}
                                alt={article.banner.alt || `Image for ${article.title}`}
                                imgClassName={classes.BannerImage}
                            />
                            {article.banner.caption && (
                                <span
                                    className={classes.BannerCaption}
                                    dangerouslySetInnerHTML={{ __html: article.banner.caption }}
                                />
                            )}
                        </section>
                    )}
                    <section className={classes.Body}>
                        <div className={classes.Content} dangerouslySetInnerHTML={{ __html: article.body }} />
                        {article.keywords &&
                            article.keywords.map((keyword, key) => (
                                <span key={key} className={classes.Keyword}>
                                    {keyword}
                                </span>
                            ))}
                    </section>

                    {/* Share chips: the referral loop the 0-backlink report says we need. */}
                    <section aria-label="Share this article" className={end.ShareRow}>
                        <span className={end.ShareLabel}>Share</span>
                        <a
                            className={end.ShareChip}
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            in&nbsp;LinkedIn
                        </a>
                        <a className={end.ShareChip} href={`https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer">
                            𝕏&nbsp;Post
                        </a>
                        <a className={end.ShareChip} href={`${SITE_URL}/rss.xml`}>
                            ⊞&nbsp;RSS
                        </a>
                    </section>

                    {/* Prev/Next: no more dead ends at the scroll bottom. */}
                    {(newer || older) && (
                        <nav aria-label="Article navigation" className={end.Pager}>
                            {newer ? (
                                <Link to={newer.slug} className={end.PagerCard}>
                                    <span className={end.PagerDir}>← Newer</span>
                                    <span className={end.PagerTitle}>{newer.title}</span>
                                </Link>
                            ) : (
                                <span />
                            )}
                            {older && (
                                <Link to={older.slug} className={[end.PagerCard, end.PagerCardNext].join(' ')}>
                                    <span className={end.PagerDir}>Older →</span>
                                    <span className={end.PagerTitle}>{older.title}</span>
                                </Link>
                            )}
                        </nav>
                    )}

                    {/* Hire CTA: heading kept per Mazen's pick; author byline stays the theme's clean snippet below. */}
                    <section aria-label="Work with me" className={end.Cta}>
                        <h2 className={end.CtaTitle}>Want this kind of thinking on your team?</h2>
                        <p className={end.CtaText}>
                            I&apos;m open to new frontend roles in Germany — React, TypeScript, 4 years in production.
                        </p>
                        <p className={end.CtaActions}>
                            <a className={end.CtaPrimary} href={`${SITE_URL}/Mazen_Emam_Software_Engineer_Fulltime.pdf`}>
                                Download CV
                            </a>
                            <a className={end.CtaGhost} href="mailto:mazenemam19@proton.me">
                                mazenemam19@proton.me
                            </a>
                        </p>
                    </section>

                    <section className={classes.Footer}>
                        <AuthorSnippet />
                    </section>
                </article>
            </Page>
        </>
    );
}
