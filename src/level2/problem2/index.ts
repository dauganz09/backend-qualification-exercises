export type DowntimeLogs = [Date, Date][];

export function merge(...args: DowntimeLogs[]): DowntimeLogs {
  const allLogs: [Date, Date][] = args.flat();
  
  if (allLogs.length === 0) {
    return [];
  }
  
  allLogs.sort((a, b) => a[0].getTime() - b[0].getTime());
  
  const merged: [Date, Date][] = [];
  let current = allLogs[0];
  
  for (let i = 1; i < allLogs.length; i++) {
    const next = allLogs[i];
    
    if (current[1].getTime() >= next[0].getTime()) {
      current = [current[0], new Date(Math.max(current[1].getTime(), next[1].getTime()))];
    } else {
      merged.push(current);
      current = next;
    }
  }
  
  merged.push(current);
  
  return merged;
}