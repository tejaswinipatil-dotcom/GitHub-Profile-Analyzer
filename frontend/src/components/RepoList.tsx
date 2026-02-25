import { Star, GitFork } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
}

const langColors: Record<string, string> = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5",
  Java: "#b07219", Go: "#00ADD8", Rust: "#dea584", Ruby: "#701516",
  C: "#555555", "C++": "#f34b7d", "C#": "#178600", PHP: "#4F5D95",
  Swift: "#F05138", Kotlin: "#A97BFF", Dart: "#00B4AB", HTML: "#e34c26",
  CSS: "#563d7c", Shell: "#89e051", Vue: "#41b883",
};

const RepoList = ({ repos }: { repos: Repo[] }) => {
  if (repos.length === 0) return null;

  const sorted = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);

  return (
    <div className="animate-fade-in-up mt-6">
      <h2 className="mb-3 text-lg font-semibold text-foreground">
        Popular Repositories
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {sorted.slice(0, 12).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
          >
            <h3 className="font-semibold text-primary group-hover:underline">{repo.name}</h3>
            {repo.description && (
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{repo.description}</p>
            )}
            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: langColors[repo.language] || "#8b8b8b" }}
                  />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" />{repo.stargazers_count.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-3 w-3" />{repo.forks_count.toLocaleString()}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RepoList;
