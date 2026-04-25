
import { DeviceNode, FileItem, ActivityLog } from './types';

export const MOCK_DEVICES: DeviceNode[] = [
  { 
    id: 'IP-001', 
    name: 'iPhone', 
    status: 'online', 
    os: 'iOS 17', 
    battery: 95, 
    lastActive: 'Just now', 
    ipAddress: '192.168.1.105', 
    cpuUsage: 5, 
    ramUsage: 28, 
    location: { lat: 14.5995, lng: 120.9842, address: 'Manila, Philippines' } 
  }
];

export const MOCK_FILES: FileItem[] = [
  { name: 'DCIM', type: 'folder', modified: '2024-05-20 10:30' },
  { name: 'Documents', type: 'folder', modified: '2024-05-18 14:12' },
  { name: 'Downloads', type: 'folder', modified: '2024-05-22 09:45' },
  { name: 'Telegram', type: 'folder', modified: '2024-05-22 18:20' },
  { name: 'system_log.txt', type: 'file', size: '12 KB', modified: '2024-05-22 20:01', extension: 'txt' },
  { name: 'config_backup.json', type: 'file', size: '4 KB', modified: '2024-05-21 11:30', extension: 'json' },
  { name: 'user_vault.db', type: 'file', size: '2.4 MB', modified: '2024-05-19 16:45', extension: 'db' },
];

export const MOCK_LOGS: ActivityLog[] = [
  { id: 'L1', deviceId: 'NX-001', timestamp: '14:20:05', action: 'Auth Success', details: 'Telegram session established', type: 'success' },
  { id: 'L2', deviceId: 'NX-003', timestamp: '14:21:12', action: 'High Load', details: 'CPU usage exceeded 85% threshold', type: 'warning' },
  { id: 'L3', deviceId: 'NX-004', timestamp: '10:15:30', action: 'Disconnect', details: 'Keep-alive signal lost', type: 'error' },
  { id: 'L4', deviceId: 'NX-002', timestamp: '14:25:45', action: 'Command Recv', details: 'Executed "sys_info_get"', type: 'info' },
];
