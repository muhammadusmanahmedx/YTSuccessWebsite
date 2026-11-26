import { redirect } from 'next/navigation'

/** Legacy URL — Results lives inside Automation now. */
export default function ResultsRedirect() {
  redirect('/automation')
}
