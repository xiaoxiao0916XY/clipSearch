/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Status = 'ready' | 'parsing' | 'pending' | 'failed';

export interface Creator {
  id: string;
  name: string;
  uid: string;
  avatarUrl: string;
  videoCount: number;
  lastUpdated: string;
  progress: number;
  status: Status;
  isNew?: boolean;
}

export interface VideoClip {
  id: string;
  timestamp: string;
  type: 'voice' | 'visual';
  content: string;
  metadata: string;
}

export interface VideoResult {
  id: string;
  title: string;
  date: string;
  views: string;
  thumbnailUrl: string;
  duration: string;
  matchCount: number;
  clips: VideoClip[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  isHighlighted?: boolean;
  type?: 'added' | 'info' | 'error';
}

export interface FailedTask {
  id: string;
  title: string;
  errorType: string;
  timeAgo: string;
  thumbnailUrl: string;
}
