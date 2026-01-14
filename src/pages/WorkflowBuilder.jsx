import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { GitMerge, Plus, Save, Play, Settings, MoreHorizontal, X, ArrowRight, Loader2, CheckCircle2, Link as LinkIcon, ChevronLeft, Search } from 'lucide-react'
import { workflows as initialWorkflows, prompts } from '../data/mockData'

export default function WorkflowBuilder() {
    const { workflowId } = useParams()
    const navigate = useNavigate()
    const [workflows, setWorkflows] = useState(initialWorkflows)

    // Load workflow by ID or start fresh
    const [currentWorkflow, setCurrentWorkflow] = useState(() => {
        if (workflowId && workflowId !== 'new') {
            return initialWorkflows.find(w => w.id === workflowId) || initialWorkflows[0]
        }
        return {
            id: 'new',
            name: '새 워크플로우',
            nodes: [],
            edges: []
        }
    })

    const [nodes, setNodes] = useState(currentWorkflow.nodes)
    const [edges, setEdges] = useState(currentWorkflow.edges)
    const [selectedNode, setSelectedNode] = useState(null)
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [agentSearchTerm, setAgentSearchTerm] = useState('')

    const filteredPrompts = prompts.filter(p =>
        p.name.toLowerCase().includes(agentSearchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(agentSearchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(agentSearchTerm.toLowerCase())
    )

    // Simulation State
    const [isSimulating, setIsSimulating] = useState(false)
    const [simulationLogs, setSimulationLogs] = useState([])
    const [activeNodeId, setActiveNodeId] = useState(null)

    // Data Mapping State
    const [mappingModal, setMappingModal] = useState({ isOpen: false, edge: null, sourceNode: null, targetNode: null })

    // Node Dragging State
    const [draggingNode, setDraggingNode] = useState(null)
    const canvasRef = useRef(null)

    // -------------------------------------------------------------------------
    // Drag & Drop from Sidebar
    // -------------------------------------------------------------------------
    const handleDragStartFromSidebar = (e, prompt) => {
        e.dataTransfer.setData('promptId', prompt.id)
        e.dataTransfer.setData('promptName', prompt.name)
        e.dataTransfer.setData('source', 'sidebar') // Mark source
    }

    const handleDrop = (e) => {
        e.preventDefault()
        const source = e.dataTransfer.getData('source')

        if (source === 'sidebar') {
            const promptId = e.dataTransfer.getData('promptId')
            const promptName = e.dataTransfer.getData('promptName')

            if (promptId) {
                const rect = e.currentTarget.getBoundingClientRect()
                const scrollLeft = e.currentTarget.scrollLeft
                const scrollTop = e.currentTarget.scrollTop

                // Calculate position relative to canvas content
                const x = e.clientX - rect.left + scrollLeft - 100
                const y = e.clientY - rect.top + scrollTop - 40

                const newNode = {
                    id: `n${Date.now()}`,
                    type: promptId === 'trigger' ? 'trigger' : 'agent',
                    label: promptName,
                    promptId: promptId === 'trigger' ? null : promptId,
                    x: Math.max(0, x),
                    y: Math.max(0, y)
                }
                setNodes(prev => [...prev, newNode])
            }
        }
    }

    const handleDragOver = (e) => e.preventDefault()

    // -------------------------------------------------------------------------
    // Node Moving Logic
    // -------------------------------------------------------------------------
    const handleNodeMouseDown = (e, nodeId) => {
        e.stopPropagation() // Prevent canvas click
        setDraggingNode({
            id: nodeId,
            startX: e.clientX,
            startY: e.clientY,
            originalX: nodes.find(n => n.id === nodeId).x,
            originalY: nodes.find(n => n.id === nodeId).y
        })
    }

    const handleCanvasMouseMove = (e) => {
        if (draggingNode) {
            const dx = e.clientX - draggingNode.startX
            const dy = e.clientY - draggingNode.startY

            setNodes(prev => prev.map(node => {
                if (node.id === draggingNode.id) {
                    return {
                        ...node,
                        x: Math.max(0, draggingNode.originalX + dx),
                        y: Math.max(0, draggingNode.originalY + dy)
                    }
                }
                return node
            }))
        }
    }

    const handleCanvasMouseUp = () => {
        setDraggingNode(null)
    }

    // -------------------------------------------------------------------------
    // Edge Connection & Mapping
    // -------------------------------------------------------------------------
    const handleNodeClick = (e, nodeId) => {
        e.stopPropagation()
        if (selectedNode && selectedNode !== nodeId) {
            const newEdge = {
                id: `e${Date.now()}`,
                source: selectedNode,
                target: nodeId,
                mapping: {} // Initialize empty mapping
            }
            setEdges(prev => [...prev, newEdge])
            setSelectedNode(null)
        } else {
            setSelectedNode(nodeId === selectedNode ? null : nodeId)
        }
    }

    const handleEdgeClick = (e, edge) => {
        e.stopPropagation()
        const sourceNode = nodes.find(n => n.id === edge.source)
        const targetNode = nodes.find(n => n.id === edge.target)
        setMappingModal({ isOpen: true, edge, sourceNode, targetNode })
    }

    const handleSaveMapping = (edgeId, newMapping) => {
        setEdges(prev => prev.map(edge =>
            edge.id === edgeId ? { ...edge, mapping: newMapping } : edge
        ))
        setMappingModal({ ...mappingModal, isOpen: false })
    }

    // -------------------------------------------------------------------------
    // Simulation Logic (Updated with Data Flow)
    // -------------------------------------------------------------------------
    const runSimulation = async () => {
        setIsSimulating(true)
        setSimulationLogs([])
        setActiveNodeId(null)

        const sortedNodes = [...nodes].sort((a, b) => a.x - b.x)

        const addLog = (msg) => setSimulationLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg }])

        addLog("🚀 워크플로우 시뮬레이션을 시작합니다...")

        let contextData = {} // Shared memory simulation

        for (const node of sortedNodes) {
            setActiveNodeId(node.id)
            addLog(`[${node.label}] 실행 중...`)
            await new Promise(r => setTimeout(r, 800))

            if (node.type === 'trigger') {
                contextData = { ...contextData, user_query: "환불하고 싶어요", customer_id: "C12345" }
                addLog(`✅ Trigger: 데이터 생성 { user_query, customer_id }`)
            } else {
                // Find incoming edge to check mapping
                const incomingEdge = edges.find(e => e.target === node.id)
                if (incomingEdge && incomingEdge.mapping && Object.keys(incomingEdge.mapping).length > 0) {
                    const mappedVars = Object.keys(incomingEdge.mapping).join(', ')
                    addLog(`🔗 Data Mapping: [${mappedVars}] 값이 전달됨`)
                }
                addLog(`✅ Agent: 처리 완료 (Output 생성됨)`)
            }
        }

        setActiveNodeId(null)
        addLog("🏁 워크플로우 실행이 완료되었습니다.")
        // setIsSimulating(false)
    }

    // -------------------------------------------------------------------------
    // Rendering
    // -------------------------------------------------------------------------
    const renderConnections = () => {
        return edges.map(edge => {
            const source = nodes.find(n => n.id === edge.source)
            const target = nodes.find(n => n.id === edge.target)
            if (!source || !target) return null

            const x1 = source.x + 180
            const y1 = source.y + 40
            const x2 = target.x
            const y2 = target.y + 40
            const mx = (x1 + x2) / 2
            const my = (y1 + y2) / 2

            const isMapped = edge.mapping && Object.keys(edge.mapping).length > 0

            return (
                <g key={edge.id} className="group">
                    {/* Hover Area (Thick invisible line for easier hover) */}
                    <path
                        d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                        stroke="transparent"
                        strokeWidth="20"
                        fill="none"
                        className="cursor-pointer"
                        onClick={(e) => handleEdgeClick(e, edge)}
                    />
                    {/* Visual Line */}
                    <path
                        d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                        stroke={selectedNode === edge.source ? "#3b82f6" : "#94a3b8"}
                        strokeWidth="2"
                        fill="none"
                        className="pointer-events-none"
                    />
                    {/* Middle Badge (Clickable) */}
                    <g
                        className="cursor-pointer hover:scale-110 transition-transform"
                        onClick={(e) => handleEdgeClick(e, edge)}
                    >
                        <circle cx={mx} cy={my} r="10" fill="white" stroke={isMapped ? "#3b82f6" : "#cbd5e1"} strokeWidth="2" />
                        <LinkIcon x={mx - 5} y={my - 5} width="10" height="10"
                            className={isMapped ? "text-blue-500" : "text-gray-400"}
                        />
                    </g>

                    {edge.label && (
                        <text x={mx} y={my - 15} textAnchor="middle" fill="#64748b" className="text-xs font-bold">{edge.label}</text>
                    )}
                </g>
            )
        })
    }

    return (
        <div className="h-full flex flex-col overflow-hidden relative">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <div className="flex items-center">
                    <button
                        onClick={() => navigate('/workflow')}
                        className="mr-3 p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                        title="목록으로 돌아가기"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                        <GitMerge className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <input
                            value={currentWorkflow.name}
                            onChange={(e) => setCurrentWorkflow(prev => ({ ...prev, name: e.target.value }))}
                            className="text-xl font-bold text-gray-900 bg-transparent border-none focus:ring-0 p-0 hover:bg-gray-50 rounded"
                        />
                        <p className="text-xs text-gray-500">Nolan Orchestra Workflow Builder</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={runSimulation}
                        disabled={isSimulating}
                        className={`flex items-center px-4 py-2 border rounded-lg text-sm font-medium transition-colors
                            ${isSimulating
                                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                                : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-700'
                            }`}
                    >
                        {isSimulating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
                        {isSimulating ? '실행 중...' : '시뮬레이션'}
                    </button>
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                        <Save className="w-4 h-4 mr-2" />
                        저장
                    </button>
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                    >
                        <Settings className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden border border-gray-200 rounded-xl bg-gray-50 relative">

                {/* Sidebar (Palette) - Moved to Left */}
                {isSidebarOpen && (
                    <div className="w-80 border-r border-gray-200 bg-white flex flex-col shadow-sm z-10 transition-all flex-shrink-0">
                        <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col gap-3">
                            <div className="font-bold text-sm text-gray-700 flex justify-between items-center">
                                <span>에이전트 라이브러리</span>
                                <span className="text-xs font-normal text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">{filteredPrompts.length}</span>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="에이전트 이름, 태그 검색..."
                                    className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                                    value={agentSearchTerm}
                                    onChange={(e) => setAgentSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {/* Special Nodes - Only show if not searching or if 'trigger' matches */}
                            {(!agentSearchTerm || 'trigger'.includes(agentSearchTerm.toLowerCase())) && (
                                <>
                                    <div
                                        className="bg-purple-50 border border-purple-200 p-3 rounded-lg cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
                                        draggable
                                        onDragStart={(e) => handleDragStartFromSidebar(e, { id: 'trigger', name: 'Trigger Event' })}
                                    >
                                        <div className="flex items-center">
                                            <Play className="w-4 h-4 text-purple-600 mr-2" />
                                            <div>
                                                <div className="font-bold text-sm text-purple-900">Trigger</div>
                                                <div className="text-[10px] text-purple-600">워크플로우 시작점</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="border-t border-gray-100 my-2"></div>
                                </>
                            )}

                            {/* Available Prompts */}
                            {filteredPrompts.map(prompt => (
                                <div
                                    key={prompt.id}
                                    className="bg-white border border-gray-200 p-3 rounded-lg cursor-grab active:cursor-grabbing hover:border-blue-400 hover:shadow-md transition-all group"
                                    draggable
                                    onDragStart={(e) => handleDragStartFromSidebar(e, prompt)}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${prompt.category === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
                                            }`}>
                                            {prompt.category}
                                        </span>
                                        <MoreHorizontal className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100" />
                                    </div>
                                    <h4 className="font-bold text-sm text-gray-900 mb-1">{prompt.name}</h4>
                                    <p className="text-xs text-gray-500 line-clamp-2">{prompt.description}</p>
                                </div>
                            ))}

                            {filteredPrompts.length === 0 && (
                                <div className="text-center py-8 text-gray-400 text-xs">
                                    검색 결과가 없습니다.
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Canvas */}
                <div
                    ref={canvasRef}
                    className="flex-1 relative overflow-auto custom-scrollbar select-none bg-gray-50"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onMouseMove={handleCanvasMouseMove}
                    onMouseUp={handleCanvasMouseUp}
                    onMouseLeave={handleCanvasMouseUp}
                    style={{
                        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                        cursor: draggingNode ? 'grabbing' : 'default'
                    }}
                >
                    <svg className="absolute inset-0 w-full h-full" style={{ minWidth: '1000px', minHeight: '800px', zIndex: 0 }}>
                        {renderConnections()}
                    </svg>

                    {nodes.map(node => (
                        <div
                            id={`node-${node.id}`}
                            key={node.id}
                            onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                            onClick={(e) => handleNodeClick(e, node.id)}
                            className={`absolute w-64 bg-white rounded-lg shadow-sm border-2 transition-shadow cursor-grab active:cursor-grabbing group
                                ${selectedNode === node.id ? 'border-blue-500 ring-2 ring-blue-100' :
                                    activeNodeId === node.id ? 'border-green-500 ring-4 ring-green-100 shadow-xl scale-105 transition-transform' :
                                        'border-gray-200 hover:border-blue-300'}
                            `}
                            style={{ left: node.x, top: node.y, zIndex: activeNodeId === node.id ? 10 : 1 }}
                        >
                            {/* Node Header */}
                            <div className={`px-4 py-2 border-b border-gray-100 flex justify-between items-center rounded-t-lg
                                ${node.type === 'trigger' ? 'bg-purple-50' : 'bg-gray-50'}
                            `}>
                                <div className="flex items-center">
                                    <div className={`w-2 h-2 rounded-full mr-2 ${node.type === 'trigger' ? 'bg-purple-500' :
                                        node.type === 'agent' ? 'bg-blue-500' : 'bg-gray-400'
                                        }`} />
                                    <span className="text-xs font-bold text-gray-700 uppercase">{node.type}</span>
                                </div>
                                <button
                                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        setNodes(prev => prev.filter(n => n.id !== node.id))
                                        setEdges(prev => prev.filter(edge => edge.source !== node.id && edge.target !== node.id))
                                    }}
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>

                            {/* Node Body */}
                            <div className="p-4">
                                <h4 className="font-bold text-gray-900 text-sm mb-1">{node.label}</h4>
                                {node.promptId && (
                                    <div className="mt-2 space-y-1">
                                        <div className="text-[10px] text-gray-400">Input Variables:</div>
                                        <div className="flex flex-wrap gap-1">
                                            {['{query}', '{context}'].map(v => (
                                                <span key={v} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded">{v}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Ports (Visual Only) */}
                            <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-gray-300 rounded-full"></div>
                            <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-gray-300 rounded-full hover:border-blue-500 hover:bg-blue-50"></div>
                        </div>
                    ))}
                </div>

                {/* Simulation Logs Panel */}
                {simulationLogs.length > 0 && (
                    <div className="absolute bottom-4 right-4 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[400px] animate-in slide-in-from-bottom-10 fade-in z-20">
                        <div className="p-3 bg-gray-900 text-white flex justify-between items-center">
                            <span className="font-bold text-sm flex items-center">
                                <Terminal className="w-4 h-4 mr-2" />
                                시뮬레이션 로그
                            </span>
                            <button onClick={() => { setSimulationLogs([]); setIsSimulating(false) }} className="text-gray-400 hover:text-white">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-3 bg-gray-50 text-xs font-mono space-y-2">
                            {simulationLogs.map((log, idx) => (
                                <div key={idx} className="flex space-x-2">
                                    <span className="text-gray-400">[{log.time}]</span>
                                    <span className={log.msg.includes('완료') ? 'text-green-600 font-bold' : log.msg.includes('Mapping') ? 'text-blue-600 font-bold' : 'text-gray-700'}>
                                        {log.msg}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Mapping Modal Overlay */}
                {mappingModal.isOpen && (
                    <DataMappingModal
                        edge={mappingModal.edge}
                        sourceNode={mappingModal.sourceNode}
                        targetNode={mappingModal.targetNode}
                        onClose={() => setMappingModal({ ...mappingModal, isOpen: false })}
                        onSave={handleSaveMapping}
                    />
                )}
            </div>
        </div>
    )
}

function Terminal({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polyline points="4 17 10 11 4 5"></polyline>
            <line x1="12" y1="19" x2="20" y2="19"></line>
        </svg>
    )
}

function DataMappingModal({ edge, sourceNode, targetNode, onClose, onSave }) {
    // Mock Data for schema
    const sourceOutputs = [
        { key: 'category', type: 'string', label: '분류 결과' },
        { key: 'confidence', type: 'number', label: '신뢰도' },
        { key: 'reason', type: 'string', label: '판단 사유' }
    ]

    const targetInputs = [
        { key: '{query}', required: true },
        { key: '{category}', required: true },
        { key: '{history}', required: false }
    ]

    const [mapping, setMapping] = useState(edge.mapping || {})

    const handleConnect = (targetKey, sourceKey) => {
        setMapping(prev => ({ ...prev, [targetKey]: sourceKey }))
    }

    const handleDisconnect = (targetKey) => {
        const newMapping = { ...mapping }
        delete newMapping[targetKey]
        setMapping(newMapping)
    }

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-2xl w-[600px] max-w-full overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h3 className="font-bold text-gray-900 flex items-center">
                        <LinkIcon className="w-4 h-4 mr-2 text-blue-600" />
                        데이터 매핑 (Data Mapping)
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                    <div className="flex justify-between items-center mb-6 text-sm text-gray-500">
                        <div className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{sourceNode?.label}</div>
                        <ArrowRight className="w-4 h-4" />
                        <div className="font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">{targetNode?.label}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 relative">
                        {/* Source Outputs */}
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Source Outputs</h4>
                            {sourceOutputs.map(out => (
                                <div key={out.key} className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex justify-between items-center group hover:border-blue-300 cursor-grab">
                                    <div>
                                        <div className="font-mono text-xs font-bold text-gray-800">{out.key}</div>
                                        <div className="text-[10px] text-gray-500">{out.type}</div>
                                    </div>
                                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                </div>
                            ))}
                        </div>

                        {/* Target Inputs */}
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Target Inputs</h4>
                            {targetInputs.map(inp => (
                                <div key={inp.key} className="p-3 bg-white border border-gray-300 rounded-lg flex justify-between items-center relative">
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${mapping[inp.key] ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        <div>
                                            <div className="font-mono text-xs font-bold text-gray-800">{inp.key}</div>
                                            {inp.required && <span className="text-[10px] text-red-500">Required</span>}
                                        </div>
                                    </div>

                                    {/* Mapped Value Display */}
                                    {mapping[inp.key] ? (
                                        <div className="flex items-center">
                                            <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mr-2">
                                                {mapping[inp.key]}
                                            </span>
                                            <button onClick={() => handleDisconnect(inp.key)} className="text-gray-400 hover:text-red-500">
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ) : (
                                        <select
                                            className="text-xs border-gray-200 rounded focus:ring-blue-500"
                                            onChange={(e) => handleConnect(inp.key, e.target.value)}
                                            value=""
                                        >
                                            <option value="" disabled>Select mapping...</option>
                                            {sourceOutputs.map(out => (
                                                <option key={out.key} value={out.key}>{out.key}</option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-2">
                    <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg text-sm font-medium">Cancel</button>
                    <button onClick={() => onSave(edge.id, mapping)} className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-medium">Save Mapping</button>
                </div>
            </div>
        </div>
    )
}
