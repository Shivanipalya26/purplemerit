export function parsePhone(input: string) {
  let digits = input.replace(/\D/g, "")
  if (input.trim().startsWith("+91")) digits = digits.slice(2)
  else if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2)
  return digits.slice(0, 10)
}

export function formatPhone(digits: string) {
  if (!digits) return ""
  const a = digits.slice(0, 5)
  const b = digits.slice(5)
  return `+91 ${a}${b ? ` ${b}` : ""}`
}