
export interface VideoGeneration {
  id: string;
  prompt: string;
  videoUrl: string | null;
  status: 'pending' | 'completed' | 'failed';
  timestamp: number;
  aspectRatio: '16:9' | '9:16';
  resolution: '720p' | '1080p';
}

export type AppStage = 'key-selection' | 'studio';
