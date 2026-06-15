import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Badge, Button, Panel, SectionHeading } from '../../components/ui'

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])

  const load = () => api.get('/admin/users').then(({ data }) => setUsers(data.data))

  useEffect(() => {
    load()
  }, [])

  const toggleUser = async (userId, enabled) => {
    await api.patch(`/admin/users/${userId}/${enabled ? 'enable' : 'disable'}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Users" title="View and disable users" />
      <div className="grid gap-4">
        {users.map((user) => (
          <Panel key={user.id} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-bold">{user.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">{user.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={user.is_active ? 'success' : 'danger'}>{user.is_active ? 'Active' : 'Disabled'}</Badge>
              <Button variant="secondary" onClick={() => toggleUser(user.id, !user.is_active)}>
                {user.is_active ? 'Disable' : 'Enable'}
              </Button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
