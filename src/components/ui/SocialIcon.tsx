type SocialIconProps = {
  label: string;
  className?: string;
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.663.35-1.114.636-1.37-2.22-.259-4.555-1.14-4.555-5.072 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.942-2.339 4.81-4.566 5.064.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM6.814 20.452H3.861V9h2.953v11.452z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M21.8 4.6 2.9 11.9c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.9 5.8c.2.6.1.9.8.9.5 0 .8-.2 1.1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.4ZM9.3 14.4l9.7-6.1c.5-.3.9-.1.5.2l-8 7.2-.3 3.3-1.9-4.6Z" />
    </svg>
  );
}

export function SocialIcon({ label, className = "" }: SocialIconProps) {
  const normalized = label.toLowerCase();
  const icon =
    normalized.includes("github") ? <GitHubIcon /> :
    normalized.includes("linkedin") ? <LinkedInIcon /> :
    normalized.includes("telegram") ? <TelegramIcon /> : null;

  if (!icon) {
    return <span className={className}>{label}</span>;
  }

  return <span className={`inline-flex ${className}`.trim()}>{icon}</span>;
}
