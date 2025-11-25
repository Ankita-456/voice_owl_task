export const retry = async <T>(fn: () => Promise<T>, attempts = 3, delayMs = 500) => {
  let lastError: any;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      await new Promise(r => setTimeout(r, delayMs * (i+1)));
    }
  }
  throw lastError;
};
