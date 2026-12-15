import React from 'react';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Animation } from 'gatsby-theme-portfolio-minimal/src/components/Animation';
import { useMediaQuery } from 'gatsby-theme-portfolio-minimal/src/hooks/useMediaQuery';
import { Icon } from 'gatsby-theme-portfolio-minimal/src/components/Icon';
import { ImageObject } from 'gatsby-theme-portfolio-minimal/src/types';
import * as classes from 'gatsby-theme-portfolio-minimal/src/components/Project/style.module.css';

enum LinkType {
    External = 'external',
    Github = 'github',
}

export interface Project {
    category?: string;
    title: string;
    description: string;
    image: ImageObject & { linkTo?: string };
    tags?: string[];
    links?: {
        type: LinkType;
        url: string;
    }[];
    visible: boolean;
}

interface ProjectProps {
    data: Project;
    index: number;
}

export function Project(props: ProjectProps): React.ReactElement {
    const isDesktopBreakpoint = useMediaQuery('(min-width: 992px)');

    return (
        <Animation
            type="fadeUp"
            className={classes.Project}
            style={{
                flexDirection: isDesktopBreakpoint && props.index % 2 === 0 ? 'row-reverse' : undefined,
            }}
        >
            <div className={classes.Details}>
                <span className={classes.Category}>{props.data.category}</span>
                <h4 className={classes.Title}>{props.data.title}</h4>
                <p>{props.data.description}</p>
                <div className={classes.Tags}>
                    {props.data.tags &&
                        props.data.tags.length !== 0 &&
                        props.data.tags.map((tag, key) => (
                            <span key={key}>
                                <u>{tag}</u>
                            </span>
                        ))}
                </div>
                <div className={classes.Links}>
                    {props.data.links &&
                        props.data.links.length !== 0 &&
                        props.data.links.map((link, key) => (
                            <a
                                key={key}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={
                                    link.type === LinkType.Github
                                        ? `${props.data.title} on GitHub`
                                        : `Visit ${props.data.title} website`
                                }
                            >
                                <Icon name={link.type} color="var(--subtext-color)" />
                            </a>
                        ))}
                </div>
            </div>
            {props.data.image.src && props.data.image.linkTo && (
                <a
                    href={props.data.image.linkTo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${props.data.title} project`}
                >
                    <GatsbyImage
                        className={classes.ProjectImageWrapper}
                        imgClassName={classes.ProjectImage}
                        objectFit={props.data.image.objectFit}
                        image={props.data.image.src.childImageSharp.gatsbyImageData}
                        alt={props.data.image.alt || `Project ${props.data.title}`}
                    />
                </a>
            )}
            {props.data.image.src && !props.data.image.linkTo && (
                <GatsbyImage
                    className={classes.ProjectImageWrapper}
                    imgClassName={classes.ProjectImage}
                    objectFit={props.data.image.objectFit}
                    image={props.data.image.src.childImageSharp.gatsbyImageData}
                    alt={props.data.image.alt || `Project ${props.data.title}`}
                />
            )}
        </Animation>
    );
}
