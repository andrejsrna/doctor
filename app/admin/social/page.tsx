import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { staffSession } from '@/app/lib/roles'
import { prisma } from '@/lib/prisma'
import Queue from './Queue'

export const metadata = { title: 'The Operator', robots: { index: false, follow: false } }
async function admin() {
  if (!(await staffSession(await headers(), ['ADMIN']))) redirect('/admin')
}
async function review(id: string, revision: number, draft: string, status: string) {
  'use server'
  await admin()
  if (
    typeof id !== 'string' ||
    !Number.isSafeInteger(revision) ||
    typeof draft !== 'string' ||
    draft.length > 1000 ||
    !['pending', 'approved', 'rejected'].includes(status) ||
    (status === 'approved' && !draft.trim())
  )
    return false
  const result = await prisma.socialReview.updateMany({
    where: { id, revision },
    data: { status, draft: draft.trim(), revision: { increment: 1 } },
  })
  return result.count === 1
}
export default async function Social() {
  await admin()
  const rows = await prisma.socialReview.findMany({ orderBy: [{ createdAt: 'desc' }, { received: 'desc' }] })
  return <Queue initial={rows} reviewAction={review} />
}
