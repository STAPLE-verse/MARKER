import { prisma } from "@/lib/db"
import { FormWithLatestVersion } from "../types"
import { latestVersionArgs } from "./versionSelectors"
import { applyLastUpdated } from "./applyLastUpdated"

export async function getUserForms(userId: number): Promise<FormWithLatestVersion[]> {
  const forms = await prisma.markerForm.findMany({
    where: { 
      ownerId: userId,
      archived: false 
    },
    include: {
      versions: {
        ...latestVersionArgs,
        include: {
          publicationMetadata: { select: { updatedAt: true } },
          publishedSchemas: {
            take: 1,
            select: { version: true },
          },
        },
      },
    },
    orderBy: { updatedAt: 'desc' }
  })
  return applyLastUpdated(forms)
}
