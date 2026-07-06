import { useState, useEffect } from 'react';
import type { Project } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';

export interface GitHubProfile {
  followers: number;
  following: number;
  public_repos: number;
  name: string;
  avatar_url: string;
  login: string;
}

export const useGitHubData = () => {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [languages, setLanguages] = useState<{ name: string; percentage: number; color: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Fetch Profile Info
        let profileData: GitHubProfile;
        try {
          const profileRes = await fetch('https://api.github.com/users/pmanikantasai');
          if (profileRes.ok) {
            profileData = await profileRes.json();
          } else {
            throw new Error('API Rate Limit or Network Issue');
          }
        } catch (e) {
          // Fallback Profile
          profileData = {
            followers: 24,
            following: 32,
            public_repos: 12,
            name: "PALLAPU MANIKANTASAI",
            avatar_url: "https://github.com/pmanikantasai.png",
            login: "pmanikantasai"
          };
        }
        setProfile(profileData);

        // 2. Fetch Projects / Repositories
        let repos: Project[] = [];
        try {
          const reposRes = await fetch('https://api.github.com/users/pmanikantasai/repos?sort=updated&per_page=100');
          if (reposRes.ok) {
            const data = await reposRes.json();
            // Filter forks and map
            const rawRepos = data.filter((repo: any) => !repo.fork);
            
            // Unsplash search image suggestions for specific technologies
            const getProjectImage = (repoName: string, topics: string[]) => {
              const nameLower = repoName.toLowerCase();
              if (nameLower.includes('search') || nameLower.includes('faiss') || nameLower.includes('nlp')) {
                return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60";
              }
              if (nameLower.includes('learn') || nameLower.includes('web') || nameLower.includes('react') || nameLower.includes('mern')) {
                return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60";
              }
              if (nameLower.includes('vision') || nameLower.includes('opencv') || nameLower.includes('image')) {
                return "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60";
              }
              if (nameLower.includes('expense') || nameLower.includes('finance') || nameLower.includes('tracker')) {
                return "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60";
              }
              if (topics.includes('python')) {
                return "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=60";
              }
              if (topics.includes('react') || topics.includes('javascript') || topics.includes('typescript')) {
                return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60";
              }
              return "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=60";
            };

            repos = rawRepos.map((repo: any) => {
              const topics: string[] = repo.topics || [];
              if (repo.language && !topics.includes(repo.language.toLowerCase())) {
                topics.push(repo.language.toLowerCase());
              }
              
              return {
                id: repo.id,
                name: repo.name,
                description: repo.description || 'Premium software solution engineered to address real-world processes.',
                html_url: repo.html_url,
                topics: topics.map((t: string) => t.toLowerCase()),
                stargazers_count: repo.stargazers_count,
                updated_at: repo.updated_at,
                homepage: repo.homepage || undefined,
                image: getProjectImage(repo.name, topics)
              };
            });
          } else {
            throw new Error('API Rate Limit or Network Issue');
          }
        } catch (e) {
          repos = portfolioData.fallbackProjects;
        }

        if (repos.length === 0) {
          repos = portfolioData.fallbackProjects;
        }

        // Sort repos so repositories with images (which have custom metadata) or more stars are first
        repos.sort((a, b) => b.stargazers_count - a.stargazers_count);

        setProjects(repos);

        // 3. Extract languages dynamically
        const langCounts: { [key: string]: number } = {};
        let totalCount = 0;

        repos.forEach(repo => {
          // Map popular languages from tags
          const tags = repo.topics;
          const mappedLanguages = tags.filter(t => 
            ['python', 'javascript', 'typescript', 'html', 'css', 'react', 'mongodb', 'mysql', 'node'].includes(t)
          );
          
          if (mappedLanguages.length > 0) {
            mappedLanguages.forEach(lang => {
              const normalized = lang === 'nodejs' || lang === 'node' ? 'Node.js' :
                                 lang === 'mongodb' ? 'MongoDB' :
                                 lang === 'mysql' ? 'MySQL' :
                                 lang === 'html' ? 'HTML' :
                                 lang === 'css' ? 'CSS' :
                                 lang.charAt(0).toUpperCase() + lang.slice(1);
              
              langCounts[normalized] = (langCounts[normalized] || 0) + 1;
              totalCount++;
            });
          }
        });

        const colors: { [key: string]: string } = {
          Python: '#3572A5',
          Javascript: '#F1E05A',
          Typescript: '#3178C6',
          React: '#00D8FF',
          HTML: '#E34C26',
          CSS: '#1572B6',
          MongoDB: '#47A248',
          MySQL: '#4479A1',
          'Node.js': '#339933'
        };

        const computedLangs = Object.entries(langCounts)
          .map(([name, count]) => ({
            name,
            percentage: Math.round((count / totalCount) * 100),
            color: colors[name] || `#${Math.floor(Math.random()*16777215).toString(16)}`
          }))
          .sort((a, b) => b.percentage - a.percentage)
          .slice(0, 5);

        setLanguages(computedLangs.length > 0 ? computedLangs : [
          { name: 'Python', percentage: 40, color: '#3572A5' },
          { name: 'JavaScript', percentage: 30, color: '#F1E05A' },
          { name: 'React', percentage: 15, color: '#00D8FF' },
          { name: 'TypeScript', percentage: 10, color: '#3178C6' },
          { name: 'Node.js', percentage: 5, color: '#339933' }
        ]);

      } catch (err: any) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { profile, projects, languages, loading, error };
};
