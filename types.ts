export interface AppSettings {
  telegramBotToken: string;
  telegramChatId: string;
  youtubeClientId: string;
  youtubeClientSecret: string;
}

export interface ProcessLog {
  id: string;
  step: string;
  status: 'pending' | 'loading' | 'success' | 'error';
  message: string;
  detail?: any;
  timestamp: number;
}

export interface TikTokData {
  title: string;
  cover: string;
  play: string; // Video URL
  hdplay: string; // HD Video URL
  author: {
    nickname: string;
    avatar: string;
  };
}

export interface NodeData {
  label: string;
  subLabel?: string;
  type: string;
  parameters: any;
  sourceId?: string;
}

export enum NodeType {
  Action = 'action',
  StickyNote = 'stickyNote',
  Trigger = 'trigger',
}

export interface N8nConnectionItem {
  node: string;
  type: string;
  index: number;
}

export interface N8nConnectionData {
  main: N8nConnectionItem[][];
}

export interface N8nNode {
  parameters: any;
  id: string;
  name: string;
  type: string;
  typeVersion: number;
  position: [number, number];
}

export interface N8nWorkflowData {
  nodes: N8nNode[];
  connections: Record<string, N8nConnectionData>;
}
