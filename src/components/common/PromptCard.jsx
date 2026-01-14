import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MoreVertical, Copy, Trash2, History, RotateCcw, Download, PauseCircle } from 'lucide-react'

export default function PromptCard({ prompt }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const statusStyles = {
        active: 'bg-green-100 text-green-700',
        review: 'bg-yellow-100 text-yellow-700 badge-animate',
        new: 'bg-blue-100 text-blue-700',
    }

    const statusLabels = {
        active: '활성',
        review: '검토 중',
        new: '신규',
    }

    const isHighlighted = prompt.status === 'new'

    return (
        <div className={`bg-white rounded-lg shadow-sm border p-6 card-hover ${isHighlighted ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200'}`}>
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{prompt.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded ${statusStyles[prompt.status]}`}>
                            {statusLabels[prompt.status]}
                        </span>
                    </div>
                    <p className="text-sm text-gray-500">{prompt.description}</p>
                </div>
            </div>

            <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-sm flex-wrap gap-1">
                    <span className="text-gray-500">엔터티:</span>
                    {prompt.entities.map((entity, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-mono">
                            {entity}
                        </span>
                    ))}
                </div>
                <div className="flex items-center space-x-2 text-sm">
                    <span className="text-gray-500">출력 형식:</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-mono">
                        {prompt.outputFormat}
                    </span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                    <span className="text-gray-500">버전:</span>
                    <span className="text-gray-900 font-medium">{prompt.version}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{prompt.updatedAt} 업데이트</span>
                </div>
            </div>

            <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
                <Link
                    to={`/editor/${prompt.id}`}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md font-medium transition-colors text-sm text-center"
                >
                    편집
                </Link>
                <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors text-sm">
                    테스트
                </button>
                <div className="relative">
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                    >
                        <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setIsDropdownOpen(false)}
                            />
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                                <button
                                    onClick={() => {
                                        alert('복제 기능은 준비 중입니다')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                >
                                    <Copy className="w-4 h-4" />
                                    <span>복제</span>
                                </button>
                                <button
                                    onClick={() => {
                                        alert('버전 히스토리 기능은 준비 중입니다')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                >
                                    <History className="w-4 h-4" />
                                    <span>버전 히스토리</span>
                                </button>
                                <button
                                    onClick={() => {
                                        alert('롤백 기능은 준비 중입니다')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>이전 버전으로 롤백</span>
                                </button>
                                <button
                                    onClick={() => {
                                        alert('내보내기 기능은 준비 중입니다')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>JSON으로 내보내기</span>
                                </button>
                                <button
                                    onClick={() => {
                                        alert('비활성화 기능은 준비 중입니다')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                >
                                    <PauseCircle className="w-4 h-4" />
                                    <span>비활성화</span>
                                </button>
                                <hr className="my-1 border-gray-200" />
                                <button
                                    onClick={() => {
                                        if (confirm('정말 이 프롬프트를 삭제하시겠습니까?')) {
                                            alert('삭제 기능은 준비 중입니다')
                                        }
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    <span>삭제</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
