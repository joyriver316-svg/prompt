import { useState, useMemo } from 'react'
import { Clock, Search, Filter, MoreHorizontal, ChevronLeft, ChevronRight, FileCode, X, ArrowUpRight } from 'lucide-react'
import { detailedVersionHistory, prompts } from '../data/mockData'

export default function VersionControl() {
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedCommit, setSelectedCommit] = useState(null)
    const itemsPerPage = 15 // 한 화면에 많이 보이게 설정

    // 1. 대량의 로그 데이터 생성 (Mock 100개+ 시뮬레이션)
    const allCommits = useMemo(() => {
        let commits = []
        // 실제 데이터
        Object.entries(detailedVersionHistory).forEach(([promptId, versions]) => {
            const prompt = prompts.find(p => p.id === parseInt(promptId))
            if (prompt) {
                versions.forEach(v => {
                    commits.push({
                        id: `${prompt.id}-${v.version}`,
                        promptId: prompt.id,
                        promptName: prompt.name,
                        category: prompt.category,
                        ...v
                    })
                })
            }
        })

        // 목업 데이터 (리스트 채우기용)
        for (let i = 0; i < 120; i++) {
            commits.push({
                id: `mock-${i}`,
                promptId: 999,
                promptName: `레거시 프롬프트 #${i}`,
                category: i % 3 === 0 ? 'admin' : 'user',
                version: `v1.${120 - i}.0`,
                date: '2023-11-15',
                author: '시스템 자동',
                description: `정기 데이터 마이그레이션 백업 #${i}`,
                status: 'archived',
                changes: { modified: ['시스템 로그 백업'] }
            })
        }

        return commits.sort((a, b) => new Date(b.date) - new Date(a.date))
    }, [])

    // 검색 필터링
    const filteredCommits = allCommits.filter(commit =>
        commit.promptName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        commit.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    // 페이지네이션
    const totalPages = Math.ceil(filteredCommits.length / itemsPerPage)
    const paginatedCommits = filteredCommits.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    // 상세 보기 모달
    const CommitDetailModal = ({ commit, onClose }) => {
        if (!commit) return null
        return (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                    <div className="flex items-center justify-between p-5 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold font-mono">
                                {commit.version}
                            </span>
                            <h3 className="font-bold text-gray-900 text-lg">{commit.promptName} 위반/변경 상세</h3>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="p-6 overflow-y-auto">
                        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <span className="block text-xs text-gray-500 mb-1">작성자</span>
                                <span className="font-medium text-gray-900">{commit.author}</span>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <span className="block text-xs text-gray-500 mb-1">작업 일시</span>
                                <span className="font-medium text-gray-900">{commit.date}</span>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-2">변경 내역 요약</h4>
                            <p className="text-gray-700 bg-blue-50 p-4 rounded-lg text-sm leading-relaxed border border-blue-100">
                                {commit.description}
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-gray-900 mb-2">상세 변경 코드 (Diff)</h4>
                            <div className="border border-gray-200 rounded-lg overflow-hidden text-xs">
                                {commit.changes?.added?.map((line, i) => (
                                    <div key={i} className="bg-green-50 text-green-900 px-4 py-1.5 border-b border-green-100 last:border-0 font-mono flex">
                                        <span className="w-6 text-green-400 select-none">+</span>
                                        {line}
                                    </div>
                                ))}
                                {commit.changes?.removed?.map((line, i) => (
                                    <div key={i} className="bg-red-50 text-red-900 px-4 py-1.5 border-b border-red-100 last:border-0 font-mono flex">
                                        <span className="w-6 text-red-400 select-none">-</span>
                                        {line}
                                    </div>
                                ))}
                                {(!commit.changes?.added?.length && !commit.changes?.removed?.length) && (
                                    <div className="p-4 text-gray-400 text-center italic">상세 코드 변경 내역 없음</div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="p-5 border-t border-gray-200 bg-gray-50 rounded-b-xl flex justify-end space-x-2">
                        <button onClick={onClose} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 text-gray-700">
                            닫기
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center">
                            <FileCode className="w-4 h-4 mr-2" />
                            전체 코드 보기
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="h-full flex flex-col">
            {/* Compact Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <Clock className="w-6 h-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">통합 버전 관리 (vcs)</h2>
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-mono">
                        Total: {filteredCommits.length}
                    </span>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <button className="p-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                        <Filter className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
            </div>

            {/* Dense Table */}
            <div className="bg-white rounded-lg border border-gray-200 flex-1 flex flex-col overflow-hidden shadow-sm">
                <div className="overflow-auto flex-1">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-2 font-medium w-24">Version</th>
                                <th className="px-4 py-2 font-medium w-32">Date</th>
                                <th className="px-4 py-2 font-medium w-32">Author</th>
                                <th className="px-4 py-2 font-medium w-48">Prompt Name</th>
                                <th className="px-4 py-2 font-medium">Description</th>
                                <th className="px-4 py-2 font-medium w-20 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {paginatedCommits.map((commit) => (
                                <tr key={commit.id} className="hover:bg-blue-50/50 transition-colors group">
                                    <td className="px-4 py-2 font-mono text-xs text-blue-600 font-medium">
                                        {commit.version}
                                    </td>
                                    <td className="px-4 py-2 text-gray-500 text-xs">
                                        {commit.date}
                                    </td>
                                    <td className="px-4 py-2 text-gray-900 text-xs">
                                        {commit.author}
                                    </td>
                                    <td className="px-4 py-2 text-gray-900 font-medium truncate max-w-[200px]" title={commit.promptName}>
                                        {commit.promptName}
                                    </td>
                                    <td className="px-4 py-2 text-gray-600 truncate max-w-[400px]" title={commit.description}>
                                        {commit.description}
                                    </td>
                                    <td className="px-4 py-2 text-center">
                                        <button
                                            onClick={() => setSelectedCommit(commit)}
                                            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                                        >
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Toolbar */}
                <div className="border-t border-gray-200 p-2 flex items-center justify-between bg-gray-50 h-12">
                    <div className="text-xs text-gray-500 px-2">
                        Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredCommits.length)} of {filteredCommits.length}
                    </div>
                    <div className="flex items-center space-x-1">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                            <ChevronLeft className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="text-xs font-medium text-gray-700 px-2">
                            Page {currentPage} / {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                            <ChevronRight className="w-4 h-4 text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Render Modal */}
            {selectedCommit && (
                <CommitDetailModal
                    commit={selectedCommit}
                    onClose={() => setSelectedCommit(null)}
                />
            )}
        </div>
    )
}
