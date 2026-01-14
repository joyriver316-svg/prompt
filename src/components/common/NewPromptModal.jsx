import { X } from 'lucide-react'
import { useState } from 'react'
import { outputFormats } from '../../data/mockData'

export default function NewPromptModal({ isOpen, onClose, onSubmit, workspaces, initialData, initialCategory }) {
    const [formData, setFormData] = useState({
        name: initialData?.title || '',
        description: initialData?.description || '',
        workspaceId: '',
        category: initialData?.category === 'Development' ? 'admin' : 'user', // 간단한 매핑
        entities: '',
        outputFormat: 'JSON',
        instructions: initialData?.content || '', // 템플릿 내용 저장 (UI에는 안 보임)
    })

    // initialData가 변경될 때 상태 업데이트 (모달이 열릴 때마다 리셋되지 않도록 주의)
    // 실제로는 isOpen이 true가 될 때 초기화하는 것이 좋음, 여기서는 간단히 처리

    if (!isOpen) return null

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(formData)
        setFormData({
            name: '',
            description: '',
            workspaceId: '',
            category: 'admin',
            entities: '',
            outputFormat: 'JSON',
            instructions: '',
        })
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900">새 온톨로지 매핑 추가</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {initialCategory === 'admin' ? '페르소나 이름 (Role)' : '프롬프트 이름 (Task)'} <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder={initialCategory === 'admin' ? "예: 법률 자문 AI, 친절한 고객 상담원" : "예: 상품 정보 추출, 계약서 독소조항 검토"}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {initialCategory === 'admin' && (
                            <p className="mt-1 text-xs text-gray-500">
                                💡 페르소나의 <strong>'정체성(Identity)'</strong>을 나타내는 이름을 입력하세요.
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {initialCategory === 'admin' ? '주요 역할 및 책임 (Attributes)' : '설명 (Description)'} <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            rows="3"
                            value={formData.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            placeholder={initialCategory === 'admin' ? "예: 꼼꼼한 성격, 전문 법률 용어 사용, 객관적인 태도 유지" : "이 프롬프트가 수행하는 구체적인 작업을 설명하세요"}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            워크스페이스 <span className="text-red-500">*</span>
                        </label>
                        <select
                            required
                            value={formData.workspaceId}
                            onChange={(e) => handleChange('workspaceId', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">워크스페이스를 선택하세요</option>
                            {workspaces?.map((ws) => (
                                <option key={ws.id} value={ws.id}>
                                    {ws.name} - {ws.description}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            카테고리 <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) => handleChange('category', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="admin">Admin 레이어 (시스템 제어)</option>
                            <option value="user">User 레이어 (비즈니스 운용)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            엔터티 변수
                        </label>
                        <input
                            type="text"
                            value={formData.entities}
                            onChange={(e) => handleChange('entities', e.target.value)}
                            placeholder="예: {Product_Name}, {Price}, {Category}"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            쉼표(,)로 구분하여 입력하세요
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            출력 형식 <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={formData.outputFormat}
                            onChange={(e) => handleChange('outputFormat', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="JSON">JSON (기본)</option>
                            <option value="Markdown">Markdown (기본)</option>
                            <option value="Text">Text (기본)</option>
                            <option value="XML">XML (기본)</option>
                            <option disabled>──────────</option>
                            {outputFormats.map(fmt => (
                                <option key={fmt.id} value={fmt.name}>
                                    {fmt.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                        >
                            취소
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
                        >
                            매핑 추가
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
