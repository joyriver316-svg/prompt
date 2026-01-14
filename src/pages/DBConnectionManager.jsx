import { useState, useMemo } from 'react'
import { Plus, Database, RefreshCw, CheckCircle, XCircle, Server, Lock, AlertCircle, Search, MoreVertical, Trash2, Edit2, Play } from 'lucide-react'

// Generate 50 mock connections
const generateMockConnections = () => {
    return Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        name: `Nolan DB Node ${i + 1}`,
        host: `192.168.10.${100 + i}`,
        port: i % 2 === 0 ? '5432' : '3306',
        dbName: `nolan_shard_${i + 1}`,
        type: ['PostgreSQL', 'MySQL', 'Oracle'][i % 3],
        status: Math.random() > 0.8 ? 'error' : Math.random() > 0.2 ? 'connected' : 'disconnected',
        lastSync: '10 mins ago'
    }))
}

export default function DBConnectionManager() {
    const [connections, setConnections] = useState(generateMockConnections())
    const [searchTerm, setSearchTerm] = useState('')

    // Modal & Form State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isTesting, setIsTesting] = useState(false)
    const [newConnection, setNewConnection] = useState({
        name: '', type: 'PostgreSQL', host: '', port: '', username: '', password: '', dbName: ''
    })

    const filteredConnections = useMemo(() => {
        return connections.filter(c =>
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.host.includes(searchTerm)
        )
    }, [connections, searchTerm])

    const handleTestConnection = (id) => {
        setIsTesting(true)
        setTimeout(() => {
            setIsTesting(false)
            setConnections(prev => prev.map(c =>
                c.id === id ? { ...c, status: Math.random() > 0.3 ? 'connected' : 'error' } : c
            ))
            alert('연결 테스트 완료')
        }, 800)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const added = {
            id: Date.now(),
            ...newConnection,
            status: 'disconnected',
            lastSync: '-'
        }
        setConnections([added, ...connections])
        setIsModalOpen(false)
        setNewConnection({ name: '', type: 'PostgreSQL', host: '', port: '', username: '', password: '', dbName: '' })
    }

    // Color helpers
    const getStatusColor = (status) => {
        switch (status) {
            case 'connected': return 'bg-green-500'
            case 'error': return 'bg-red-500'
            default: return 'bg-gray-300'
        }
    }

    const getTypeColor = (type) => {
        switch (type) {
            case 'PostgreSQL': return 'text-blue-600 bg-blue-50 border-blue-100'
            case 'MySQL': return 'text-orange-600 bg-orange-50 border-orange-100'
            case 'Oracle': return 'text-red-600 bg-red-50 border-red-100'
            default: return 'text-gray-600 bg-gray-50 border-gray-100'
        }
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex flex-shrink-0 items-center justify-between mb-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 flex items-center">
                        <Database className="w-6 h-6 mr-2 text-blue-600" />
                        DB 연결 관리
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        총 {filteredConnections.length}개의 데이터베이스 연결
                    </p>
                </div>
                <div className="flex space-x-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="DB 검색..."
                            className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-bold"
                    >
                        <Plus className="w-4 h-4 mr-1.5" />
                        연결 추가
                    </button>
                </div>
            </div>

            {/* Grid Container */}
            <div className="flex-1 overflow-y-auto pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                    {filteredConnections.map((conn) => (
                        <div key={conn.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow group relative">
                            {/* Status Indicator */}
                            <div className={`absolute top-4 right-4 w-2.5 h-2.5 rounded-full ${getStatusColor(conn.status)} ring-2 ring-white`} title={conn.status} />

                            <div className="flex items-start mb-3">
                                <div className={`p-2 rounded-lg border ${getTypeColor(conn.type)} mr-3 flex-shrink-0`}>
                                    <Server className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-bold text-gray-900 text-sm truncate" title={conn.name}>{conn.name}</h3>
                                    <div className="text-[10px] text-gray-400 font-mono mt-0.5 truncate">{conn.host}:{conn.port}</div>
                                </div>
                            </div>

                            <div className="space-y-1 mb-3">
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Database</span>
                                    <span className="text-gray-700 font-medium truncate max-w-[100px]" title={conn.dbName}>{conn.dbName}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Sync</span>
                                    <span className="text-gray-500 mx-1 border-b border-dashed border-gray-200 flex-1"></span>
                                    <span className="text-gray-500">{conn.lastSync}</span>
                                </div>
                            </div>

                            <div className="flex space-x-2 pt-3 border-t border-gray-50 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleTestConnection(conn.id)}
                                    className="flex-1 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded text-xs font-medium flex items-center justify-center transition-colors"
                                    title="Test Connection"
                                >
                                    <Play className="w-3 h-3 mr-1.5" />
                                    Test
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900">새 DB 연결 추가</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">연결 이름</label>
                                <input
                                    required
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                    value={newConnection.name}
                                    onChange={e => setNewConnection({ ...newConnection, name: e.target.value })}
                                    placeholder="예: Nolan Map Production"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">DB 타입</label>
                                    <select
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                        value={newConnection.type}
                                        onChange={e => setNewConnection({ ...newConnection, type: e.target.value })}
                                    >
                                        <option value="PostgreSQL">PostgreSQL</option>
                                        <option value="MySQL">MySQL</option>
                                        <option value="Oracle">Oracle</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">DB 이름</label>
                                    <input
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                        value={newConnection.dbName}
                                        onChange={e => setNewConnection({ ...newConnection, dbName: e.target.value })}
                                        placeholder="nolan_db"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Host (IP)</label>
                                    <input
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                                        value={newConnection.host}
                                        onChange={e => setNewConnection({ ...newConnection, host: e.target.value })}
                                        placeholder="127.0.0.1"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Port</label>
                                    <input
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                                        value={newConnection.port}
                                        onChange={e => setNewConnection({ ...newConnection, port: e.target.value })}
                                        placeholder="5432"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                                    <input
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                        value={newConnection.username}
                                        onChange={e => setNewConnection({ ...newConnection, username: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            required
                                            className="w-full pl-3 pr-8 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                            value={newConnection.password}
                                            onChange={e => setNewConnection({ ...newConnection, password: e.target.value })}
                                        />
                                        <Lock className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold shadow-lg shadow-blue-200 transition-all text-sm"
                                >
                                    연결 저장
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
