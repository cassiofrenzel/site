const socialProfiles = [
  {
    label: "Instagram do FBC Riograndense",
    href: "https://www.instagram.com/fbcriograndensers/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect fill="none" x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
        <circle fill="none" cx="12" cy="12" r="4.1" />
        <circle className="social-icon-dot" cx="17.65" cy="6.55" r="1" />
      </svg>
    ),
  },
  {
    label: "Facebook do FBC Riograndense",
    href: "https://www.facebook.com/fbcriograndense/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.4 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2H8.2v3H11v8h3.4Z" />
      </svg>
    ),
  },
];

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`social-links ${className}`.trim()}>
      {socialProfiles.map((profile) => (
        <a
          aria-label={profile.label}
          href={profile.href}
          key={profile.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          {profile.icon}
        </a>
      ))}
    </div>
  );
}
