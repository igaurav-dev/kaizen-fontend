"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Zap,
    Search,
    Settings,
    FileText,
    TrendingUp,
    TrendingDown,
    CheckCircle,
    XCircle,
    Clock,
    Globe,
    Play,
    Shield,
    Activity
} from "lucide-react"

interface ContentAreaProps {
    selectedOption: string
}

export function ContentArea({ selectedOption }: ContentAreaProps) {
    const router = useRouter()

    // Handle navigation to specific pages
    const handleNavigation = (option: string) => {
        switch (option) {
            case 'express-scan':
                router.push('/express-scan')
                break
            case 'advance-scan':
                router.push('/advance-scan')
                break
            case 'settings':
                router.push('/settings')
                break
            case 'docs':
                router.push('/docs')
                break
            default:
                break
        }
    }

    const getOptionData = (option: string) => {
        switch (option) {
            case 'express-scan':
                return {
                    title: "Express Scan",
                    icon: Zap,
                    color: "from-green-500 to-emerald-500",
                    description: "Quick security scan for immediate threat detection",
                    stats: [
                        { label: "Scan Status", value: "Ready", status: "good", icon: CheckCircle },
                        { label: "Last Scan", value: "2 min ago", status: "good", icon: Clock },
                        { label: "Threats Found", value: "0", status: "good", icon: Shield },
                        { label: "Scan Duration", value: "45s", status: "neutral", icon: Activity }
                    ]
                }
            case 'advance-scan':
                return {
                    title: "Advance Scan",
                    icon: Search,
                    color: "from-blue-500 to-cyan-500",
                    description: "Comprehensive security analysis with detailed reporting",
                    stats: [
                        { label: "Scan Status", value: "Ready", status: "good", icon: CheckCircle },
                        { label: "Modules", value: "6", status: "neutral", icon: Settings },
                        { label: "Last Scan", value: "2 hours ago", status: "good", icon: Clock },
                        { label: "Issues Found", value: "3", status: "warning", icon: Activity }
                    ]
                }
            case 'settings':
                return {
                    title: "Settings",
                    icon: Settings,
                    color: "from-purple-500 to-violet-500",
                    description: "Configure your Kaizen application preferences",
                    stats: [
                        { label: "Notifications", value: "Enabled", status: "good", icon: CheckCircle },
                        { label: "Security", value: "High", status: "good", icon: Shield },
                        { label: "Theme", value: "Dark", status: "neutral", icon: Settings },
                        { label: "Language", value: "English", status: "neutral", icon: Globe }
                    ]
                }
            case 'docs':
                return {
                    title: "Documentation",
                    icon: FileText,
                    color: "from-orange-500 to-red-500",
                    description: "Comprehensive guides and API reference",
                    stats: [
                        { label: "Articles", value: "24", status: "neutral", icon: FileText },
                        { label: "Last Updated", value: "2 days ago", status: "good", icon: Clock },
                        { label: "Categories", value: "6", status: "neutral", icon: Settings },
                        { label: "Featured", value: "3", status: "good", icon: CheckCircle }
                    ]
                }
            default:
                return {
                    title: "Welcome to Kaizen",
                    icon: Zap,
                    color: "from-blue-500 to-cyan-500",
                    description: "Your continuous improvement platform",
                    stats: [
                        { label: "System Status", value: "Online", status: "good", icon: CheckCircle },
                        { label: "Active Users", value: "1", status: "good", icon: Activity },
                        { label: "Last Activity", value: "Now", status: "good", icon: Clock },
                        { label: "Version", value: "1.0.0", status: "neutral", icon: Settings }
                    ]
                }
        }
    }

    const data = getOptionData(selectedOption)
    const Icon = data.icon

    return (
        <div className="flex-1 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center space-x-4 mb-8">
                    <div className={`w-12 h-12 bg-gradient-to-br ${data.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">{data.title}</h1>
                        <p className="text-slate-400 mt-1">{data.description}</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {data.stats.map((stat, index) => {
                        const StatIcon = stat.icon
                        return (
                            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 transition-colors">
                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                                            <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
                                        </div>
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.status === 'good' ? 'bg-green-500/20' :
                                                stat.status === 'warning' ? 'bg-yellow-500/20' :
                                                    stat.status === 'danger' ? 'bg-red-500/20' :
                                                        'bg-blue-500/20'
                                            }`}>
                                            <StatIcon className={`h-6 w-6 ${stat.status === 'good' ? 'text-green-400' :
                                                    stat.status === 'warning' ? 'text-yellow-400' :
                                                        stat.status === 'danger' ? 'text-red-400' :
                                                            'text-blue-400'
                                                }`} />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Quick Actions */}
                    <Card className="bg-slate-800/50 border-slate-700">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <Button
                                    onClick={() => handleNavigation(selectedOption)}
                                    className="w-full justify-start bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                                >
                                    <Play className="h-4 w-4 mr-2" />
                                    Open {data.title}
                                </Button>
                                <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                                    <TrendingUp className="h-4 w-4 mr-2" />
                                    View Reports
                                </Button>
                                <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                                    <Settings className="h-4 w-4 mr-2" />
                                    Configure Settings
                                </Button>
                            </div>
                        </div>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="bg-slate-800/50 border-slate-700">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                            <div className="space-y-4">
                                {[
                                    { time: "2 min ago", event: `${data.title} accessed`, type: "info" },
                                    { time: "5 min ago", event: "System scan completed", type: "success" },
                                    { time: "12 min ago", event: "Settings updated", type: "info" },
                                    { time: "18 min ago", event: "User login successful", type: "success" },
                                    { time: "25 min ago", event: "Dashboard refreshed", type: "info" }
                                ].map((activity, index) => (
                                    <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
                                        <div className={`w-2 h-2 rounded-full ${activity.type === 'success' ? 'bg-green-400' :
                                                activity.type === 'warning' ? 'bg-yellow-400' :
                                                    'bg-blue-400'
                                            }`}></div>
                                        <div className="flex-1">
                                            <p className="text-white text-sm">{activity.event}</p>
                                            <p className="text-slate-400 text-xs">{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}