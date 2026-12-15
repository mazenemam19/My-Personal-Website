import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Seo } from "gatsby-theme-portfolio-minimal";
import { Helmet } from "react-helmet";

const SeoWrapper = ({ title, description, useTitleTemplate }) => {
    const { allSettingsJson } = useStaticQuery(graphql`
        query SeoWrapperSocialImage {
            allSettingsJson: allContentJson {
                settings: nodes {
                    siteMetadata {
                        siteUrl
                        thumbnail {
                            childImageSharp {
                                original {
                                    src
                                }
                            }
                        }
                    }
                }
            }
        }
    `);
    const siteMetadata = allSettingsJson.settings[0].siteMetadata;
    const thumbnailUrl = siteMetadata.thumbnail
        ? (siteMetadata.siteUrl + siteMetadata.thumbnail.childImageSharp.original.src).replace(/([^:]\/)\/+/g, '$1')
        : undefined;

    const schemaOrgJSONLD = [
        {
            "@context": "http://schema.org",
            "@type": "WebSite",
            "url": "https://mazenemam19.vercel.app/",
            "name": "Mazen Emam | Software Engineer",
            "alternateName": "Mazen Emam Portfolio",
        },
        {
            "@context": "http://schema.org",
            "@type": "Person",
            "name": "Mazen Emam",
            "url": "https://mazenemam19.vercel.app/",
            "sameAs": [
                "https://github.com/mazenemam19",
                "https://www.linkedin.com/in/mazenemam19/",
                "https://mazenemam19.medium.com",
            ],
            "jobTitle": "Software Engineer",
            "worksFor": {
                "@type": "Organization",
                "name": "Freelance / Self-Employed",
            },
            "description": "Software Engineer specializing in frontend development with 4 years of experience building scalable web applications.",
        },
    ];

    return (
        <>
            <Seo title={title} description={description} useTitleTemplate={useTitleTemplate} />
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(schemaOrgJSONLD)}
                </script>
                {thumbnailUrl && <meta property="twitter:image" content={thumbnailUrl} />}
            </Helmet>
        </>
    );
};

export default SeoWrapper;
