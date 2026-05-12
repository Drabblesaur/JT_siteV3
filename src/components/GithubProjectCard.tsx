import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, GitFork, Code2 } from "lucide-react";

export interface GithubProjectCardProps {
  name: string;
  description: string;
  url: string;
  language?: string;
  stars?: number;
  forks?: number;
}

export function GithubProjectCard({
  name,
  description,
  url,
  language,
  stars = 0,
  forks = 0,
}: GithubProjectCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <Code2 className="w-5 h-5" />
              <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {name}
              </a>
            </CardTitle>
          </div>
        </div>
        <CardDescription className="mt-2 line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {/* Optional content area if we want to add more details later */}
      </CardContent>
      <CardFooter className="flex gap-4 text-sm text-muted-foreground">
        {language && (
          <div className="flex items-center gap-1.5">
            <Badge variant="secondary" className="hover:bg-secondary">
              {language}
            </Badge>
          </div>
        )}
        {stars > 0 && (
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4" />
            <span>{stars}</span>
          </div>
        )}
        {forks > 0 && (
          <div className="flex items-center gap-1.5">
            <GitFork className="w-4 h-4" />
            <span>{forks}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
