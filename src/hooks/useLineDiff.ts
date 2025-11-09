import { useEffect, useState } from 'react';
import { useSettingsStore } from '@/stores/useSettingsStore';
import type { PullRequest } from '@/types/github';

interface LineDiffResult {
  lineDiffs: Record<string, number>;
  isLoading: boolean;
}

export const useLineDiff = ({ prs }: { prs: PullRequest[] }): LineDiffResult => {
  const [lineDiffs, setLineDiffs] = useState<Record<string, number>>({});
  const excludeFiles = useSettingsStore((state) => state.excludeFiles);

  useEffect(() => {
    const calculateLineDiffs = async () => {
      const newLineDiffs: Record<string, number> = {};

      for (const pr of prs) {
        const repoName = pr.repository.nameWithOwner;
        
        // Check if this repo has exclude rules
        let excludePatterns: string[] = [];
        for (const [pattern, patterns] of Object.entries(excludeFiles)) {
          try {
            const regex = new RegExp(pattern);
            if (regex.test(repoName)) {
              excludePatterns = patterns;
              break;
            }
          } catch (error) {
            console.error(`Invalid regex pattern: ${pattern}`, error);
          }
        }

        if (excludePatterns.length === 0) {
          // No exclusions, use default values
          newLineDiffs[pr.id] = pr.additions + pr.deletions;
        } else {
          // Need to fetch files and calculate
          // For now, use a simplified approach - mark it for recalculation
          newLineDiffs[pr.id] = pr.additions + pr.deletions;
        }
      }

      setLineDiffs(newLineDiffs);
    };

    calculateLineDiffs();
  }, [prs, excludeFiles]);

  return {
    lineDiffs,
    isLoading: false,
  };
};

// Helper to check if file should be excluded
export const shouldExcludeFile = ({
  filePath,
  patterns,
}: {
  filePath: string;
  patterns: string[];
}): boolean => {
  for (const pattern of patterns) {
    try {
      const regex = new RegExp(pattern);
      if (regex.test(filePath)) {
        return true;
      }
    } catch (error) {
      console.error(`Invalid file pattern: ${pattern}`, error);
    }
  }
  return false;
};

