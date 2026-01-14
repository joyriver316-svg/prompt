import { useState, useMemo } from 'react'
import { Activity, Search, Filter, ChevronLeft, ChevronRight, User, CheckCircle, AlertTriangle } from 'lucide-react'
import { recentActivities } from '../data/mockData'

export default function LogView() {
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 20 // items per page

    // 1. Generate Mock Logs (150+ items)
    const allLogs = useMemo(() => {
        // Normalize legacy data
        let logs = recentActivities.map(item => ({
            id: item.id,
            user: 'System Admin',
            action: item.type || 'unknown',
            target: item.title,
            timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
            details: item.description,
            status: 'success'
        }))

        const actions = ['prompt_create', 'prompt_update', 'prompt_delete', 'approval_request', 'guardrail_violation', 'login']
        const users = ['Kim Admin', 'Lee Manager', 'Park Dev', 'Choi Design', 'System Bot']
        const targets = ['Legal Prompt', 'Customer Bot', 'Privacy Policy', 'Image Gen', 'Code Reviewer']

        for (let i = 0; i < 150; i++) {
            const action = actions[Math.floor(Math.random() * actions.length)]
            const date = new Date()
            date.setHours(date.getHours() - i)

            logs.push({
                id: `log-${i}`,
                user: users[Math.floor(Math.random() * users.length)],
                action: action,
                target: targets[Math.floor(Math.random() * targets.length)],
                timestamp: date.toISOString().replace('T', ' ').substring(0, 16),
                details: `Action ${action} performed on ${targets[Math.floor(Math.random() * targets.length)]}`,
                status: Math.random() > 0.1 ? 'success' : 'failed'
            })
        }
        return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    }, [])

    // Filter
    const filteredLogs = allLogs.filter(log =>
        (log.user && log.user.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (log.target && log.target.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (log.action && log.action.toLowerCase().includes(searchQuery.toLowerCase()))
    )

    // Pagination
    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage)
    const paginatedLogs = filteredLogs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    const getActionBadge = (action) => {
        const colors = {
            prompt_create: 'bg-green-50 text-green-700',
            prompt_update: 'bg-blue-50 text-blue-700',
            prompt_delete: 'bg-red-50 text-red-700',
            approval_request: 'bg-yellow-50 text-yellow-700',
            guardrail_violation: 'bg-orange-50 text-orange-700',
            login: 'bg-gray-50 text-gray-700'
        }
        return (
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${colors[action] || 'bg-gray-100'}`}>
                {action.replace('_', ' ')}
            </span>
        )
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <Activity className="w-6 h-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">활동 로그 (Activity Logs)</h2>
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-mono">
                        Total: {filteredLogs.length}
                    </span>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>
            </div>

            {/* Dense Table */}
            <div className="bg-white rounded-lg border border-gray-200 flex-1 flex flex-col overflow-hidden shadow-sm">
                <div className="overflow-auto flex-1">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-2 font-medium w-40">Timestamp</th>
                                <th className="px-4 py-2 font-medium w-32">User</th>
                                <th className="px-4 py-2 font-medium w-32">Action</th>
                                <th className="px-4 py-2 font-medium w-48">Target</th>
                                <th className="px-4 py-2 font-medium">Details</th>
                                <th className="px-4 py-2 font-medium w-20 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {paginatedLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-blue-50/50 transition-colors group text-xs">
                                    <td className="px-4 py-2 text-gray-500 font-mono">
                                        {log.timestamp}
                                    </td>
                                    <td className="px-4 py-2 font-medium text-gray-900">
                                        <div className="flex items-center space-x-2">
                                            <User className="w-3 h-3 text-gray-400" />
                                            <span>{log.user}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-2">
                                        {getActionBadge(log.action)}
                                    </td>
                                    <td className="px-4 py-2 text-gray-800">
                                        {log.target || '-'}
                                    </td>
                                    <td className="px-4 py-2 text-gray-500 truncate max-w-[300px]" title={log.details}>
                                        {log.details}
                                    </td>
                                    <td className="px-4 py-2 text-center">
                                        {log.status === 'success' ? (
                                            <span className="text-green-600 flex justify-center"><CheckCircle className="w-3 h-3" /></span>
                                        ) : (
                                            <span className="text-red-500 flex justify-center"><AlertTriangle className="w-3 h-3" /></span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Toolbar */}
                <div className="border-t border-gray-200 p-2 flex items-center justify-between bg-gray-50 h-10">
                    <div className="text-xs text-gray-500 px-2">
                        Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length}
                    </div>
                    <div className="flex items-center space-x-1">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                            <ChevronLeft className="w-3 h-3 text-gray-600" />
                        </button>
                        <span className="text-xs font-medium text-gray-700 px-2">
                            {currentPage} / {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                            <ChevronRight className="w-3 h-3 text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
