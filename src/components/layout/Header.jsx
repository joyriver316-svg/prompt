import { Bell, User } from 'lucide-react'

export default function Header() {
    return (
        <header className="bg-slate-800 text-white h-12 flex items-center justify-between px-4 border-b border-slate-700">
            <div className="flex items-center space-x-2">
                <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white font-bold text-sm">K</span>
                </div>
                <h1 className="text-sm font-semibold">KNOWLEARN Prompt</h1>
            </div>

            <div className="flex items-center space-x-3">
                <button className="p-1.5 hover:bg-slate-700 rounded-md transition-colors relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                </button>
                <button className="flex items-center space-x-2 hover:bg-slate-700 px-2 py-1 rounded-md transition-colors">
                    <User className="w-4 h-4" />
                    <span className="text-xs">관리자</span>
                </button>
            </div>
        </header>
    )
}
