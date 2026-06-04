import { useState, useEffect, useCallback, useRef } from 'react';
import { getTask } from '../api/client';
import type { TaskQueryResponse, TaskStatus } from '../types';

export function useTaskPoll() {
  const [task, setTask] = useState<TaskQueryResponse | null>(null);
  const [isPolling, setIsPolling] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPolling(false);
  }, []);

  const startPolling = useCallback((taskId: string) => {
    stopPolling();
    setIsPolling(true);

    const poll = async () => {
      try {
        const data = await getTask(taskId);
        setTask(data);

        const terminal: TaskStatus[] = ['SUCCEEDED', 'FAILED', 'CANCELED', 'UNKNOWN'];
        if (terminal.includes(data.task_status)) {
          stopPolling();
        }
      } catch {
        // silently retry
      }
    };

    poll();
    intervalRef.current = setInterval(poll, 5000);
  }, [stopPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  const reset = useCallback(() => {
    stopPolling();
    setTask(null);
  }, [stopPolling]);

  return { task, isPolling, startPolling, stopPolling, reset };
}
