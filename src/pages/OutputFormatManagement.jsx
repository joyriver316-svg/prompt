import { useState } from 'react'
import { Plus, Terminal, FileCode, FileText, MoreVertical, Edit2, Trash2, Copy } from 'lucide-react'
import { outputFormats as initialFormats } from '../data/mockData'
import FormatModal from '../components/common/FormatModal'

export default function OutputFormatManagement() {
    const [formats, setFormats] = useState(initialFormats)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingFormat, setEditingFormat] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredFormats = formats.filter(f =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleSave = (formData) => {
        if (editingFormat) {
            // Update existing
            setFormats(prev => prev.map(f =>
                f.id === editingFormat.id
                    ? { ...f, ...formData, updatedAt: new Date().toISOString().split('T')[0] }
                    : f
            ))
            alert(`"${formData.name}" 형식이 수정되었습니다.`)
        } else {
            // Create new
            const newId = Math.max(...formats.map(f => f.id), 0) + 1
            setFormats(prev => [...prev, {
                id: newId,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
            }])
            alert(`"${formData.name}" 형식이 추가되었습니다.`)
        }
        setIsModalOpen(false)
        setEditingFormat(null)
    }

    const handleDelete = (id) => {
        if (confirm('정말로 이 형식을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
            setFormats(prev => prev.filter(f => f.id !== id))
        }
    }

    const handleEdit = (format) => {
        setEditingFormat(format)
        setIsModalOpen(true)
    }

    const handleCopy = (schema) => {
        navigator.clipboard.writeText(schema)
        alert('스키마가 클립보드에 복사되었습니다!')
    }

    const getTypeIcon = (type) => {
        switch (type.toLowerCase()) {
            case 'json': return <Terminal className="w-5 h-5 text-yellow-600" />
            case 'xml': return <FileCode className="w-5 h-5 text-blue-600" />
            default: return <FileText className="w-5 h-5 text-gray-600" />
        }
    }

    const getTypeColor = (type) => {
        switch (type.toLowerCase()) {
            case 'json': return 'bg-yellow-50 text-yellow-700 border-yellow-200'
            case 'xml': return 'bg-blue-50 text-blue-700 border-blue-200'
            case 'markdown': return 'bg-purple-50 text-purple-700 border-purple-200'
            default: return 'bg-gray-50 text-gray-700 border-gray-200'
        }
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">출력 형식 관리</h2>
                    <p className="mt-0.5 text-xs text-gray-500">
                        LLM 응답의 구조와 형식을 표준화된 템플릿으로 관리합니다
                    </p>
                </div>
                <button
                    onClick={() => { setEditingFormat(null); setIsModalOpen(true); }}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center space-x-1.5"
                >
                    <Plus className="w-4 h-4" />
                    <span>새 형식 추가</span>
                </button>
            </div>

            {/* Search */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="형식 이름 또는 설명 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-6">
                {filteredFormats.map(format => (
                    <div key={format.id} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col group">
                        <div className="p-5 flex-1">
                            <div className="flex justify-between items-start mb-3">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getTypeColor(format.type)} flex items-center gap-1.5`}>
                                    {getTypeIcon(format.type)}
                                    {format.type}
                                </span>
                                <div className="flex text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => handleCopy(format.schema)}
                                        className="p-1.5 hover:bg-gray-100 rounded text-gray-500 tooltip"
                                        title="복사"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleEdit(format)}
                                        className="p-1.5 hover:bg-blue-50 rounded text-blue-600"
                                        title="수정"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(format.id)}
                                        className="p-1.5 hover:bg-red-50 rounded text-red-600"
                                        title="삭제"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-base font-bold text-gray-900 mb-1">{format.name}</h3>
                            <p className="text-xs text-gray-500 mb-4 line-clamp-2">{format.description}</p>

                            <div className="bg-gray-50 rounded border border-gray-100 p-3 h-32 overflow-hidden relative group/code">
                                <pre className="text-[10px] text-gray-600 font-mono whitespace-pre-wrap break-all">
                                    {format.schema}
                                </pre>
                                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-gray-50 to-transparent"></div>
                            </div>
                        </div>
                        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center text-xs text-gray-500 rounded-b-lg">
                            <span>Last updated: {format.updatedAt}</span>
                            <span className="font-mono text-[10px]">ID: {format.id}</span>
                        </div>
                    </div>
                ))}
            </div>

            <FormatModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingFormat(null); }}
                onSubmit={handleSave}
                format={editingFormat}
            />
        </div>
    )
}
