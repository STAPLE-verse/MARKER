import { prisma } from "@/lib/db"
import { FormWithLatestVersion } from "../types"
import { latestVersionAnyArgs } from "./versionSelectors"
import { applyLastUpdated } from "./applyLastUpdated"

/**
 * Owner's soft-archived forms for the collection `?tab=archived` view
 * (docs/form-delete-policy.md §4.3).
 */
export async function getUserArchivedForms(userId: number): Promise<FormWithLatestVersion[]> {
  const forms = await prisma.markerForm.findMany({
    where: {
      ownerId: userId,
      archived: true,
    },
    include: {
      versions: {
        ...latestVersionAnyArgs,
        include: {
          publicationMetadata: { select: { updatedAt: true } },
          publishedSchemas: {
            take: 1,
            select: { version: true },
          },
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  })
  return applyLastUpdated(forms)
}
