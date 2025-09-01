'use client'
import { useProfile } from '@/shared/store/profileStore'

export default function Admin() {
  const store = useProfile()
  return <div>Admin {store.email}</div>
}
