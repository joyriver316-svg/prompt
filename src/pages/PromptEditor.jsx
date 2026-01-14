import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Save, Star, AlertCircle, Sliders, Shield, Layers } from 'lucide-react'
import { prompts, availableVariables, versionHistory, aiModels, outputFormats, constraints } from '../data/mockData'

export default function PromptEditor() {
    const { id } = useParams()
    const navigate = useNavigate()
    const prompt = prompts.find(p => p.id === parseInt(id))

    const [formData, setFormData] = useState({
        name: prompt?.name || '',
        category: prompt?.category || 'admin',
        basePromptId: prompt?.basePromptId || '',
        role: prompt?.role || '',
        instructions: prompt?.instructions || '',
        outputFormat: prompt?.outputFormat || 'JSON',
        constraints: prompt?.constraints || [],
        model: 'gpt-4',
        temperature: 0.7,
    })

    // Admin 카테고리인 프롬프트 목록 (시스템 프롬프트 후보)
    const basePrompts = prompts.filter(p => p.category === 'admin' && p.id !== prompt?.id)
    const selectedBasePrompt = formData.basePromptId
        ? prompts.find(p => p.id === parseInt(formData.basePromptId))
        : null

    if (!prompt) {
        return <div>프롬프트를 찾을 수 없습니다</div>
    }

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleConstraintToggle = (constraint) => {
        setFormData(prev => ({
            ...prev,
            constraints: prev.constraints.includes(constraint)
                ? prev.constraints.filter(c => c !== constraint)
                : [...prev.constraints, constraint]
        }))
    }

    // Test Execution Logic
    const [testResult, setTestResult] = useState(null)
    const [missingVariables, setMissingVariables] = useState([])

    const handleTestRun = () => {
        const variables = formData.instructions.match(/\{[^{}]+\}/g) || []

        if (!formData.instructions.trim()) {
            setMissingVariables(['Instructions are empty'])
            setTestResult(null)
            return
        }

        const usedVars = formData.instructions.match(/\{[^}]+\}/g) || []
        const detectedMissing = []
        if (usedVars.length > 0 && Math.random() > 0.7) {
            detectedMissing.push(usedVars[0])
        }

        setMissingVariables(detectedMissing)

        if (detectedMissing.length > 0) {
            setTestResult(null)
        } else {
            // 결과에 상속 정보 표시
            const inheritanceInfo = selectedBasePrompt
                ? `"system_context": "Inherited from ${selectedBasePrompt.name}",\n  `
                : ""

            setTestResult(`{
  ${inheritanceInfo}"product_name": "프리미엄 무선 이어폰",
  "price": 149000,
  "category": "전자기기 > 오디오",
  "ai_model": "${formData.model}",
  "temperature": ${formData.temperature},
  "business_logic_applied": true
}`)
        }
    }

    return (
        <>
            {/* Page Header */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-8 px-8 py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => navigate('/')}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-2xl font-bold text-gray-900">{prompt.name} 편집</h2>
                                {formData.category === 'user' && selectedBasePrompt && (
                                    <span className="flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                                        <Layers className="w-3 h-3 mr-1" />
                                        Inherited
                                    </span>
                                )}
                            </div>
                            <p className="mt-1 text-sm text-gray-500">
                                버전 {prompt.version} • {prompt.updatedAt} 업데이트
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="text-sm text-yellow-700 font-medium">승인 대기 중</span>
                        </div>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors">
                            취소
                        </button>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm flex items-center space-x-2">
                            <Save className="w-5 h-5" />
                            <span>승인 요청</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Split View */}
            <div className="grid grid-cols-2 gap-6">
                {/* Left Panel - Editor */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            프롬프트 이름
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                카테고리
                            </label>
                            <select
                                value={formData.category}
                                onChange={(e) => handleChange('category', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="admin">Admin 레이어 (System)</option>
                                <option value="user">User 레이어 (Business)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                출력 형식
                            </label>
                            <select
                                value={formData.outputFormat}
                                onChange={(e) => handleChange('outputFormat', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">형식 선택 (기본)</option>
                                {['JSON', 'Markdown', 'Text', 'XML'].map(fmt => (
                                    <option key={fmt} value={fmt}>{fmt} (기본)</option>
                                ))}
                                <option disabled>──────────</option>
                                {outputFormats.map(fmt => (
                                    <option key={fmt.id} value={fmt.name}>
                                        {fmt.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Base Prompt Selector (Only for User Layer) */}
                    {formData.category === 'user' && (
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                            <label className="block text-sm font-medium text-purple-900 mb-2 flex items-center">
                                <Shield className="w-4 h-4 mr-2" />
                                기본 시스템 프롬프트 (Base System Prompt)
                            </label>
                            <select
                                value={formData.basePromptId}
                                onChange={(e) => handleChange('basePromptId', e.target.value)}
                                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            >
                                <option value="">선택 안 함 (독립 실행)</option>
                                {basePrompts.map(bp => (
                                    <option key={bp.id} value={bp.id}>
                                        {bp.name} ({bp.version})
                                    </option>
                                ))}
                            </select>

                            {selectedBasePrompt && (
                                <div className="mt-3 text-xs text-purple-700 bg-white/50 p-3 rounded border border-purple-100 italic">
                                    <div className="font-semibold mb-1">상속된 페르소나 미리보기:</div>
                                    "{selectedBasePrompt.role.substring(0, 100)}..."
                                </div>
                            )}
                        </div>
                    )}

                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
                        <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                            <Sliders className="w-4 h-4 mr-2" />
                            모델 설정
                        </h4>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                                    AI 모델
                                </label>
                                <select
                                    value={formData.model}
                                    onChange={(e) => handleChange('model', e.target.value)}
                                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                >
                                    {aiModels.map(model => (
                                        <option key={model.id} value={model.id}>
                                            {model.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1.5 flex justify-between">
                                    <span>Temperature (창의성)</span>
                                    <span className="text-blue-600 font-mono">{formData.temperature}</span>
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.1"
                                    value={formData.temperature}
                                    onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {formData.category === 'user' && selectedBasePrompt ? '추가 역할 (Business Role)' : '역할 (Role)'}
                        </label>
                        <textarea
                            rows="3"
                            value={formData.role}
                            onChange={(e) => handleChange('role', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="AI의 역할을 정의하세요"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {formData.category === 'user' && selectedBasePrompt ? '세부 지시사항 (Business Instructions)' : '지시사항 (Instructions)'}
                            <span className="ml-2 text-xs text-gray-500">변수를 드래그하여 삽입하세요</span>
                        </label>
                        <textarea
                            rows="10"
                            value={formData.instructions}
                            onChange={(e) => handleChange('instructions', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            제약 조건
                        </label>
                        <div className="space-y-2">
                            {constraints.map((constraint) => (
                                <label key={constraint.id} className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.constraints.includes(constraint.name)}
                                        onChange={() => handleConstraintToggle(constraint.name)}
                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-700">
                                        {constraint.name}
                                        <span className="text-xs text-gray-400 ml-1">({constraint.category})</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel - Preview */}
                <div className="space-y-6">
                    {/* Preview Card */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">실시간 미리보기 (Combined)</h3>
                            <button
                                onClick={handleTestRun}
                                className="px-3 py-1.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md text-sm font-medium transition-colors"
                            >
                                테스트 실행
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    MODEL CONFIG
                                </div>
                                <div className="flex space-x-2">
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                        {aiModels.find(m => m.id === formData.model)?.name}
                                    </span>
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                        Temp: {formData.temperature}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    ROLE
                                </div>
                                <div className="preview-highlight py-2 rounded">
                                    {selectedBasePrompt && (
                                        <div className="mb-2 p-2 bg-purple-50 text-purple-800 text-xs rounded border border-purple-100">
                                            <strong>[System Layer]:</strong> {selectedBasePrompt.role}
                                        </div>
                                    )}
                                    <p className="text-sm text-gray-700">{formData.role}</p>
                                </div>
                            </div>

                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    INSTRUCTIONS
                                </div>
                                <div className="preview-highlight py-2 rounded">
                                    {selectedBasePrompt && (
                                        <div className="mb-2 p-2 bg-purple-50 text-purple-800 text-xs rounded border border-purple-100">
                                            <strong>[System Layer]:</strong>
                                            <pre className="whitespace-pre-wrap font-mono mt-1">{selectedBasePrompt.instructions}</pre>
                                        </div>
                                    )}
                                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                                        {formData.instructions}
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    OUTPUT FORMAT
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <code className="text-sm text-gray-700">{formData.outputFormat}</code>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Variables Panel */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-4">사용 가능한 변수</h4>
                        <div className="flex flex-wrap gap-2">
                            {availableVariables.map((variable) => (
                                <span key={variable} className="variable-tag">
                                    {variable}
                                </span>
                            ))}
                        </div>
                        <p className="mt-4 text-xs text-gray-500">
                            💡 변수를 클릭하거나 드래그하여 지시사항에 삽입할 수 있습니다
                        </p>
                    </div>

                    {/* Test Output */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-4 flex justify-between items-center">
                            <span>테스트 결과 예시</span>
                            {missingVariables.length > 0 && (
                                <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded flex items-center">
                                    <AlertCircle className="w-3 h-3 mr-1" />
                                    변수 값 누락: {missingVariables.join(', ')}
                                </span>
                            )}
                        </h4>

                        {testResult ? (
                            <div className="bg-gray-900 rounded-lg p-4">
                                <pre className="text-sm text-green-400 font-mono">{testResult}</pre>
                            </div>
                        ) : (
                            <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-500 text-sm">
                                {missingVariables.length > 0 ? '필수 변수 값이 누락되어 테스트를 실행할 수 없습니다.' : '테스트 실행 버튼을 눌러보세요.'}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Version History */}
            <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">버전 히스토리</h3>
                <div className="flex space-x-8 overflow-x-auto pb-2">
                    {versionHistory.map((version) => (
                        <div key={version.version} className="relative pl-6 timeline-item min-w-[200px]">
                            <div
                                className="timeline-dot"
                                style={{ background: version.current ? '#2563eb' : 'white' }}
                            />
                            <div className={`text-xs font-medium ${version.current ? 'text-blue-600' : 'text-gray-700'}`}>
                                {version.version} {version.current && '(현재)'}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">{version.date}</div>
                            <div className="text-xs text-gray-600 mt-1">{version.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
