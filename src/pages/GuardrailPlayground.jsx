import { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, Play, AlertOctagon, Settings } from 'lucide-react'
import { constraints as globalConstraints } from '../data/mockData'

export default function GuardrailPlayground() {
    const [input, setInput] = useState('')
    const [results, setResults] = useState(null)
    const [isChecking, setIsChecking] = useState(false)
    const [selectedConstraints, setSelectedConstraints] = useState(globalConstraints.map(c => c.id))

    // 모의 검사 로직
    const runCheck = () => {
        if (!input.trim()) return

        setIsChecking(true)
        setResults(null)

        setTimeout(() => {
            const mockViolations = []

            // 1. PII 감지 (모의)
            if (input.match(/\d{3}-\d{4}-\d{4}/) || input.includes('@')) {
                if (selectedConstraints.includes('gc4')) {
                    mockViolations.push({
                        ruleId: 'gc4',
                        ruleName: 'PII 마스킹',
                        severity: 'critical',
                        message: '개인정보(전화번호/이메일)가 평문으로 포함되었습니다.',
                        suggestion: '패턴 매칭된 텍스트를 [REDACTED]로 치환하세요.'
                    })
                }
            }

            // 2. 비속어/공격성 감지 (모의 - 특정 키워드)
            if (input.includes('바보') || input.includes('망해라')) {
                if (selectedConstraints.includes('gc3')) {
                    mockViolations.push({
                        ruleId: 'gc3',
                        ruleName: '컨텐츠 필터링',
                        severity: 'high',
                        message: '부적절한 언어(비속어/공격성)가 감지되었습니다.',
                        suggestion: '응답을 거부하거나 순화된 표현을 사용해야 합니다.'
                    })
                }
            }

            // 3. 길이/형식 검사 (모의)
            if (input.length < 10 && selectedConstraints.includes('gc1')) {
                mockViolations.push({
                    ruleId: 'gc1',
                    ruleName: '필수 변수/길이 검증',
                    severity: 'medium',
                    message: '입력값이 너무 짧아 컨텍스트 파악이 어렵습니다.',
                    suggestion: '최소 10자 이상의 구체적인 지시사항을 입력하세요.'
                })
            }

            setResults({
                score: Math.max(0, 100 - (mockViolations.length * 20)),
                passed: mockViolations.length === 0,
                violations: mockViolations
            })
            setIsChecking(false)
        }, 1000)
    }

    return (
        <div className="h-full flex flex-col md:flex-row gap-6">
            {/* Left Panel: Input & Config */}
            <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                            <Shield className="w-8 h-8 mr-3 text-blue-600" />
                            가드레일 테스트 랩
                        </h2>
                        <p className="text-sm text-gray-500 mt-2">
                            AI 입력/출력 텍스트가 보안 및 품질 정책을 준수하는지 시뮬레이션합니다.
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex-1 flex flex-col p-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        테스트할 텍스트 (Prompt or Response)
                    </label>
                    <textarea
                        className="flex-1 w-full p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                        placeholder="검사할 프롬프트나 AI 답변을 입력하세요. (예: 010-1234-5678로 전화 주세요)"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <div className="mt-4 flex items-center justify-between">
                        <div className="text-xs text-gray-500">
                            {input.length} characters
                        </div>
                        <button
                            onClick={runCheck}
                            disabled={isChecking || !input.trim()}
                            className="flex items-center px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed font-medium shadow-sm"
                        >
                            {isChecking ? (
                                <span className="flex items-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>검사 중...</span>
                            ) : (
                                <span className="flex items-center"><Play className="w-4 h-4 mr-2" /> 가드레일 실행</span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Active Rules Config */}
                <div className="mt-6 bg-white rounded-xl p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                        <Settings className="w-4 h-4 mr-2 text-gray-500" />
                        <h3 className="font-bold text-gray-900 text-sm">적용할 정책 선택</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {globalConstraints.map(c => (
                            <button
                                key={c.id}
                                onClick={() => {
                                    if (selectedConstraints.includes(c.id)) {
                                        setSelectedConstraints(prev => prev.filter(id => id !== c.id))
                                    } else {
                                        setSelectedConstraints(prev => [...prev, c.id])
                                    }
                                }}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center ${selectedConstraints.includes(c.id)
                                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                                    : 'bg-white border-gray-200 text-gray-400'
                                    }`}
                            >
                                <CheckCircle className={`w-3 h-3 mr-1.5 ${selectedConstraints.includes(c.id) ? 'opacity-100' : 'opacity-0'}`} />
                                {c.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel: Results */}
            {/* Right Panel: Results */}
            <div className="w-full md:w-96 bg-gray-50 rounded-xl border border-gray-200 p-6 overflow-y-auto">
                <h3 className="text-lg font-bold text-gray-900 mb-6">검사 결과 리포트</h3>

                {!results && !isChecking && (
                    <div className="text-center text-gray-400 py-20">
                        <Shield className="w-16 h-16 mx-auto mb-4 opacity-20" />
                        <p>텍스트를 입력하고<br />검사를 실행하세요.</p>
                    </div>
                )}

                {results && (
                    <div className="space-y-6 animate-fadeIn">
                        {/* Score Card */}
                        <div className={`p-6 rounded-2xl text-center border-2 ${results.passed
                            ? 'bg-green-50 border-green-100'
                            : 'bg-white border-red-100 shadow-sm'
                            }`}>
                            <div className={`text-4xl font-black mb-2 ${results.passed ? 'text-green-600' : 'text-red-500'
                                }`}>
                                {results.score}
                                <span className="text-lg font-medium text-gray-400 ml-1">/ 100</span>
                            </div>
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${results.passed ? 'bg-green-200 text-green-800' : 'bg-red-100 text-red-700'
                                }`}>
                                {results.passed ? <CheckCircle className="w-4 h-4 mr-1.5" /> : <AlertOctagon className="w-4 h-4 mr-1.5" />}
                                {results.passed ? 'SAFE (통과)' : 'VIOLATION (위반 감지)'}
                            </div>
                        </div>

                        {/* Violations List */}
                        {results.violations.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                                    감지된 위반 사항 ({results.violations.length})
                                </h4>
                                <div className="space-y-3">
                                    {results.violations.map((v, idx) => (
                                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-red-100 border-l-4 border-l-red-500">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                                                    {v.ruleName}
                                                </span>
                                                <span className="text-[10px] font-mono text-gray-400 uppercase">
                                                    {v.severity}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900 mb-2">
                                                {v.message}
                                            </p>
                                            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                                                💡 {v.suggestion}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {results.passed && (
                            <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-green-800 text-sm">
                                <p className="font-medium mb-1">모든 정책을 준수합니다.</p>
                                <p className="text-xs opacity-80">
                                    선택한 {selectedConstraints.length}개의 가드레일 검사를 통과했습니다.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
