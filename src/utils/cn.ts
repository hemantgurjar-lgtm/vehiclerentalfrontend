// Tiny className combiner (class-variance-free approach). Joins truthy
// class strings and lets later entries override earlier Tailwind utilities.
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
