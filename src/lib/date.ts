/* 日付は YYYY-MM-DD の文字列でやり取りする。Dateは時刻と時差を持つので、部品の外には出さない */

export const formatDate = (date: Date | null) =>
  date
    ? [
        String(date.getFullYear()).padStart(4, "0"),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-")
    : "";

/** 2月30日のように、ない日付ならnull */
export function parseDate(text: string | null | undefined): Date | null {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text ?? "");
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number) as [number, number, number];
  const date = new Date(2000, month - 1, day);
  // 0〜99年が1900年代にならないように、年はあとから入れる
  date.setFullYear(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}
