import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import PromptEditor from './pages/PromptEditor'
import ApprovalWorkflow from './pages/ApprovalWorkflow'
import OutputFormatManagement from './pages/OutputFormatManagement'
import LogView from './pages/LogView'
import ConstraintManagement from './pages/ConstraintManagement'
import PersonaGallery from './pages/PersonaGallery'
import DBConnectionManager from './pages/DBConnectionManager'
import VersionControl from './pages/VersionControl'
import GuardrailPlayground from './pages/GuardrailPlayground'
import BestPractices from './pages/BestPractices'
import WorkflowBuilder from './pages/WorkflowBuilder'
import WorkflowList from './pages/WorkflowList'
import DomainManager from './pages/DomainManager'

function App() {
    return (
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/editor/:id" element={<PromptEditor />} />
                    <Route path="/approval" element={<ApprovalWorkflow />} />
                    <Route path="/output-format" element={<OutputFormatManagement />} />
                    <Route path="/logs" element={<LogView />} />
                    <Route path="/constraints" element={<ConstraintManagement />} />
                    <Route path="/personas" element={<PersonaGallery />} />
                    <Route path="/versions" element={<VersionControl />} />
                    <Route path="/db-connection" element={<DBConnectionManager />} />
                    <Route path="/domains" element={<DomainManager />} />
                    <Route path="/guardrail" element={<GuardrailPlayground />} />
                    <Route path="/examples" element={<BestPractices />} />
                    <Route path="/workflow" element={<WorkflowList />} />
                    <Route path="/workflow/new" element={<WorkflowBuilder />} />
                    <Route path="/workflow/:workflowId" element={<WorkflowBuilder />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    )
}

export default App
