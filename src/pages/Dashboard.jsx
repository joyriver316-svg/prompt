import { useState, useMemo, useEffect } from 'react'
import { Plus, Search, ChevronDown, ChevronUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { prompts as initialPrompts, stats, workspaces, detailedVersionHistory } from '../data/mockData'
import StatCard from '../components/common/StatCard'
import PromptListItem from '../components/common/PromptListItem'
import NewPromptModal from '../components/common/NewPromptModal'
import Pagination from '../components/common/Pagination'
import WorkspaceSelector from '../components/common/WorkspaceSelector'
import VersionHistoryModal from '../components/common/VersionHistoryModal'
import TestRunModal from '../components/common/TestRunModal'
import { FileText, Clock, CheckCircle, Shield } from 'lucide-react'

export default function Dashboard() {
    const location = useLocation()
    const [prompts, setPrompts] = useState(initialPrompts)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [testModal, setTestModal] = useState({ isOpen: false, prompt: null })
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedWorkspace, setSelectedWorkspace] = useState(null)
    const [versionHistoryModal, setVersionHistoryModal] = useState({ isOpen: false, prompt: null })
    const [templateData, setTemplateData] = useState(null)
    const itemsPerPage = 10

    useEffect(() => {
        if (location.state?.template) {
            setTemplateData(location.state.template)
            setIsModalOpen(true)
            // 상태 초기화 (새로고침 시 반복 방지) - 실제로는 history replace가 필요할 수 있음
            window.history.replaceState({}, document.title)
        }
    }, [location])

    const statCards = [
        { title: '총 프롬프트', value: stats.totalPrompts, icon: FileText, color: 'blue' },
        { title: '승인 대기', value: stats.pendingApproval, icon: Clock, color: 'yellow' },
        { title: '활성 버전', value: stats.activeVersions, icon: CheckCircle, color: 'green' },
        { title: '가드레일 위반', value: stats.guardrailViolations, icon: Shield, color: 'gray' },
    ]

    // 검색 및 워크스페이스 필터링
    const filteredPrompts = useMemo(() => {
        return prompts.filter(prompt => {
            const matchesSearch = prompt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                prompt.description.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesWorkspace = !selectedWorkspace || prompt.workspaceId === selectedWorkspace
            return matchesSearch && matchesWorkspace
        })
    }, [searchQuery, selectedWorkspace])

    // 페이지네이션
    const totalPages = Math.ceil(filteredPrompts.length / itemsPerPage)
    const paginatedPrompts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage
        return filteredPrompts.slice(startIndex, startIndex + itemsPerPage)
    }, [filteredPrompts, currentPage])

    // 검색어 변경 시 첫 페이지로
    const handleSearch = (value) => {
        setSearchQuery(value)
        setCurrentPage(1)
    }

    // 워크스페이스 변경 시 첫 페이지로
    const handleWorkspaceChange = (workspaceId) => {
        setSelectedWorkspace(workspaceId)
        setCurrentPage(1)
    }

    const handleNewPrompt = (formData) => {
        const newPrompt = {
            id: Math.max(...prompts.map(p => p.id)) + 1,
            ...formData,
            instructions: formData.instructions || '', // 템플릿 내용 포함
            status: 'new',
            version: 'v1.0',
            updatedAt: new Date().toISOString().split('T')[0],
            entities: [], // 초기엔 빈 값
        }
        setPrompts(prev => [newPrompt, ...prev])
        // alert(`"${formData.name}" 프롬프트가 추가되었습니다!`)
        setIsModalOpen(false)
    }

    const handleShowVersionHistory = (prompt) => {
        setVersionHistoryModal({ isOpen: true, prompt })
    }

    const handleRestoreVersion = (version) => {
        if (confirm(`${version.version}으로 복구하시겠습니까?`)) {
            alert(`${version.version}으로 복구되었습니다!`)
            setVersionHistoryModal({ isOpen: false, prompt: null })
        }
    }

    const handleClonePrompt = (prompt) => {
        const clonedName = `${prompt.name} (복제본)`
        if (confirm(`"${prompt.name}"을(를) 복제하시겠습니까?\n새 이름: ${clonedName}`)) {
            alert(`프롬프트가 복제되었습니다!\n새 프롬프트: ${clonedName}`)
            // 실제 구현 시 여기서 새 프롬프트 생성 API 호출
        }
    }

    const handleRollbackPrompt = (prompt) => {
        const versions = detailedVersionHistory[prompt.id]
        if (!versions || versions.length < 2) {
            alert('롤백할 이전 버전이 없습니다.')
            return
        }

        const previousVersion = versions[1] // 두 번째 버전 (현재는 첫 번째)
        if (confirm(`"${prompt.name}"을(를) ${previousVersion.version}으로 롤백하시겠습니까?\n\n변경사항:\n- ${previousVersion.description}`)) {
            alert(`${previousVersion.version}으로 롤백되었습니다!`)
            // 실제 구현 시 여기서 롤백 API 호출
        }
    }

    const handleExportPrompt = (prompt) => {
        // JSON 데이터 생성
        const exportData = {
            id: prompt.id,
            name: prompt.name,
            description: prompt.description,
            workspaceId: prompt.workspaceId,
            workspace: workspaces.find(ws => ws.id === prompt.workspaceId)?.name,
            category: prompt.category,
            entities: prompt.entities,
            outputFormat: prompt.outputFormat,
            version: prompt.version,
            updatedAt: prompt.updatedAt,
            status: prompt.status,
            exportedAt: new Date().toISOString(),
        }

        // JSON 파일 다운로드
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `prompt_${prompt.id}_${prompt.name.replace(/\s+/g, '_')}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)

        alert(`"${prompt.name}" 프롬프트가 JSON 파일로 내보내졌습니다!`)
    }

    const handleOpenTestModal = (prompt) => {
        setTestModal({ isOpen: true, prompt })
    }

    return (
        <>
            {/* Page Header */}
            <div className="mb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">온톨로지 매핑 관리</h2>
                        <p className="mt-0.5 text-xs text-gray-500">
                            온톨로지 데이터 매핑 로직 및 에이전트 간 통신 프로토콜을 정의합니다
                        </p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm flex items-center space-x-1.5"
                    >
                        <Plus className="w-4 h-4" />
                        <span>새 매핑 추가</span>
                    </button>
                </div>
            </div>

            {/* Workspace Selector & Search Bar */}
            <div className="mb-4 space-y-2">
                <div className="flex items-end justify-between gap-3">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            워크스페이스
                        </label>
                        <WorkspaceSelector
                            workspaces={workspaces}
                            selectedWorkspace={selectedWorkspace}
                            onSelect={handleWorkspaceChange}
                        />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            검색
                        </label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="프롬프트 이름 또는 설명으로 검색..."
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600">
                    <div>
                        {selectedWorkspace && (
                            <span>
                                📁 {workspaces.find(ws => ws.id === selectedWorkspace)?.description}
                            </span>
                        )}
                    </div>
                    <div>
                        {searchQuery && (
                            <span>
                                검색 결과: <span className="font-medium">{filteredPrompts.length}</span>개 프롬프트
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                {statCards.map((stat, idx) => (
                    <StatCard key={idx} {...stat} />
                ))}
            </div>

            {/* Prompts Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
                <div className="overflow-x-auto overflow-y-visible">
                    <table className="w-full relative">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    프롬프트
                                </th>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    카테고리
                                </th>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    워크스페이스
                                </th>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    엔티티
                                </th>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    버전
                                </th>
                                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    작업
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {paginatedPrompts.length > 0 ? (
                                paginatedPrompts.map((prompt, index) => (
                                    <PromptListItem
                                        key={prompt.id}
                                        prompt={prompt}
                                        index={index}
                                        totalCount={paginatedPrompts.length}
                                        onShowVersionHistory={handleShowVersionHistory}
                                        onClone={handleClonePrompt}
                                        onRollback={handleRollbackPrompt}
                                        onExport={handleExportPrompt}
                                        onTest={handleOpenTestModal}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                                        검색 결과가 없습니다
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {filteredPrompts.length > itemsPerPage && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>



            {/* New Prompt Modal */}
            <NewPromptModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false)
                    setTemplateData(null)
                }}
                onSubmit={handleNewPrompt}
                workspaces={workspaces}
                initialData={templateData}
            />

            {/* Version History Modal */}
            <VersionHistoryModal
                isOpen={versionHistoryModal.isOpen}
                onClose={() => setVersionHistoryModal({ isOpen: false, prompt: null })}
                prompt={versionHistoryModal.prompt}
                versions={detailedVersionHistory[versionHistoryModal.prompt?.id] || []}
                onRestore={handleRestoreVersion}
            />

            {/* Test Run Modal */}
            <TestRunModal
                isOpen={testModal.isOpen}
                onClose={() => setTestModal({ isOpen: false, prompt: null })}
                prompt={testModal.prompt}
            />
        </>
    )
}
