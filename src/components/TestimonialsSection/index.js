import React, { useState } from 'react';
import { Section, Animation } from 'gatsby-theme-portfolio-minimal';
import * as classes from './style.module.css';

const LinkedInIcon = () => (
    <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        fill="currentColor"
        width="24px"
        height="24px"
        viewBox="0 0 430.117 430.117"
    >
        <g>
            <path
                d="M430.117,261.543V420.56h-92.188V272.193c0-37.271-13.334-62.707-46.703-62.707
        c-25.473,0-40.632,17.142-47.301,33.724c-2.432,5.928-3.058,14.179-3.058,22.477V420.56h-92.219c0,0,1.242-251.285,0-277.32h92.21
        v39.309c-0.187,0.294-0.43,0.611-0.606,0.896h0.606v-0.896c12.251-18.869,34.13-45.824,83.102-45.824
        C384.633,136.724,430.117,176.361,430.117,261.543z M52.183,9.558C20.635,9.558,0,30.251,0,57.463
        c0,26.619,20.038,47.94,50.959,47.94h0.616c32.159,0,52.159-21.317,52.159-47.94C103.128,30.251,83.734,9.558,52.183,9.558z
         M5.477,420.56h92.184v-277.32H5.477V420.56z"
            />
        </g>
    </svg>
);

export function TestimonialsSection(props) {
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState('');

    const handleCopyLink = async () => {
        const shareUrl = new URL(window.location.href);
        shareUrl.hash = props.sectionId;
        setCopied(false);
        setCopyError('');

        try {
            await navigator.clipboard.writeText(shareUrl.toString());
            setCopied(true);
        } catch {
            setCopyError(`Clipboard unavailable. Copy this link manually: ${shareUrl.toString()}`);
        }
    };

    return (
        <Section anchor={props.sectionId}>
            <h3 className={classes.SectionHeading}>
                <a
                    href={`#${encodeURIComponent(props.sectionId)}`}
                    className={classes.CopyLink}
                    onClick={handleCopyLink}
                    aria-label={`Copy link to ${props.heading}`}
                >
                    {props.heading}
                    <span className={classes.CopyLinkIcon} aria-hidden="true">
                        {copied ? (
                            <svg viewBox="0 0 24 24">
                                <path d="M9 16.17 4.83 12 3.41 13.41 9 19l12-12-1.41-1.41z" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24">
                                <path d="M3.9 12c0-1.16.94-2.1 2.1-2.1h4V8H6a4 4 0 0 0 0 8h4v-1.9H6a2.1 2.1 0 0 1-2.1-2.1ZM8 13h8v-2H8v2Zm10-5h-4v1.9h4a2.1 2.1 0 1 1 0 4.2h-4V16h4a4 4 0 1 0 0-8Z" />
                            </svg>
                        )}
                    </span>
                </a>
            </h3>
            <span className={copyError ? classes.CopyError : classes.VisuallyHidden} role="status">
                {copyError || (copied ? 'Link copied to clipboard.' : '')}
            </span>
            <div className={classes.Testimonials}>
                {props.testimonials.map((testimonial, key) => {
                    return (
                        <Animation key={key} className={classes.TestimonialWrapper} type="fadeUp" delay={key * 100}>
                            <div className={classes.Testimonial}>
                                <div className={classes.QuoteContainer}>
                                    <span className={classes.QuoteMark}>“</span>
                                    {testimonial.text.split('\n\n').map((paragraph, index) => (
                                        <p key={index} className={classes.Quote}>
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                                <div className={classes.Profile}>
                                    <div className={classes.Author}>
                                        <span className={classes.Name}>{testimonial.name}</span>
                                        <span className={classes.Role}>{testimonial.role}</span>
                                    </div>
                                    <a 
                                        href={testimonial.linkedin} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className={classes.LinkedInLink}
                                        aria-label={`LinkedIn profile of ${testimonial.name}`}
                                    >
                                        <LinkedInIcon />
                                    </a>
                                </div>
                            </div>
                        </Animation>
                    );
                })}
            </div>
        </Section>
    );
}
