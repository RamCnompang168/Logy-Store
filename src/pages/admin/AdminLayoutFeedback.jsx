import { Button } from '../../components/ui'

export default function LoadFeedback({ error, retry }) {
  return error ? (
    <div role="alert" className="space-y-3">
      <p>{error}</p>
      <Button onClick={retry} variant="secondary">
        Try again
      </Button>
    </div>
  ) : (
    <p role="status">Loading…</p>
  )
}
