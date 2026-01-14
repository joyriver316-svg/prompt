import { Edit2, CheckCircle, AlertTriangle } from 'lucide-react'

const iconMap = {
    edit: Edit2,
    check: CheckCircle,
    alert: AlertTriangle,
}

const colorMap = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
}

export default function ActivityItem({ activity }) {
    const Icon = iconMap[activity.icon]
    const colors = colorMap[activity.color]

    return (
        <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.description}</p>
                </div>
            </div>
            <span className="text-xs text-gray-500">{activity.time}</span>
        </div>
    )
}
