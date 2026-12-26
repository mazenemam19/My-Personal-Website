import React from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { Helmet } from 'react-helmet';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Page } from 'gatsby-theme-portfolio-minimal/src/components/Page';
import { Seo } from 'gatsby-theme-portfolio-minimal/src/components/Seo';
import { AuthorSnippet } from 'gatsby-theme-portfolio-minimal/src/components/AuthorSnippet';
import { ArticleTemplateData } from 'gatsby-theme-portfolio-minimal/src/templates/Article/data';
import * as classes from 'gatsby-theme-portfolio-minimal/src/templates/Article/style.module.css';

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

                    {/* Share strip: the referral loop the 0-backlink report says we need. */}
                    <section aria-label="Share this article" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '1.5rem 0' }}>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Share on LinkedIn
                        </a>
                        <a href={`https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer">
                            Share on X
                        </a>
                        <a href={`${SITE_URL}/rss.xml`}>RSS</a>
                    </section>

                    {/* Prev/Next: no more dead ends at the scroll bottom. */}
                    <nav aria-label="Article navigation" style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '2rem 0', flexWrap: 'wrap' }}>
                        <div>
                            {newer && (
                                <Link to={newer.slug}>
                                    &#8593; Newer: {newer.title}
                                </Link>
                            )}
                        </div>
                        <div>
                            {older && (
                                <Link to={older.slug}>
                                    &#8595; Older: {older.title}
                                </Link>
                            )}
                        </div>
                    </nav>

                    {/* Hire CTA at the moment of highest trust. */}
                    <section
                        aria-label="Work with me"
                        style={{
                            border: '1px solid var(--primary-color, #333)',
                            borderRadius: '8px',
                            padding: '1.25rem 1.5rem',
                            margin: '2rem 0',
                        }}
                    >
                        <h2 style={{ marginTop: 0 }}>Want this kind of thinking on your team?</h2>
                        <p>
                            I&apos;m a frontend engineer (React/TypeScript, 4 yrs) based in Germany and open to new
                            roles. Grab my CV or drop me a line.
                        </p>
                        <p style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                            <a href={`${SITE_URL}/Mazen_Emam_Software_Engineer_Fulltime.pdf`}>Download CV</a>
                            <a href="mailto:mazenemam19@proton.me">mazenemam19@proton.me</a>
                            <Link to="/#contact">Contact section</Link>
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
