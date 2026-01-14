import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, User, ShieldCheck, Sparkles, Bot, Briefcase, Crown } from 'lucide-react'
import { prompts as initialPrompts } from '../data/mockData'
import NewPromptModal from '../components/common/NewPromptModal'

export default function PersonaGallery() {
    const navigate = useNavigate()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [prompts, setPrompts] = useState(initialPrompts)

    // Admin 카테고리인 프롬프트만 필터링 (시스템 페르소나)
    const personas = prompts.filter(p => p.category === 'admin')

    const styles = [
        { id: 'professional', icon: Briefcase, color: 'bg-indigo-50 text-indigo-600', label: '전문적' },
        { id: 'friendly', icon: Bot, color: 'bg-emerald-50 text-emerald-600', label: '친근함' },
        { id: 'strict', icon: ShieldCheck, color: 'bg-rose-50 text-rose-600', label: '엄격/보안' },
        { id: 'creative', icon: Sparkles, color: 'bg-violet-50 text-violet-600', label: '창의적' },
    ]

    const getRandomStyle = (id) => {
        // ID 기반으로 스타일 결정 (일관성 유지)
        const index = id % styles.length
        return styles[index]
    }

    const handleNewPrompt = (formData) => {
        const newPrompt = {
            id: Math.max(...prompts.map(p => p.id)) + 1,
            ...formData,
            category: 'admin', // 강제 설정
            status: 'new',
            version: 'v1.0',
            updatedAt: new Date().toISOString().split('T')[0],
        }
        setPrompts([newPrompt, ...prompts])
        setIsModalOpen(false)
        navigate(`/editor/${newPrompt.id}`)
    }

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                        <User className="w-8 h-8 mr-3 text-blue-600" />
                        페르소나 갤러리 (Persona Gallery)
                    </h2>
                    <p className="text-sm text-gray-500 mt-2 max-w-2xl">
                        우리 회사의 다양한 AI 인격(Persona)을 카드 형태로 관리합니다.
                        <br />
                        여기서 정의된 페르소나는 모든 업무 프롬프트의 <strong>'기반(Base)'</strong>이 됩니다.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm font-medium"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    새 페르소나 생성
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {personas.map((persona) => {
                    const style = getRandomStyle(persona.id)
                    const StyleIcon = style.icon

                    return (
                        <div
                            key={persona.id}
                            onClick={() => navigate(`/editor/${persona.id}`)}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <StyleIcon className="w-24 h-24" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${style.color}`}>
                                        <StyleIcon className="w-6 h-6" />
                                    </div>
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
                                        v{persona.version}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    {persona.name}
                                </h3>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">
                                    {persona.description}
                                </p>

                                <div className="flex items-center text-xs text-gray-500 bg-gray-50 rounded-lg p-2">
                                    <Crown className="w-3 h-3 mr-1.5 text-yellow-500" />
                                    <span>System Layer</span>
                                    <div className="mx-2 h-3 w-px bg-gray-300"></div>
                                    <span className="text-gray-400">{persona.outputFormat}</span>
                                </div>
                            </div>
                        </div>
                    )
                })}

                {/* Create New Card (Placeholder style) */}
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gray-50 rounded-2xl p-6 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all flex flex-col items-center justify-center text-gray-400 hover:text-blue-500 h-full min-h-[240px]"
                >
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-medium">새로운 페르소나 정의하기</span>
                </button>
            </div>

            <NewPromptModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleNewPrompt}
                workspaces={[]} // 워크스페이스 선택 생략 가능하게 하거나 mockData에서 가져와야 함
                initialCategory="admin"
            />
        </div>
    )
}
