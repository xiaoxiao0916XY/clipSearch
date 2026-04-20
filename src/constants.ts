/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Creator, VideoResult, LogEntry, FailedTask } from './types';

export const MOCK_CREATORS: Creator[] = [
  {
    id: '1',
    name: '罗翔说刑法',
    uid: '517327498',
    avatarUrl: 'https://picsum.photos/seed/luoxiang/200/200',
    videoCount: 428,
    lastUpdated: '昨日更新 +3 条',
    progress: 100,
    status: 'ready',
  },
  {
    id: '2',
    name: '老番茄',
    uid: '546101',
    avatarUrl: 'https://picsum.photos/seed/laofanqie/200/200',
    videoCount: 215,
    lastUpdated: '3 小时前',
    progress: 65,
    status: 'parsing',
  },
  {
    id: '3',
    name: '何同学',
    uid: '163637592',
    avatarUrl: 'https://picsum.photos/seed/hetongxue/200/200',
    videoCount: 56,
    lastUpdated: '3 天前',
    progress: 10,
    status: 'pending',
  },
  {
    id: '4',
    name: '收藏新 UP主',
    uid: '',
    avatarUrl: '',
    videoCount: 0,
    lastUpdated: '',
    progress: 0,
    status: 'ready',
    isNew: true,
  }
];

export const MOCK_RESULTS: VideoResult[] = [
  {
    id: 'v1',
    title: '【老番茄】深夜电台：各种奇妙的歌声',
    date: '2023-10-24',
    views: '12.4k',
    thumbnailUrl: 'https://picsum.photos/seed/studio/600/400',
    duration: '02:15:00',
    matchCount: 4,
    clips: [
      {
        id: 'c1',
        timestamp: '00:45:12',
        type: 'voice',
        content: '主播开始唱歌...观众要求点歌',
        metadata: '唱歌'
      },
      {
        id: 'c2',
        timestamp: '01:12:30',
        type: 'visual',
        content: '画面中出现了大声唱歌的表情包',
        metadata: '唱歌'
      }
    ]
  },
  {
    id: 'v2',
    title: '【老番茄】这次真的只是在单纯地唱歌',
    date: '2023-10-18',
    views: '8.9k',
    thumbnailUrl: 'https://picsum.photos/seed/sing/600/400',
    duration: '01:42:15',
    matchCount: 2,
    clips: [
      {
        id: 'c3',
        timestamp: '00:15:20',
        type: 'voice',
        content: '背景音乐响起，开始唱歌挑战环节',
        metadata: '唱歌'
      }
    ]
  }
];

export const MOCK_LOGS: LogEntry[] = [
  {
    id: 'l1',
    timestamp: '2026-04-19 02:14',
    message: '增量更新完成，新增 3 条视频',
    isHighlighted: true,
    type: 'added'
  },
  {
    id: 'l2',
    timestamp: '2026-04-18 23:55',
    message: '同步元数据：老番茄 [精选合集] · 解析任务启动',
    type: 'info'
  },
  {
    id: 'l3',
    timestamp: '2026-04-18 21:02',
    message: '后端引擎更新：V3.4.1 部署成功，优化解析吞吐量',
    type: 'info'
  },
  {
    id: 'l4',
    timestamp: '2026-04-17 14:30',
    message: '全量重新索引：处理完成，修复 12 条失效链接',
    type: 'info'
  }
];

export const MOCK_FAILED_TASKS: FailedTask[] = [
  {
    id: 'f1',
    title: '【老番茄】我不当人了！12',
    errorType: '网络超时',
    timeAgo: '3m ago',
    thumbnailUrl: 'https://picsum.photos/seed/fail1/100/80'
  },
  {
    id: 'f2',
    title: '这是一段非常非常长的视频标题...',
    errorType: '格式异常',
    timeAgo: '12m ago',
    thumbnailUrl: 'https://picsum.photos/seed/fail2/100/80'
  }
];
