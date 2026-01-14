import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Search, Copy, Hash, User, ThumbsUp, Download } from 'lucide-react'
import { bestPractices } from '../data/mockData'

export default function BestPractices() {
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    const categories = ['All', 'Business', 'Development', 'Communication', 'Marketing']

    const filteredPractices = bestPractices.filter(bp => {
        const matchesSearch =
            bp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bp.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

        const matchesCategory = selectedCategory === 'All' || bp.category === selectedCategory

        return matchesSearch && matchesCategory
    })

    const handleUseTemplate = (bp) => {
        if (confirm(`'${bp.title}' 템플릿을 사용하여 새 프롬프트를 만드시겠습니까?`)) {
            navigate('/', { state: { template: bp } })
        }
    }

    return (
        <div className="h-full flex flex-col">
            {/* Compact Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 flex items-center">
                        <BookOpen className="w-6 h-6 mr-2 text-blue-600" />
                        모범 사례 (Best Practices)
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        검증된 프롬프트 템플릿 라이브러리
                    </p>
                </div>
                <div className="flex space-x-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-48"
                        />
                    </div>
                </div>
            </div>

            {/* Category Chips */}
            <div className="flex space-x-1 mb-4 overflow-x-auto pb-1 scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap border ${selectedCategory === cat
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Compact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 overflow-y-auto pb-4 pr-1">
                {filteredPractices.map((bp) => (
                    <div key={bp.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col group h-full">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-2">
                            {bp.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded flex items-center">
                                    <Hash className="w-2.5 h-2.5 mr-0.5 text-gray-400" />
                                    {tag}
                                </span>
                            ))}
                            {bp.tags.length > 2 && (
                                <span className="px-1.5 py-0.5 bg-gray-50 text-gray-400 text-[10px] rounded">+{bp.tags.length - 2}</span>
                            )}
                        </div>

                        {/* Title & Desc */}
                        <h3 className="text-sm font-bold text-gray-900 mb-1 truncate" title={bp.title}>
                            {bp.title}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 h-8 mb-3 leading-relaxed">
                            {bp.description}
                        </p>

                        {/* Mini Preview */}
                        <div className="bg-gray-50 rounded p-2 mb-3 border border-gray-100 font-mono text-[10px] text-gray-600 overflow-hidden h-14 relative group-hover:bg-blue-50/30 transition-colors">
                            {bp.content}
                            <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-gray-50 to-transparent group-hover:from-blue-50/30"></div>
                        </div>

                        {/* Compact Footer */}
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                            <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                                <div className="flex items-center" title="Likes">
                                    <ThumbsUp className="w-3 h-3 mr-0.5" />
                                    {bp.likes}
                                </div>
                                <div className="flex items-center" title="Used">
                                    <Download className="w-3 h-3 mr-0.5" />
                                    {bp.used}
                                </div>
                            </div>
                            <button
                                onClick={() => handleUseTemplate(bp)}
                                className="flex items-center px-2 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold hover:bg-blue-100 transition-colors"
                                title="이 템플릿 사용하기"
                            >
                                <Copy className="w-3 h-3 mr-1" />
                                사용
                            </button>
                        </div>
                    </div>
                ))}

                {filteredPractices.length === 0 && (
                    <div className="col-span-full py-16 text-center text-gray-400">
                        <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No templates found.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
