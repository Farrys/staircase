import { useEffect, useState } from 'react';

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function useDeferredActivation(timeout = 1200) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;

    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(() => setActive(true), { timeout });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }

    const handle = window.setTimeout(() => setActive(true), Math.min(timeout, 300));
    return () => window.clearTimeout(handle);
  }, [timeout]);

  return active;
}
