import { Link, useLocation } from 'react-router-dom'
import { Home, Code, Terminal, Sliders, Edit, Palette, FileText, GitMerge, Clock, CheckCircle, Shield, Activity, Smile, Database, Globe } from 'lucide-react'
import { navigationMenu } from '../../data/mockData'

const iconMap = {
    home: Home,
    code: Code,
    terminal: Terminal,
    sliders: Sliders,
    edit: Edit,
    palette: Palette,
    'file-text': FileText,
    'git-merge': GitMerge,
    clock: Clock,
    'check-circle': CheckCircle,
    shield: Shield,
    activity: Activity,
    smile: Smile,
    database: Database,
    globe: Globe,
}

export default function Sidebar() {
    const location = useLocation()

    return (
        <div className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
            <nav className="p-4">
                {navigationMenu.map((section, sectionIdx) => (
                    <div key={sectionIdx} className="mb-4">
                        {section.section !== 'main' && (
                            <h3 className="px-3 mb-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                                {section.section}
                            </h3>
                        )}
                        <ul className="space-y-0.5">
                            {section.items.map((item) => {
                                const isActive = location.pathname === item.path
                                const Icon = iconMap[item.icon]
                                return (
                                    <li key={item.id}>
                                        <Link
                                            to={item.path}
                                            className={`flex items-center px-3 py-1.5 text-xs rounded-md transition-colors ${isActive
                                                ? 'bg-blue-50 text-blue-700 font-medium'
                                                : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                        >
                                            {Icon && <Icon className="w-4 h-4 mr-2.5" />}
                                            {item.label}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    )
}
