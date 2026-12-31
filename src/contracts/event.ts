// Append only: every number in the app is derived from these.
export interface StudyEvent {
    id: string
    day: string
    kind:
        | 'answer'
        | 'review'
        | 'say'
        | 'write'
        | 'stuck'
        | 'listen'
        | 'choice'
        | 'like'
        | 'skip'
        | 'save'
        | 'edit'
        | 'void'
    point?: string
    via?: 'read' | 'write' | 'say'
    free?: 0 | 1
    ok?: 0 | 1
    sure?: 0 | 1 | 2
    ms?: number
    ref?: string
    said?: string
    right?: string
    why?: string
    card?: {
        kind: 'phrase' | 'family' | 'heard' | 'mistake' | 'frame'
        front: string
        back: string
    }
}
