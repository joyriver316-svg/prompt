import { useState, useEffect } from 'react'
import { X, Play, RefreshCw, AlertCircle, CheckCircle, Terminal } from 'lucide-react'

export default function TestRunModal({ isOpen, onClose, prompt }) {
    const [variables, setVariables] = useState({})
    const [isRunning, setIsRunning] = useState(false)
    const [result, setResult] = useState(null)
    const [logs, setLogs] = useState([])

    // 프롬프트 변경 시 변수 추출 및 초기화
    useEffect(() => {
        if (isOpen && prompt) {
            const extractedVars = prompt.instructions.match(/\{[^}]+\}/g) || []
            const uniqueVars = [...new Set(extractedVars)]
            const initialVars = {}
            uniqueVars.forEach(v => {
                initialVars[v] = ''
            })
            setVariables(initialVars)
            setResult(null)
            setLogs([])
        }
    }, [isOpen, prompt])

    if (!isOpen || !prompt) return null

    const handleRunTest = () => {
        // 필수 변수 체크
        const missing = Object.entries(variables).filter(([_, val]) => !val.trim())
        if (missing.length > 0) {
            alert(`다음 변수 값을 입력해주세요: ${missing.map(([k]) => k).join(', ')}`)
            return
        }

        setIsRunning(true)
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 테스트 시작...`])

        // Mock API 호출 시뮬레이션
        setTimeout(() => {
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 프롬프트 컴파일 완료`])

            setTimeout(() => {
                setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] AI 모델 (${prompt.model || 'GPT-4'}) 응답 수신 중...`])

                setTimeout(() => {
                    const mockResult = generateMockResult(prompt, variables)
                    setResult(mockResult)
                    setIsRunning(false)
                    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 테스트 완료 (소요시간: 1.2s)`])
                }, 800)
            }, 600)
        }, 500)
    }

    const generateMockResult = (prompt, vars) => {
        if (prompt.outputFormat === 'JSON') {
            return JSON.stringify({
                status: "success",
                result: {
                    analysis: "테스트 실행 결과입니다.",
                    ...Object.keys(vars).reduce((acc, Key) => ({
                        ...acc,
                        [Key.replace(/[{}]/g, '').toLowerCase()]: vars[Key] || "sample value"
                    }), {}),
                    confidence: 0.98
                },
                metadata: {
                    model: "gpt-4-turbo",
                    tokens: 154
                }
            }, null, 2)
        }
        return `[System] ${prompt.role}\n\n[AI Response]\n입력하신 변수에 대한 처리 결과입니다.\n\n${Object.entries(vars).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n\n요청하신 작업이 성공적으로 처리되었습니다.`
    }

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Play className="w-5 h-5 text-blue-600" />
                            빠른 테스트 실행
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">{prompt.name} ({prompt.version})</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Variables Input */}
                    {Object.keys(variables).length > 0 ? (
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                            <h4 className="text-sm font-bold text-blue-900 mb-4 flex items-center">
                                <AlertCircle className="w-4 h-4 mr-2" />
                                테스트 변수 입력
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {Object.keys(variables).map(variable => (
                                    <div key={variable}>
                                        <label className="block text-xs font-semibold text-blue-800 mb-1.5 font-mono">
                                            {variable}
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="테스트 값 입력"
                                            value={variables[variable]}
                                            onChange={(e) => setVariables(prev => ({ ...prev, [variable]: e.target.value }))}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-500 text-sm">
                            입력이 필요한 변수가 없습니다. 바로 실행해보세요!
                        </div>
                    )}

                    {/* Console/Output */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <h4 className="text-sm font-bold text-gray-900 flex items-center">
                                <Terminal className="w-4 h-4 mr-2 text-gray-500" />
                                실행 결과
                            </h4>
                            {result && (
                                <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium flex items-center">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Success
                                </span>
                            )}
                        </div>
                        <div className="bg-gray-900 rounded-xl p-4 min-h-[200px] font-mono text-sm text-gray-300 relative overflow-hidden">
                            {isRunning && (
                                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center z-10">
                                    <RefreshCw className="w-8 h-8 text-blue-400 animate-spin" />
                                </div>
                            )}

                            {logs.map((log, i) => (
                                <div key={i} className="text-xs text-gray-500 mb-1">{log}</div>
                            ))}

                            {result && (
                                <div className="mt-4 pt-4 border-t border-gray-800 animate-in slide-in-from-bottom-2">
                                    <span className="text-green-400">root@nm-agent:~$</span> output received<br />
                                    <div className="text-white mt-2 whitespace-pre-wrap break-all">
                                        {result}
                                    </div>
                                </div>
                            )}

                            {!isRunning && !result && logs.length === 0 && (
                                <div className="text-gray-600 text-center mt-10">
                                    테스트를 실행하여 결과를 확인하세요
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors text-sm"
                    >
                        닫기
                    </button>
                    <button
                        onClick={handleRunTest}
                        disabled={isRunning}
                        className={`px-6 py-2 bg-blue-600 text-white rounded-lg font-bold shadow-lg shadow-blue-200 flex items-center gap-2 transition-all ${isRunning ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5'}`}
                    >
                        {isRunning ? '실행 중...' : (
                            <>
                                <Play className="w-4 h-4 fill-white" />
                                테스트 실행
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
