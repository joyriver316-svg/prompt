import { Check } from 'lucide-react'

export default function WorkspaceSelector({ workspaces, selectedWorkspace, onSelect }) {
    return (
        <select
            value={selectedWorkspace || 'all'}
            onChange={(e) => onSelect(e.target.value === 'all' ? null : e.target.value)}
            className="appearance-none w-full md:w-64 px-4 py-2 pr-10 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium text-gray-700"
        >
            <option value="all">전체 워크스페이스</option>
            {workspaces.map((ws) => (
                <option key={ws.id} value={ws.id}>
                    {ws.name} {ws.domain && `(${ws.domain})`}
                </option>
            ))}
        </select>
    )
}
