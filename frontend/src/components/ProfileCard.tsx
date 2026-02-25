import { Users, BookOpen, MapPin, Building2, Link as LinkIcon } from "lucide-react";

interface ProfileData {
  avatar_url: string;
  name: string | null;
  login: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  html_url: string;
}

const StatItem = ({ label, value }: { label: string; value: number }) => (
  <div className="flex flex-col items-center gap-0.5">
    <span className="text-xl font-bold text-foreground">{value.toLocaleString()}</span>
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);

const ProfileCard = ({ profile }: { profile: ProfileData }) => {
  return (
    <div className="animate-fade-in-up rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
          <img
            src={profile.avatar_url}
            alt={profile.login}
            className="h-28 w-28 rounded-full border-2 border-border shadow-sm"
          />
        </a>
        <div className="flex-1 text-center sm:text-left">
          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
          >
            {profile.name || profile.login}
          </a>
          <p className="text-muted-foreground">@{profile.login}</p>
          {profile.bio && <p className="mt-2 text-sm text-secondary-foreground">{profile.bio}</p>}
          <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs text-muted-foreground sm:justify-start">
            {profile.location && (
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{profile.location}</span>
            )}
            {profile.company && (
              <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{profile.company}</span>
            )}
            {profile.blog && (
              <a href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
                <LinkIcon className="h-3 w-3" />{profile.blog}
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-around rounded-lg bg-muted p-3">
        <StatItem label="Followers" value={profile.followers} />
        <StatItem label="Following" value={profile.following} />
        <StatItem label="Repos" value={profile.public_repos} />
      </div>
    </div>
  );
};

export default ProfileCard;
