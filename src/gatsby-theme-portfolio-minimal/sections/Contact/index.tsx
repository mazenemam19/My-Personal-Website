import React from 'react';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Animation } from 'gatsby-theme-portfolio-minimal/src/components/Animation';
import { Section } from 'gatsby-theme-portfolio-minimal/src/components/Section';
import { SocialProfiles } from 'gatsby-theme-portfolio-minimal/src/components/SocialProfiles';
import { useLocalDataSource } from 'gatsby-theme-portfolio-minimal/src/sections/Contact/data';
import { PageSection } from 'gatsby-theme-portfolio-minimal/src/types';
import * as classes from 'gatsby-theme-portfolio-minimal/src/sections/Contact/style.module.css';
import * as body from './contact_body.module.css';

export function ContactSection(props: PageSection): React.ReactElement {
    const response = useLocalDataSource();
    const data = response.allContactJson.sections[0];

    return (
        <Animation type="fadeUp">
            <Section anchor={props.sectionId} heading={props.heading} additionalClasses={[classes.Contact]}>
                <div className={classes.Profile}>
                    <div className={body.Row}>
                        {data.image.src && (
                            <GatsbyImage
                                className={body.Avatar}
                                image={data.image.src.childImageSharp.gatsbyImageData}
                                alt={data.image.alt || `Profile ${data.name}`}
                            />
                        )}
                        <div className={classes.ContactDetails}>
                            <p className={body.Text}>{data.description}</p>
                        </div>
                    </div>
                </div>
                {data.socialProfiles && (
                    <SocialProfiles from={data.socialProfiles.from} showIcon={data.socialProfiles.showIcons} />
                )}
            </Section>
        </Animation>
    );
}
