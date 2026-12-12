import { useState } from 'react'
import { toast } from 'react-hot-toast'
import useStoreData from './useStoreData'
import LoadFeedback from './AdminLayoutFeedback'
import { api, errorMessage } from '../../services/api'
import { Badge, Button, Panel, SectionHeading } from '../../components/ui'

export default function AdminUsersPage() {
  const [page, setPage] = useState(1)
  const { data, error, refresh } = useStoreData('/admin/users?page=' + page)
  async function change(path, body) {
    try {
      await api.patch(path, body)
      refresh()
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }
  if (!data) return <LoadFeedback error={error} retry={refresh} />
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Users" title="Account access" />
      <div className="grid gap-4">
        {data.data.map((user) => (
          <Panel
            key={user.id}
            className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h3 className="font-bold">{user.name}</h3>
              <p className="text-sm text-muted">
                {user.email}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone={user.is_active ? 'success' : 'danger'}>
                {user.is_active ? 'Active' : 'Disabled'}
              </Badge>
              <Badge>{user.role}</Badge>
              {user.role !== 'admin' && (
                <Button
                  variant="secondary"
                  onClick={() =>
                    change('/admin/users/' + user.id + '/role', {
                      role: user.role === 'staff' ? 'customer' : 'staff',
                    })
                  }
                >
                  {user.role === 'staff'
                    ? 'Remove staff access'
                    : 'Grant staff access'}
                </Button>
              )}
              <Button
                disabled={user.role === 'admin'}
                variant="secondary"
                onClick={() =>
                  change(
                    '/admin/users/' +
                      user.id +
                      (user.is_active ? '/disable' : '/enable'),
                  )
                }
              >
                {user.is_active ? 'Disable' : 'Enable'}
              </Button>
            </div>
          </Panel>
        ))}
      </div>
      {data.meta.last_page > 1 && (
        <div className="flex gap-3">
          <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <Button
            disabled={page >= data.meta.last_page}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
