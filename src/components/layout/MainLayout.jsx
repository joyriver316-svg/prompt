import Header from './Header'
import Sidebar from './Sidebar'

export default function MainLayout({ children }) {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
