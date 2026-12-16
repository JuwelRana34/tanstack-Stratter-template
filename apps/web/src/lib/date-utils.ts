export type DateInput = string | number | Date | null | undefined

/**
 * নিরাপদভাবে যেকোনো ভ্যালুকে Valid Date অবজেক্টে রূপান্তর করে।
 * ভ্যালু null, undefined বা Invalid Date হলে null রিটার্ন করে।
 */
export function parseSafeDate(value: DateInput): Date | null {
  if (!value) return null

  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/**
 * যেকোনো অবজেক্ট (যেমন: user, post, notice) থেকে createdAt ও updatedAt
 * নিরাপদভাবে Date অবজেক্ট হিসেবে বের করে আনে।
 */
export function getEntityTimestamps<
  T extends { createdAt?: DateInput; updatedAt?: DateInput },
>(entity: T | null | undefined) {
  return {
    createdAt: parseSafeDate(entity?.createdAt),
    updatedAt: parseSafeDate(entity?.updatedAt),
  }
}


 export const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })