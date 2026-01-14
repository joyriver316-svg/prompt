import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GitMerge, Plus, Search, Calendar, MoreVertical, Play, ArrowRight, User } from 'lucide-react'
import { workflows } from '../data/mockData'

export default function WorkflowList() {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')

    const filteredWorkflows = workflows.filter(wf =>
        wf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wf.description.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center mb-2">
                        <GitMerge className="w-8 h-8 mr-3 text-blue-600" />
                        워크플로우 (Workflow)
                    </h1>
                    <p className="text-gray-500">
                        여러 AI 에이전트를 연결하여 복잡한 업무 프로세스를 자동화하세요. (Nolan Orchestra)
                    </p>
                </div>
                <button
                    onClick={() => navigate('/workflow/new')}
                    className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-all text-sm font-bold"
                >
                    <Plus className="w-5 h-5 mr-1.5" />
                    새 워크플로우 만들기
                </button>
            </div>

            {/* Search & Filter */}
            <div className="mb-8 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="워크플로우 이름, 설명으로 검색..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWorkflows.map(wf => (
                    <div
                        key={wf.id}
                        onClick={() => navigate(`/workflow/${wf.id}`)}
                        className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group flex flex-col h-full"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                                <GitMerge className="w-6 h-6" />
                            </div>
                            <button className="text-gray-300 hover:text-gray-500 p-1">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {wf.name}
                        </h3>
                        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                            {wf.description}
                        </p>

                        <div className="border-t border-gray-100 pt-4 mt-auto">
                            <div className="flex items-center justify-between text-xs text-gray-400">
                                <span className="flex items-center">
                                    <Calendar className="w-3.5 h-3.5 mr-1" />
                                    {wf.updatedAt}
                                </span>
                                <span className="flex items-center px-2 py-1 bg-gray-50 rounded text-gray-600 font-medium">
                                    <User className="w-3 h-3 mr-1" />
                                    {wf.nodes.length} Agents
                                </span>
                            </div>
                        </div>

                        {/* Hover Action */}
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                            <span className="text-sm font-bold text-blue-600 flex items-center">
                                편집하기 <ArrowRight className="w-4 h-4 ml-1" />
                            </span>
                        </div>
                    </div>
                ))}

                {/* Empty State (if no search results) */}
                {filteredWorkflows.length === 0 && (
                    <div className="col-span-full py-20 text-center text-gray-400">
                        <GitMerge className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p>검색 결과가 없습니다.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
