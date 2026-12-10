interface Timestamped {
  updatedAt: Date
}

interface FormTimestamps extends Timestamped {
  versions: (Timestamped & { publicationMetadata?: Timestamped | null })[]
}

/**
 * Saving a draft writes only its `MarkerFormVersion` (or `PublicationMetadata`)
 * row, so `MarkerForm.updatedAt` alone stays at creation time. Sets each form's
 * `updatedAt` to the newest of those and re-sorts, most recently updated first.
 * `versions` must include the latest one. Mutates and returns `forms`.
 */
export function applyLastUpdated<T extends FormTimestamps>(forms: T[]): T[] {
  for (const form of forms) {
    for (const version of form.versions) {
      for (const row of [version, version.publicationMetadata]) {
        if (row && row.updatedAt > form.updatedAt) form.updatedAt = row.updatedAt
      }
    }
  }
  return forms.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
}
