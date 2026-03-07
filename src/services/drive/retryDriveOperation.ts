// src/services/drive/retryDriveOperation.ts

export async function retryDriveOperation<T>(
  operation: () => Promise<T>,
  retries = 3
): Promise<T> {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      // Wait before retrying (exponential backoff)
      await new Promise((res) => setTimeout(res, 500 * (i + 1)));
    }
  }

  throw lastError;
}