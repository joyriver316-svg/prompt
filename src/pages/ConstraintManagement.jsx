import { useState } from 'react'
import { Plus, Search, Shield, AlertTriangle, CheckCircle, FileText, Trash2 } from 'lucide-react'
import { constraints as initialConstraints } from '../data/mockData'

export default function ConstraintManagement() {
    const [constraints, setConstraints] = useState(initialConstraints)
    const [searchQuery, setSearchQuery] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [newConstraint, setNewConstraint] = useState({
        name: '',
        category: 'Security',
        description: '',
        severity: 'medium'
    })

    const severityColors = {
        critical: 'bg-red-100 text-red-700',
        high: 'bg-orange-100 text-orange-700',
        medium: 'bg-yellow-100 text-yellow-700',
        low: 'bg-blue-100 text-blue-700',
    }

    const categoryIcons = {
        Security: Shield,
        Quality: CheckCircle,
        Format: FileText,
    }

    const handleOpenModal = (constraint = null) => {
        if (constraint) {
            setEditingId(constraint.id)
            setNewConstraint({ ...constraint })
        } else {
            setEditingId(null)
            setNewConstraint({ name: '', category: 'Security', description: '', severity: 'medium' })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingId(null)
        setNewConstraint({ name: '', category: 'Security', description: '', severity: 'medium' })
    }

    const handleSave = (e) => {
        e.preventDefault()
        if (editingId) {
            // Update existing
            setConstraints(constraints.map(c =>
                c.id === editingId ? { ...newConstraint, id: editingId } : c
            ))
        } else {
            // Add new
            const added = {
                id: `nc-${Date.now()}`,
                ...newConstraint
            }
            setConstraints([added, ...constraints])
        }
        handleCloseModal()
    }

    const handleDelete = (id, e) => {
        e.stopPropagation()
        if (confirm('이 제약 조건을 삭제하시겠습니까?')) {
            setConstraints(constraints.filter(c => c.id !== id))
        }
    }

    const filteredConstraints = constraints.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">제약 사항 설정 (Constraints)</h2>
                    <p className="text-sm text-gray-500 mt-1">AI 모델이 준수해야 할 보안, 품질, 형식 규칙을 중앙에서 관리합니다.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    새 규칙 추가
                </button>
            </div>

            {/* Search */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6 flex items-center">
                <Search className="w-5 h-5 text-gray-400 mr-3" />
                <input
                    type="text"
                    placeholder="규칙 이름 또는 설명 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 outline-none text-sm"
                />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredConstraints.map((constraint) => {
                    const Icon = categoryIcons[constraint.category] || AlertTriangle
                    return (
                        <div
                            key={constraint.id}
                            onClick={() => handleOpenModal(constraint)}
                            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer relative group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-2 rounded-lg ${constraint.category === 'Security' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <span className={`px-2 py-1 text-xs font-semibold rounded uppercase ${severityColors[constraint.severity] || 'bg-gray-100 text-gray-700'}`}>
                                    {constraint.severity}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{constraint.name}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed mb-4 min-h-[40px]">
                                {constraint.description}
                            </p>
                            <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-100">
                                <span>ID: {constraint.id}</span>
                                <span className="text-gray-500 font-medium">{constraint.category}</span>
                            </div>

                            <button
                                onClick={(e) => handleDelete(constraint.id, e)}
                                className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    )
                })}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold mb-4">
                            {editingId ? '제약 규칙 수정' : '새 제약 규칙 추가'}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">규칙 이름</label>
                                <input
                                    required
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    value={newConstraint.name}
                                    onChange={e => setNewConstraint({ ...newConstraint, name: e.target.value })}
                                    placeholder="예: 이메일 마스킹"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">카테고리</label>
                                <select
                                    className="w-full px-3 py-2 border rounded-lg"
                                    value={newConstraint.category}
                                    onChange={e => setNewConstraint({ ...newConstraint, category: e.target.value })}
                                >
                                    <option value="Security">Security (보안)</option>
                                    <option value="Quality">Quality (품질)</option>
                                    <option value="Format">Format (형식)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">중요도 (Severity)</label>
                                <select
                                    className="w-full px-3 py-2 border rounded-lg"
                                    value={newConstraint.severity}
                                    onChange={e => setNewConstraint({ ...newConstraint, severity: e.target.value })}
                                >
                                    <option value="low">Low (권장)</option>
                                    <option value="medium">Medium (주의)</option>
                                    <option value="high">High (경고)</option>
                                    <option value="critical">Critical (차단)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
                                <textarea
                                    required
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    rows="3"
                                    value={newConstraint.description}
                                    onChange={e => setNewConstraint({ ...newConstraint, description: e.target.value })}
                                    placeholder="규칙에 대한 상세 설명을 입력하세요"
                                />
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    취소
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    {editingId ? '수정 저장' : '추가'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
