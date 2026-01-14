import { useState, useMemo } from 'react'
import { Globe, Plus, Database, Users, ArrowRight, Settings, MoreVertical, Search, Building2, ShoppingBag, Landmark, Smartphone, X, User, Key, Shield, Info, Check, Save, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

// Generate 100 mock domains for testing
const generateMockDomains = () => {
    return Array.from({ length: 100 }, (_, i) => ({
        id: `d${i + 1}`,
        name: `Tenant ${i + 1} - ${['Samsung', 'LG', 'Hyundai', 'SK', 'Posco'][i % 5]} ${['Electronics', 'Motors', 'Chemicals', 'Telecom', 'Steel'][i % 5]}`,
        logo: ['🏢', 'bank', '🚀'][i % 3],
        description: `Enterprise environment for tenant ${i + 1}.`,
        dbConfig: {
            host: `db${i + 1}.internal.net`,
            schema: `tenant_${i + 100}`,
            type: ['PostgreSQL', 'MySQL', 'Oracle'][i % 3],
            user: `admin_${i + 1}`,
            password: `pass_${i + 1}`
        },
        promptCount: Math.floor(Math.random() * 1000)
    }))
}

export default function DomainManager() {
    // Initialize with 100 items
    const [domains, setDomains] = useState(generateMockDomains())
    const [searchTerm, setSearchTerm] = useState('')
    const [activeDomainId, setActiveDomainId] = useState(null)

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 15

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isEditMode, setIsEditMode] = useState(false)
    const [activeTab, setActiveTab] = useState('general')

    const [domainForm, setDomainForm] = useState({
        id: '', name: '', description: '', dbHost: '', dbSchema: '', logo: '🏢', dbType: 'PostgreSQL', dbUser: '', dbPassword: ''
    })

    // Member Management Mock State
    const [members, setMembers] = useState([
        { id: 1, name: 'Administrator', userId: 'admin', pw: 'password123' },
        { id: 2, name: 'Manager', userId: 'manager', pw: 'manage@1' }
    ])
    const [isMemberFormOpen, setIsMemberFormOpen] = useState(false)
    const [memberForm, setMemberForm] = useState({ id: null, name: '', userId: '', pw: '' })

    // Filter Logic
    const filteredDomains = useMemo(() => {
        return domains.filter(d =>
            d.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [domains, searchTerm])

    // Pagination Logic
    const totalPages = Math.ceil(filteredDomains.length / itemsPerPage)
    const currentItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filteredDomains.slice(start, start + itemsPerPage)
    }, [filteredDomains, currentPage])

    // Reset pagination when search changes
    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(1)
    }

    const handleEnterWorkspace = (domain) => {
        setActiveDomainId(domain.id)
        alert(`'${domain.name}' 워크스페이스로 전환되었습니다.\nDB Config: ${domain.dbConfig.host} (${domain.dbConfig.schema})\nUser: ${domain.dbConfig.user || 'N/A'}`)
    }

    const handleOpenCreateModal = () => {
        setDomainForm({ id: '', name: '', description: '', dbHost: '', dbSchema: '', logo: '🏢', dbType: 'PostgreSQL', dbUser: '', dbPassword: '' })
        setIsEditMode(false)
        setActiveTab('general')
        setIsModalOpen(true)
    }

    const handleEditDomain = (domain) => {
        setDomainForm({
            id: domain.id,
            name: domain.name,
            description: domain.description,
            dbHost: domain.dbConfig.host,
            dbSchema: domain.dbConfig.schema,
            logo: domain.logo,
            dbConfig: domain.dbConfig,
            dbType: domain.dbConfig.type,
            dbUser: domain.dbConfig.user || '',
            dbPassword: domain.dbConfig.password || ''
        })
        setIsEditMode(true)
        setActiveTab('general')
        setIsModalOpen(true)
    }

    const handleSaveDomain = () => {
        if (isEditMode) {
            // Update existing
            setDomains(domains.map(d => d.id === domainForm.id ? {
                ...d,
                name: domainForm.name,
                description: domainForm.description,
                logo: domainForm.logo,
                dbConfig: {
                    ...d.dbConfig,
                    host: domainForm.dbHost,
                    schema: domainForm.dbSchema,
                    type: domainForm.dbType,
                    user: domainForm.dbUser,
                    password: domainForm.dbPassword
                }
            } : d))
        } else {
            // Create new
            const newId = `d${domains.length + 1}`
            const domain = {
                id: newId,
                name: domainForm.name,
                logo: domainForm.logo,
                description: domainForm.description,
                dbConfig: {
                    host: domainForm.dbHost,
                    type: domainForm.dbType,
                    schema: domainForm.dbSchema,
                    user: domainForm.dbUser,
                    password: domainForm.dbPassword
                },
                promptCount: 0
            }
            setDomains([domain, ...domains]) // Add to top
        }
        setIsModalOpen(false)
    }

    // Member Handlers
    const handleAddMemberClick = () => {
        setMemberForm({ id: null, name: '', userId: '', pw: '' })
        setIsMemberFormOpen(true)
    }

    const handleEditMemberClick = (member) => {
        setMemberForm({ ...member })
        setIsMemberFormOpen(true)
    }

    const handleDeleteMember = (id) => {
        if (window.confirm('정말 삭제하시겠습니까?')) {
            setMembers(members.filter(m => m.id !== id))
        }
    }

    const handleSaveMember = () => {
        if (memberForm.id) {
            // Update
            setMembers(members.map(m => m.id === memberForm.id ? memberForm : m))
        } else {
            // Create
            const newMember = { ...memberForm, id: Date.now() } // Simple ID generation
            setMembers([...members, newMember])
        }
        setIsMemberFormOpen(false)
    }

    const tabs = [
        { id: 'general', label: '기본 설정', icon: Info },
        { id: 'members', label: '멤버 관리', icon: Users },
        { id: 'env', label: '환경 변수', icon: Key },
        { id: 'permissions', label: '권한 설정', icon: Shield },
    ]

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center mb-1">
                        <Globe className="w-7 h-7 mr-2 text-blue-600" />
                        도메인 관리
                    </h1>
                    <p className="text-gray-500 text-xs">
                        Total {filteredDomains.length} Domains
                    </p>
                </div>
                <button
                    onClick={handleOpenCreateModal}
                    className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-all text-xs font-bold"
                >
                    <Plus className="w-4 h-4 mr-1" />
                    도메인 추가
                </button>
            </div>

            {/* Active Workspace Banner */}
            {activeDomainId && (
                <div className="bg-blue-900 text-white p-2.5 rounded-lg mb-3 flex justify-between items-center shadow-md animate-in fade-in slide-in-from-top-2 flex-shrink-0">
                    <div className="flex items-center">
                        <div className="p-1 px-2 bg-white/10 rounded mr-3">
                            <Building2 className="w-4 h-4 text-blue-300" />
                        </div>
                        <div>
                            <div className="text-blue-200 text-[10px] font-bold uppercase tracking-wider">Current Workspace</div>
                            <div className="text-sm font-bold flex items-center">
                                {domains.find(d => d.id === activeDomainId)?.name}
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => setActiveDomainId(null)}
                        className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs font-medium transition-colors"
                    >
                        Exit
                    </button>
                </div>
            )}

            {/* Search */}
            <div className="mb-3 relative flex-shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="도메인명 검색..."
                    className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value)
                        setCurrentPage(1)
                    }}
                />
            </div>

            {/* List Table Container */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex-1 flex flex-col overflow-hidden">
                <div className="overflow-y-auto flex-1">
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-gray-50 z-10 shadow-sm">
                            <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                <th className="px-4 py-2 w-[35%]">도메인</th>
                                <th className="px-4 py-2 w-[25%]">DB 접속 정보</th>
                                <th className="px-4 py-2 w-[15%] text-center">프롬프트</th>
                                <th className="px-4 py-2 w-[15%] text-right">관리</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {currentItems.map(domain => (
                                <tr key={domain.id} className={`hover:bg-gray-50 transition-colors group ${activeDomainId === domain.id ? 'bg-blue-50/50' : ''}`}>
                                    <td className="px-4 py-2.5">
                                        <div className="flex items-center">
                                            <div className="mr-3 text-gray-400 group-hover:text-blue-500 transition-colors">
                                                {domain.logo === 'bank' ? <Landmark className="w-4 h-4" /> :
                                                    domain.logo === '🚀' ? <ShoppingBag className="w-4 h-4" /> :
                                                        <Building2 className="w-4 h-4" />}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm text-gray-900 leading-tight">{domain.name}</div>
                                                <div className="text-xs text-gray-400 truncate max-w-[200px]">{domain.description}</div>
                                            </div>
                                            {activeDomainId === domain.id && <span className="ml-2 px-1 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded font-bold">ACTIVE</span>}
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="flex flex-col">
                                            <div className="flex items-center text-xs font-mono text-gray-600">
                                                <Database className="w-3 h-3 mr-1.5 text-blue-400" />
                                                {domain.dbConfig.host}
                                            </div>
                                            <div className="text-[10px] text-gray-400 pl-4.5">
                                                {domain.dbConfig.schema} ({domain.dbConfig.type})
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5 text-center">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                                            {domain.promptCount}
                                        </span>
                                    </td>
                                    <td className="px-4 py-2.5 text-right">
                                        <div className="flex items-center justify-end space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleEditDomain(domain)}
                                                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                                                title="설정"
                                            >
                                                <Settings className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                onClick={() => handleEnterWorkspace(domain)}
                                                className="flex items-center px-2 py-1 border border-gray-200 rounded text-[10px] font-bold text-gray-600 hover:bg-blue-600 hover:text-white hover:border-transparent transition-all"
                                            >
                                                진입
                                                <ArrowRight className="w-2.5 h-2.5 ml-1" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                <div className="border-t border-gray-200 bg-gray-50 p-2 flex items-center justify-between flex-shrink-0">
                    <div className="text-xs text-gray-500 px-2">
                        Showing <span className="font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-bold">{Math.min(currentPage * itemsPerPage, filteredDomains.length)}</span> of <span className="font-bold">{filteredDomains.length}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <button
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage === 1}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronsLeft className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4 text-gray-600" />
                        </button>

                        <div className="flex items-center px-2 space-x-1">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                // Simple logic to show window of pages around current
                                let pageNum = currentPage - 2 + i
                                if (currentPage < 3) pageNum = i + 1
                                if (currentPage > totalPages - 2) pageNum = totalPages - 4 + i

                                if (pageNum > 0 && pageNum <= totalPages) {
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => setCurrentPage(pageNum)}
                                            className={`w-6 h-6 flex items-center justify-center rounded text-xs font-medium transition-colors ${currentPage === pageNum
                                                    ? 'bg-blue-600 text-white'
                                                    : 'hover:bg-gray-200 text-gray-600'
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    )
                                }
                                return null
                            })}
                        </div>

                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronsRight className="w-4 h-4 text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Comprehensive Domain Settings Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[600px] overflow-hidden flex animate-in zoom-in-95 duration-200">
                        {/* Sidebar */}
                        <div className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
                            <div className="p-5 border-b border-gray-200">
                                <h2 className="text-lg font-bold text-gray-900">{isEditMode ? '도메인 설정' : '새 도메인'}</h2>
                                <p className="text-xs text-gray-500 mt-1">{isEditMode ? '기존 도메인 정보 수정' : '새로운 테넌트 생성'}</p>
                            </div>
                            <nav className="flex-1 p-3 space-y-1">
                                {tabs.map(tab => {
                                    const Icon = tab.icon
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.id
                                                ? 'bg-blue-50 text-blue-700'
                                                : 'text-gray-600 hover:bg-gray-100'
                                                }`}
                                        >
                                            <Icon className={`w-4 h-4 mr-3 ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}`} />
                                            {tab.label}
                                        </button>
                                    )
                                })}
                            </nav>
                            <div className="p-4 border-t border-gray-200">
                                <div className="flex items-center text-xs text-gray-500">
                                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                                    System Status: Normal
                                </div>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 flex flex-col bg-white">
                            {/* Content Header */}
                            <div className="flex justify-end p-4 absolute top-0 right-0 z-10">
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 relative">
                                {/* General Tab */}
                                {activeTab === 'general' && (
                                    <div className="space-y-6 max-w-2xl animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div className="border-b border-gray-100 pb-4 mb-6">
                                            <h3 className="text-lg font-bold text-gray-900">기본 정보</h3>
                                            <p className="text-sm text-gray-500">도메인의 기본적인 식별 정보와 설명을 관리합니다.</p>
                                        </div>
                                        <div className="grid grid-cols-1 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">도메인/회사명</label>
                                                <input
                                                    type="text"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    value={domainForm.name}
                                                    onChange={e => setDomainForm({ ...domainForm, name: e.target.value })}
                                                    placeholder="예: Samsung Electronics"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
                                                <textarea
                                                    rows={3}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    value={domainForm.description}
                                                    onChange={e => setDomainForm({ ...domainForm, description: e.target.value })}
                                                    placeholder="도메인에 대한 간단한 설명을 입력하세요."
                                                />
                                            </div>
                                        </div>

                                        <div className="border-b border-gray-100 pb-4 mb-6 mt-8">
                                            <h3 className="text-lg font-bold text-gray-900">데이터베이스 연결</h3>
                                            <p className="text-sm text-gray-500">이 도메인이 사용할 전용 데이터베이스 정보를 설정합니다.</p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">DB Host (IP/URL)</label>
                                                <div className="flex">
                                                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                                                        <Database className="w-4 h-4" />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                                                        value={domainForm.dbHost}
                                                        onChange={e => setDomainForm({ ...domainForm, dbHost: e.target.value })}
                                                        placeholder="db.example.com"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Schema Name</label>
                                                <input
                                                    type="text"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                                                    value={domainForm.dbSchema}
                                                    onChange={e => setDomainForm({ ...domainForm, dbSchema: e.target.value })}
                                                    placeholder="public"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">DBMS Type</label>
                                                <select
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    value={domainForm.dbType}
                                                    onChange={e => setDomainForm({ ...domainForm, dbType: e.target.value })}
                                                >
                                                    <option>PostgreSQL</option>
                                                    <option>MySQL</option>
                                                    <option>Oracle</option>
                                                    <option>Snowflake</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">DB User ID</label>
                                                <input
                                                    type="text"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    value={domainForm.dbUser}
                                                    onChange={e => setDomainForm({ ...domainForm, dbUser: e.target.value })}
                                                    placeholder="admin"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">DB Password</label>
                                                <input
                                                    type="password"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    value={domainForm.dbPassword}
                                                    onChange={e => setDomainForm({ ...domainForm, dbPassword: e.target.value })}
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Members Tab */}
                                {activeTab === 'members' && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                                            <div className="flex items-center">
                                                <Users className="w-5 h-5 text-purple-800 mr-2" />
                                                <h3 className="text-lg font-bold text-gray-900">사용자 목록</h3>
                                            </div>
                                            <button
                                                onClick={handleAddMemberClick}
                                                className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 shadow-sm transition-colors"
                                            >
                                                + 사용자 추가
                                            </button>
                                        </div>

                                        {/* Inline Add/Edit Form */}
                                        {isMemberFormOpen && (
                                            <div className="mb-4 p-4 bg-gray-50 border border-gray-200 rounded-lg animate-in slide-in-from-top-2">
                                                <h4 className="text-sm font-bold text-gray-700 mb-3 block">
                                                    {memberForm.id ? '사용자 정보 수정' : '새 사용자 추가'}
                                                </h4>
                                                <div className="flex space-x-3 items-start">
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            placeholder="이름"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                                                            value={memberForm.name}
                                                            onChange={e => setMemberForm({ ...memberForm, name: e.target.value })}
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            placeholder="ID"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                                                            value={memberForm.userId}
                                                            onChange={e => setMemberForm({ ...memberForm, userId: e.target.value })}
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            placeholder="비밀번호"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                                                            value={memberForm.pw}
                                                            onChange={e => setMemberForm({ ...memberForm, pw: e.target.value })}
                                                        />
                                                    </div>
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={handleSaveMember}
                                                            className="px-3 py-2 bg-blue-600 text-white rounded text-sm font-bold hover:bg-blue-700"
                                                        >
                                                            저장
                                                        </button>
                                                        <button
                                                            onClick={() => setIsMemberFormOpen(false)}
                                                            className="px-3 py-2 bg-white border border-gray-300 text-gray-600 rounded text-sm hover:bg-gray-50"
                                                        >
                                                            취소
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                                            <table className="w-full text-left text-sm">
                                                <thead>
                                                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 font-medium h-10">
                                                        <th className="px-6 py-2 w-1/4 align-middle">이름</th>
                                                        <th className="px-6 py-2 w-1/4 align-middle">ID</th>
                                                        <th className="px-6 py-2 w-1/4 align-middle">비밀번호</th>
                                                        <th className="px-6 py-2 w-1/4 text-right align-middle">관리</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    {members.map((user) => (
                                                        <tr key={user.id} className="hover:bg-gray-50 h-14">
                                                            <td className="px-6 py-2 font-medium text-gray-900 align-middle">{user.name}</td>
                                                            <td className="px-6 py-2 text-gray-500 align-middle">{user.userId}</td>
                                                            <td className="px-6 py-2 text-gray-400 font-bold text-lg tracking-widest align-middle">••••••</td>
                                                            <td className="px-6 py-2 text-right align-middle">
                                                                <div className="flex items-center justify-end space-x-3">
                                                                    <button
                                                                        onClick={() => handleEditMemberClick(user)}
                                                                        className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                                                                    >
                                                                        수정
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDeleteMember(user.id)}
                                                                        className="text-red-500 hover:text-red-700 font-medium text-sm transition-colors"
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {members.length === 0 && (
                                                        <tr>
                                                            <td colSpan="4" className="px-6 py-8 text-center text-gray-400 text-sm">
                                                                등록된 사용자가 없습니다.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>

                                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100 text-xs text-yellow-800 flex items-start">
                                            <Info className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                                            <div>
                                                데모 버전에서는 멤버 관리 기능이 시뮬레이션으로 동작합니다. 실제 데이터는 변경되지 않습니다.
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Env Tab */}
                                {activeTab === 'env' && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">환경 변수</h3>
                                                <p className="text-sm text-gray-500">도메인별 전용 설정값(API Key, Theme 등)을 관리합니다.</p>
                                            </div>
                                            <button className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
                                                + 변수 추가
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center space-x-2">
                                                <input type="text" value="API_KEY" className="w-1/3 px-3 py-2 text-sm border rounded bg-gray-50 font-mono" readOnly />
                                                <input type="password" value="sk-xxxxxxxxxxxxxxxx" className="flex-1 px-3 py-2 text-sm border rounded bg-gray-50 font-mono" readOnly />
                                                <button className="p-2 text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <input type="text" value="THEME_COLOR" className="w-1/3 px-3 py-2 text-sm border rounded font-mono" />
                                                <input type="text" value="#2563EB" className="flex-1 px-3 py-2 text-sm border rounded font-mono" />
                                                <button className="p-2 text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Permissions Tab */}
                                {activeTab === 'permissions' && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div className="border-b border-gray-100 pb-4">
                                            <h3 className="text-lg font-bold text-gray-900">권한 및 기능 설정</h3>
                                            <p className="text-sm text-gray-500">이 도메인에서 사용할 수 있는 기능을 제어합니다.</p>
                                        </div>

                                        <div className="space-y-4">
                                            {[
                                                { label: '공개 링크 공유 허용 (Public Sharing)', desc: '프롬프트 및 결과를 외부 링크로 공유할 수 있습니다.', checked: true },
                                                { label: '베타 기능 접근 (Beta Features)', desc: '실험적인 AI 기능을 조기에 사용할 수 있습니다.', checked: false },
                                                { label: 'API 접근 허용', desc: '외부 시스템에서 API를 통해 이 도메인의 데이터에 접근할 수 있습니다.', checked: true },
                                                { label: '데이터 내보내기 제한', desc: '일반 사용자의 대량 데이터 다운로드를 제한합니다.', checked: false },
                                            ].map((perm, idx) => (
                                                <div key={idx} className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                                    <div>
                                                        <div className="font-bold text-gray-900 text-sm">{perm.label}</div>
                                                        <div className="text-xs text-gray-500 mt-1">{perm.desc}</div>
                                                    </div>
                                                    <div className={`w-10 h-6 rounded-full relative transition-colors ${perm.checked ? 'bg-blue-600' : 'bg-gray-300'}`}>
                                                        <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${perm.checked ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="p-5 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 text-gray-600 hover:bg-gray-200 rounded-lg font-medium text-sm transition-colors"
                                >
                                    취소
                                </button>
                                <button
                                    onClick={handleSaveDomain}
                                    className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 font-bold text-sm transition-all flex items-center"
                                >
                                    <Check className="w-4 h-4 mr-2" />
                                    {isEditMode ? '설정 저장' : '도메인 생성'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
