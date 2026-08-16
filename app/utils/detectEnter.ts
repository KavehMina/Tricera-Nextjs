'use client'
export default async function detectEnter(
  action: () => Promise<void>,
  key: string,
): Promise<void> {
  if (key === 'Enter') await action()
  return
}
