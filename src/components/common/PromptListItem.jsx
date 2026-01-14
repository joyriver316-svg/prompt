import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MoreVertical, Copy, Trash2, History, RotateCcw, Download, PauseCircle } from 'lucide-react'
import { workspaces } from '../../data/mockData'

export default function PromptListItem({ prompt, index, totalCount, onShowVersionHistory, onClone, onRollback, onExport, onTest }) {
    const navigate = useNavigate()
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const workspace = workspaces.find(ws => ws.id === prompt.workspaceId)

    const statusStyles = {
        active: 'bg-green-100 text-green-700',
        review: 'bg-yellow-100 text-yellow-700',
        new: 'bg-blue-100 text-blue-700',
    }

    const isNearBottom = index >= totalCount - 2
    const dropdownClasses = isNearBottom
        ? "absolute right-0 bottom-full mb-1 w-44 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 origin-bottom-right"
        : "absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20"

    const statusLabels = {
        active: '활성',
        review: '검토 중',
        new: '신규',
    }

    const handleRowClick = (e) => {
        // 버튼이나 링크 클릭 시에는 행 클릭 이벤트 무시
        if (e.target.closest('button') || e.target.closest('a')) {
            return
        }
        navigate(`/editor/${prompt.id}`)
    }

    return (
        <tr
            onClick={handleRowClick}
            className="hover:bg-gray-50 transition-colors cursor-pointer"
        >
            {/* 프롬프트 이름 */}
            <td className="px-4 py-2">
                <div className="flex items-center space-x-2">
                    <Link
                        to={`/editor/${prompt.id}`}
                        className="text-sm font-semibold text-gray-900 hover:text-blue-600"
                    >
                        {prompt.name}
                    </Link>
                    <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${statusStyles[prompt.status]}`}>
                        {statusLabels[prompt.status]}
                    </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{prompt.description}</p>
            </td>

            {/* 카테고리 */}
            <td className="px-4 py-2">
                <span className="text-xs text-gray-700">
                    {prompt.category === 'admin' ? 'Admin 레이어' : 'User 레이어'}
                </span>
            </td>

            {/* 워크스페이스 */}
            <td className="px-4 py-2">
                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs font-medium">
                    {workspace?.name || 'N/A'}
                </span>
            </td>

            {/* 엔터티 */}
            <td className="px-4 py-2">
                <div className="flex flex-wrap gap-1">
                    {prompt.entities.slice(0, 2).map((entity, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-mono">
                            {entity}
                        </span>
                    ))}
                    {prompt.entities.length > 2 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            +{prompt.entities.length - 2}
                        </span>
                    )}
                </div>
            </td>

            {/* 버전 */}
            <td className="px-4 py-2">
                <div className="text-sm">
                    <div className="font-medium text-gray-900">{prompt.version}</div>
                    <div className="text-xs text-gray-500">{prompt.updatedAt}</div>
                </div>
            </td>

            {/* 작업 */}
            <td className="px-4 py-2">
                <div className="flex items-center space-x-2">

                    <Link
                        to={`/editor/${prompt.id}`}
                        className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md font-medium transition-colors"
                    >
                        편집
                    </Link>
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            onTest(prompt)
                        }}
                        className="px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors"
                    >
                        테스트
                    </button>

                    {/* Dropdown Menu */}
                    <div className="relative">
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                setIsDropdownOpen(!isDropdownOpen)
                            }}
                            className="p-1.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                        >
                            <MoreVertical className="w-4 h-4" />
                        </button>

                        {isDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        setIsDropdownOpen(false)
                                    }}
                                />
                                <div className={dropdownClasses}>
                                    {/* Clone */}
                                    <button
                                        onClick={() => {
                                            onClone(prompt)
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                    >
                                        <Copy className="w-3.5 h-3.5" />
                                        <span>복제</span>
                                    </button>

                                    {/* Version History */}
                                    <button
                                        onClick={() => {
                                            onShowVersionHistory(prompt)
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                    >
                                        <History className="w-3.5 h-3.5" />
                                        <span>버전 히스토리</span>
                                    </button>

                                    {/* Rollback */}
                                    <button
                                        onClick={() => {
                                            onRollback(prompt)
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        <span>이전 버전으로 롤백</span>
                                    </button>

                                    {/* Export JSON */}
                                    <button
                                        onClick={() => {
                                            onExport(prompt)
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                    >
                                        <Download className="w-3.5 h-3.5" />
                                        <span>JSON 내보내기</span>
                                    </button>

                                    {/* Deactivate */}
                                    <button
                                        onClick={() => {
                                            alert('비활성화 기능은 준비 중입니다')
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                    >
                                        <PauseCircle className="w-3.5 h-3.5" />
                                        <span>비활성화</span>
                                    </button>

                                    <hr className="my-0.5 border-gray-200" />

                                    {/* Delete */}
                                    <button
                                        onClick={() => {
                                            if (confirm('정말 이 프롬프트를 삭제하시겠습니까?')) {
                                                alert('삭제 기능은 준비 중입니다')
                                            }
                                            setIsDropdownOpen(false)
                                        }}
                                        className="w-full px-3 py-1.5 text-left text-xs text-red-600 hover:bg-red-50 flex items-center space-x-2"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        <span>삭제</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </td>
        </tr>
    )
}
