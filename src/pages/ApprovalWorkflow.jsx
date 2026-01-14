import { useState } from 'react'
import { CheckCircle, XCircle, ChevronRight, AlertCircle, FileText, ArrowRight, Clock } from 'lucide-react'
import { prompts, detailedVersionHistory } from '../data/mockData'

export default function ApprovalWorkflow() {
    // Mock pending approvals based on existing data + some dummy data to fill the list
    const [pendingApprovals, setPendingApprovals] = useState([
        {
            id: 201,
            promptId: 2,
            type: 'modification',
            title: '정책 문서 분석 v2.1 업데이트',
            requester: '이법무',
            requestedAt: '2026-01-13T10:30:00',
            status: 'pending',
            description: '정책 조항 추출 정확도 개선을 위한 프롬프트 수정',
            changes: detailedVersionHistory[2]?.[0] || {},
            originalPrompt: prompts.find(p => p.id === 2)
        },
        {
            id: 202,
            promptId: 3,
            type: 'new_version',
            title: '고객 문의 분류: 감정 분석 추가',
            requester: '김상담',
            requestedAt: '2026-01-13T14:15:00',
            status: 'pending',
            description: '부정적 감정 탐지 로직을 강화하여 우선순위 자동 상향 조정',
            changes: {
                version: 'v3.2.0-beta',
                description: '감정 분석 로직 추가',
                changes: {
                    added: ['부정적 감정 키워드(화남, 실망 등) 감지 시 Priority를 "높음"으로 설정'],
                    removed: [],
                    modified: [{ old: '감정 분석 (긍정, 중립, 부정)', new: '감정 분석 및 강도 측정 (1-5)' }]
                }
            },
            originalPrompt: prompts.find(p => p.id === 3)
        },
        {
            id: 203,
            promptId: 4,
            type: 'creation',
            title: '신규: RAG 컨텍스트 생성',
            requester: '박데이터',
            requestedAt: '2026-01-13T09:00:00',
            status: 'pending',
            description: '새로운 검색 기반 컨텍스트 생성 프롬프트 초안 승인 요청',
            changes: {
                version: 'v1.0.0',
                description: '신규 생성',
                changes: {
                    added: ['전체 프롬프트 신규 작성'],
                    removed: [],
                    modified: []
                }
            },
            originalPrompt: prompts.find(p => p.id === 4)
        }
    ])

    const [selectedRequest, setSelectedRequest] = useState(null)

    const handleApprove = (id) => {
        if (confirm('이 변경사항을 승인하고 배포하시겠습니까?')) {
            setPendingApprovals(prev => prev.filter(item => item.id !== id))
            setSelectedRequest(null)
            alert('승인이 완료되었습니다. 배포가 시작됩니다.')
        }
    }

    const handleReject = (id) => {
        const reason = prompt('반려 사유를 입력해주세요:')
        if (reason) {
            setPendingApprovals(prev => prev.filter(item => item.id !== id))
            setSelectedRequest(null)
            alert('요청이 반려되었습니다.')
        }
    }

    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">승인 워크플로우</h2>
                <p className="mt-0.5 text-xs text-gray-500">
                    배포 대기 중인 프롬프트 및 온톨로지 매핑 변경사항을 검토합니다
                </p>
            </div>

            <div className="flex flex-1 gap-6 min-h-0">
                {/* Left: Request List */}
                <div className="w-1/3 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <h3 className="font-semibold text-sm text-gray-700">대기 중인 요청 ({pendingApprovals.length})</h3>
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-2">
                        {pendingApprovals.length === 0 ? (
                            <div className="text-center py-10 text-gray-400 text-sm">
                                대기 중인 승인 요청이 없습니다.
                            </div>
                        ) : (
                            pendingApprovals.map(req => (
                                <div
                                    key={req.id}
                                    onClick={() => setSelectedRequest(req)}
                                    className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedRequest?.id === req.id
                                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${req.type === 'creation' ? 'bg-green-100 text-green-700' :
                                            req.type === 'modification' ? 'bg-blue-100 text-blue-700' :
                                                'bg-purple-100 text-purple-700'
                                            }`}>
                                            {req.type === 'creation' ? '신규 생성' : req.type === 'modification' ? '수정' : '새 버전'}
                                        </span>
                                        <span className="text-[10px] text-gray-400 flex items-center">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {new Date(req.requestedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-1 line-clamp-1">{req.title}</h4>
                                    <p className="text-xs text-gray-500 line-clamp-2 mb-2">{req.description}</p>
                                    <div className="flex items-center text-xs text-gray-400">
                                        <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center mr-1.5 text-[10px] font-bold text-gray-600">
                                            {req.requester[0]}
                                        </div>
                                        <span>{req.requester}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Right: Detail & Diff View */}
                <div className="flex-1 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                    {selectedRequest ? (
                        <>
                            {/* Detail Header */}
                            <div className="p-6 border-b border-gray-100">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{selectedRequest.title}</h3>
                                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                                            <span className="flex items-center"><FileText className="w-4 h-4 mr-1" /> {selectedRequest.originalPrompt?.name}</span>
                                            <span>•</span>
                                            <span>버전: {selectedRequest.changes.version}</span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => handleReject(selectedRequest.id)}
                                            className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors flex items-center"
                                        >
                                            <XCircle className="w-4 h-4 mr-1.5" />
                                            반려
                                        </button>
                                        <button
                                            onClick={() => handleApprove(selectedRequest.id)}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1.5" />
                                            승인 및 배포
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700 border border-gray-100">
                                    <h4 className="font-semibold mb-2 text-gray-900">요청 사유</h4>
                                    <p>{selectedRequest.description}</p>
                                </div>
                            </div>

                            {/* Diff Content */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                                    <AlertCircle className="w-4 h-4 mr-2 text-blue-500" />
                                    변경 내역 상세
                                </h4>

                                <div className="space-y-6">
                                    {/* Added */}
                                    {selectedRequest.changes.changes?.added?.length > 0 && (
                                        <div>
                                            <h5 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">추가된 항목</h5>
                                            <div className="bg-green-50 border border-green-100 rounded-md p-3 space-y-2">
                                                {selectedRequest.changes.changes.added.map((item, idx) => (
                                                    <div key={idx} className="flex items-start text-sm text-green-800">
                                                        <span className="mr-2">+</span>
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Modified */}
                                    {selectedRequest.changes.changes?.modified?.length > 0 && (
                                        <div>
                                            <h5 className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">수정된 항목</h5>
                                            <div className="space-y-3">
                                                {selectedRequest.changes.changes.modified.map((item, idx) => (
                                                    <div key={idx} className="bg-white border border-gray-200 rounded-md overflow-hidden">
                                                        <div className="flex border-b border-gray-100">
                                                            <div className="w-1/2 p-2 bg-red-50 text-red-800 text-xs border-r border-gray-100 text-center font-medium">이전 (Before)</div>
                                                            <div className="w-1/2 p-2 bg-green-50 text-green-800 text-xs text-center font-medium">변경 (After)</div>
                                                        </div>
                                                        <div className="flex text-sm">
                                                            <div className="w-1/2 p-3 bg-red-50/30 text-gray-600 border-r border-gray-100">{item.old}</div>
                                                            <div className="w-1/2 p-3 bg-green-50/30 text-gray-800">{item.new}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Removed */}
                                    {selectedRequest.changes.changes?.removed?.length > 0 && (
                                        <div>
                                            <h5 className="text-xs font-semibold text-red-700 uppercase tracking-wider mb-2">삭제된 항목</h5>
                                            <div className="bg-red-50 border border-red-100 rounded-md p-3 space-y-2">
                                                {selectedRequest.changes.changes.removed.map((item, idx) => (
                                                    <div key={idx} className="flex items-start text-sm text-red-800">
                                                        <span className="mr-2">-</span>
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* No Changes (Fallback) */}
                                    {(!selectedRequest.changes.changes?.added?.length &&
                                        !selectedRequest.changes.changes?.modified?.length &&
                                        !selectedRequest.changes.changes?.removed?.length) && (
                                            <div className="text-center py-8 text-gray-400">
                                                상세 변경 내역이 파싱되지 않았거나 없습니다.
                                            </div>
                                        )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <FileText className="w-8 h-8 text-gray-300" />
                            </div>
                            <p className="text-sm">왼쪽 목록에서 요청을 선택하여 상세 내용을 확인하세요.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
