import { X, GitBranch, Clock, User, Tag, ArrowLeftRight } from 'lucide-react'
import { useState } from 'react'

export default function VersionHistoryModal({ isOpen, onClose, prompt, versions, onRestore }) {
    const [selectedVersions, setSelectedVersions] = useState([null, null]) // For comparison
    const [activeTab, setActiveTab] = useState('history') // 'history' or 'compare'

    if (!isOpen) return null

    const handleCompare = () => {
        if (selectedVersions[0] && selectedVersions[1]) {
            setActiveTab('compare')
        }
    }

    const toggleVersionSelection = (version) => {
        if (selectedVersions[0] === version.version) {
            setSelectedVersions([null, selectedVersions[1]])
        } else if (selectedVersions[1] === version.version) {
            setSelectedVersions([selectedVersions[0], null])
        } else if (!selectedVersions[0]) {
            setSelectedVersions([version.version, selectedVersions[1]])
        } else if (!selectedVersions[1]) {
            setSelectedVersions([selectedVersions[0], version.version])
        }
    }

    const compareVersions = () => {
        const v1 = versions.find(v => v.version === selectedVersions[0])
        const v2 = versions.find(v => v.version === selectedVersions[1])

        if (!v1 || !v2) return null

        // Simple diff simulation
        return {
            added: v2.changes?.added || [],
            removed: v2.changes?.removed || [],
            modified: v2.changes?.modified || []
        }
    }

    const diff = activeTab === 'compare' ? compareVersions() : null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                            <GitBranch className="w-6 h-6 text-blue-600" />
                            <span>버전 히스토리: {prompt?.name}</span>
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">전체 {versions?.length || 0}개 버전</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 px-6">
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'history'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        버전 목록
                    </button>
                    <button
                        onClick={() => setActiveTab('compare')}
                        disabled={!selectedVersions[0] || !selectedVersions[1]}
                        className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'compare' && selectedVersions[0] && selectedVersions[1]
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                    >
                        버전 비교 {selectedVersions[0] && selectedVersions[1] && `(${selectedVersions[0]} ↔ ${selectedVersions[1]})`}
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'history' ? (
                        <div className="space-y-3">
                            {versions?.map((version) => (
                                <div
                                    key={version.version}
                                    className={`border rounded-lg p-4 transition-colors ${version.current
                                            ? 'border-blue-300 bg-blue-50'
                                            : selectedVersions.includes(version.version)
                                                ? 'border-purple-300 bg-purple-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start space-x-3 flex-1">
                                            <input
                                                type="checkbox"
                                                checked={selectedVersions.includes(version.version)}
                                                onChange={() => toggleVersionSelection(version)}
                                                disabled={
                                                    selectedVersions.filter(Boolean).length >= 2 &&
                                                    !selectedVersions.includes(version.version)
                                                }
                                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <span className="text-sm font-bold text-gray-900">{version.version}</span>
                                                    {version.current && (
                                                        <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-medium rounded">
                                                            현재 버전
                                                        </span>
                                                    )}
                                                    {version.tag && (
                                                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded flex items-center space-x-1">
                                                            <Tag className="w-3 h-3" />
                                                            <span>{version.tag}</span>
                                                        </span>
                                                    )}
                                                    {version.status && (
                                                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${version.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                                version.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                                    'bg-gray-100 text-gray-700'
                                                            }`}>
                                                            {version.status === 'approved' ? '승인됨' : version.status === 'pending' ? '승인 대기' : '임시저장'}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-700 mb-2">{version.description}</p>
                                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                                    <div className="flex items-center space-x-1">
                                                        <Clock className="w-3 h-3" />
                                                        <span>{version.date}</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <User className="w-3 h-3" />
                                                        <span>{version.author}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {!version.current && (
                                            <button
                                                onClick={() => onRestore(version)}
                                                className="ml-4 px-3 py-1.5 text-xs border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-md font-medium transition-colors"
                                            >
                                                이 버전으로 복구
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>
                            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-sm text-blue-800 flex items-center space-x-2">
                                    <ArrowLeftRight className="w-4 h-4" />
                                    <span>
                                        <span className="font-medium">{selectedVersions[0]}</span>과{' '}
                                        <span className="font-medium">{selectedVersions[1]}</span> 비교
                                    </span>
                                </p>
                            </div>

                            {diff && (
                                <div className="space-y-4">
                                    {/* Added */}
                                    {diff.added.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-semibold text-green-700 mb-2">✓ 추가됨</h4>
                                            <div className="bg-green-50 border border-green-200 rounded p-3">
                                                {diff.added.map((line, idx) => (
                                                    <div key={idx} className="text-sm text-green-800 font-mono">
                                                        + {line}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Removed */}
                                    {diff.removed.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-semibold text-red-700 mb-2">✗ 삭제됨</h4>
                                            <div className="bg-red-50 border border-red-200 rounded p-3">
                                                {diff.removed.map((line, idx) => (
                                                    <div key={idx} className="text-sm text-red-800 font-mono">
                                                        - {line}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Modified */}
                                    {diff.modified.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-semibold text-yellow-700 mb-2">≈ 수정됨</h4>
                                            <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                                                {diff.modified.map((change, idx) => (
                                                    <div key={idx} className="mb-2">
                                                        <div className="text-sm text-red-800 font-mono">- {change.old}</div>
                                                        <div className="text-sm text-green-800 font-mono">+ {change.new}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {activeTab === 'history' && (
                    <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
                        <div className="text-sm text-gray-600">
                            {selectedVersions.filter(Boolean).length === 2 ? (
                                <span className="text-blue-600 font-medium">2개 버전 선택됨 - 비교 탭으로 이동하세요</span>
                            ) : (
                                <span>비교할 버전 2개를 선택하세요</span>
                            )}
                        </div>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                        >
                            닫기
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
