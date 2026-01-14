import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function FormatModal({ isOpen, onClose, onSubmit, format = null }) {
    const [formData, setFormData] = useState({
        name: '',
        type: 'JSON',
        description: '',
        schema: ''
    })

    useEffect(() => {
        if (isOpen) {
            if (format) {
                setFormData({
                    name: format.name,
                    type: format.type,
                    description: format.description,
                    schema: format.schema
                })
            } else {
                setFormData({
                    name: '',
                    type: 'JSON',
                    description: '',
                    schema: ''
                })
            }
        }
    }, [isOpen, format])

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(formData)
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">
                        {format ? '출력 형식 수정' : '새 출력 형식 추가'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                형식 명칭 <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="예: 표준 JSON 응답"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                데이터 타입 <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            >
                                <option value="JSON">JSON</option>
                                <option value="Markdown">Markdown (Text)</option>
                                <option value="XML">XML</option>
                                <option value="Text">Plain Text</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            설명
                        </label>
                        <input
                            type="text"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="이 형식이 사용되는 목적을 간단히 설명하세요"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            스키마 / 템플릿 정의 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <textarea
                                required
                                value={formData.schema}
                                onChange={(e) => setFormData({ ...formData, schema: e.target.value })}
                                rows={10}
                                placeholder={formData.type === 'JSON' ? '{\n  "key": "value"\n}' : '# Template Content...'}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-mono bg-gray-50"
                            />
                            <div className="absolute top-2 right-2 px-2 py-1 bg-gray-200 text-xs rounded text-gray-600 font-mono">
                                {formData.type}
                            </div>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                            LLM이 참조할 기준 포맷을 입력하세요. JSON의 경우 예시 구조를, 텍스트의 경우 템플릿을 작성합니다.
                        </p>
                    </div>

                    <div className="flex justify-end pt-4 space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors"
                        >
                            취소
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
                        >
                            {format ? '수정 사항 저장' : '형식 추가'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
