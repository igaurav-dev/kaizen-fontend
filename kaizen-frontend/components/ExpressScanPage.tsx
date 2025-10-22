"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Zap,
    CheckCircle,
    AlertTriangle,
    Clock,
    Play,
    Pause,
    RotateCcw,
    TrendingUp,
    Shield,
    Activity,
    Github,
    Globe,
    FileText,
    Eye,
    Filter,
    Bot,
    Cpu,
    Database,
    Search,
    Lock
} from "lucide-react"

function ExpressScanPage() {
    const router = useRouter()
    const [isScanning, setIsScanning] = useState(false)
    const [scanProgress, setScanProgress] = useState(0)
    const [selectedTools, setSelectedTools] = useState<string[]>([])
    const [githubRepo, setGithubRepo] = useState("")
    const [websiteUrl, setWebsiteUrl] = useState("")
    const [scanFilter, setScanFilter] = useState<"all" | "in_progress" | "completed">("all")

    const tools = [
        { id: "zap", name: "ZAP", description: "Dynamic Application Security Testing", icon: Zap },
        { id: "semgrep", name: "Semgrep", description: "Static Analysis Security Testing", icon: Search },
        { id: "gitleaks", name: "GitLeaks", description: "Secrets Detection", icon: Lock }
    ]

    const mockScans = [
        {
            "_id": "68f7e6c654cd314612e1f023",
            "session_id": "4ee30090-adca-454f-9749-f228908d36c4",
            "project_id": "proj123",
            "user_id": "user456",
            "scan_id": "scan789",
            "scan_type": ["SAST", "DAST"],
            "scan_date": "2025-10-22T01:32:14.696Z",
            "total_findings": 19,
            "status": "completed",
            "enrichment_completed": true,
            "grouping_completed": true,
            "dependency_analysis_completed": true,
            "progress_percentage": 100,
            "current_step": "Scan Completed",
            "duration_seconds": 302.662758,
            "total_groups": 5,
            "total_dependency_chains": 2,
            "total_relationships": 2,
            "total_input_tokens": 0,
            "total_output_tokens": 20209,
            "total_tokens_used": 20209,
            "context_window_size": 200000,
            "context_window_usage_percentage": 10.1,
            "api_calls_count": 4,
            "summary": "Scan completed successfully. 19 findings analyzed.",
            "risk_score": 5.58,
            "critical_issues": 3,
            "severity_distribution": { "MEDIUM": 14, "CRITICAL": 1, "HIGH": 3, "LOW": 1 },
            "completed_at": "2025-10-22T01:37:17.358Z"
        },
        {
            "_id": "68f7e6c654cd314612e1f024",
            "session_id": "5ff40091-bdcb-565g-0850-g339019e47d5",
            "project_id": "proj124",
            "user_id": "user457",
            "scan_id": "scan790",
            "scan_type": ["SAST", "GitLeaks"],
            "scan_date": "2025-10-22T02:15:30.000Z",
            "total_findings": 0,
            "status": "in_progress",
            "enrichment_completed": false,
            "grouping_completed": false,
            "dependency_analysis_completed": false,
            "progress_percentage": 65,
            "current_step": "Analyzing Dependencies",
            "duration_seconds": 180.5,
            "total_groups": 0,
            "total_dependency_chains": 0,
            "total_relationships": 0,
            "total_input_tokens": 0,
            "total_output_tokens": 0,
            "total_tokens_used": 0,
            "context_window_size": 200000,
            "context_window_usage_percentage": 7.2,
            "api_calls_count": 2,
            "summary": "Scan in progress... Analyzing code dependencies and potential security vulnerabilities.",
            "risk_score": null,
            "critical_issues": 0,
            "severity_distribution": null,
            "completed_at": null
        },
        {
            "_id": "68f7e6c654cd314612e1f025",
            "session_id": "6gg50092-cdec-676h-1961-h440120f58e6",
            "project_id": "proj125",
            "user_id": "user458",
            "scan_id": "scan791",
            "scan_type": ["DAST"],
            "scan_date": "2025-10-22T00:45:15.000Z",
            "total_findings": 8,
            "status": "completed",
            "enrichment_completed": true,
            "grouping_completed": true,
            "dependency_analysis_completed": true,
            "progress_percentage": 100,
            "current_step": "Scan Completed",
            "duration_seconds": 245.8,
            "total_groups": 3,
            "total_dependency_chains": 1,
            "total_relationships": 1,
            "total_input_tokens": 0,
            "total_output_tokens": 15234,
            "total_tokens_used": 15234,
            "context_window_size": 200000,
            "context_window_usage_percentage": 12.5,
            "api_calls_count": 3,
            "summary": "Scan completed successfully. 8 findings analyzed.",
            "risk_score": 3.2,
            "critical_issues": 1,
            "severity_distribution": { "MEDIUM": 5, "HIGH": 2, "LOW": 1 },
            "completed_at": "2025-10-22T01:20:30.000Z"
        }
    ]

    const filteredScans = mockScans.filter(scan => {
        if (scanFilter === "all") return true
        return scan.status === scanFilter
    })

    const toggleTool = (toolId: string) => {
        setSelectedTools(prev =>
            prev.includes(toolId)
                ? prev.filter(id => id !== toolId)
                : [...prev, toolId]
        )
    }

    const startScan = () => {
        if (selectedTools.length === 0) return

        setIsScanning(true)
        setScanProgress(0)

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 100) {
                    setIsScanning(false)
                    clearInterval(interval)
                    return 100
                }
                return prev + 2
            })
        }, 100)
    }

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = Math.floor(seconds % 60)
        return `${mins}m ${secs}s`
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'text-green-400'
            case 'in_progress': return 'text-blue-400'
            default: return 'text-slate-400'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return CheckCircle
            case 'in_progress': return Activity
            default: return Clock
        }
    }

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-900">
            <div className="max-w-7xl mx-auto p-6 min-h-full">
                {/* Header */}
                <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Express Scan</h1>
                        <div className="flex items-center space-x-2 mt-2">
                            <div className="flex items-center space-x-1">
                                <Bot className="h-4 w-4 text-green-600 dark:text-green-400" />
                                <span className="text-green-600 dark:text-green-400 text-sm font-medium">AI-Powered</span>
                            </div>
                            <span className="text-slate-400">•</span>
                            <div className="flex items-center space-x-1">
                                <Cpu className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">SAST • DAST • GitLeaks</span>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mt-2 text-base leading-relaxed">
                            Comprehensive security analysis using SAST, DAST, and GitLeaks tools with AI-powered reporting
                        </p>
                        <div className="flex items-center space-x-2 mt-3">
                            <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">Estimated duration: 20-30 minutes</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all duration-200 hover:shadow-lg">
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">Total Scans</p>
                                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{mockScans.length}</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 rounded-lg flex items-center justify-center">
                                    <Database className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all duration-200 hover:shadow-lg">
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">Issues Found</p>
                                    <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">
                                        {mockScans.reduce((sum, scan) => sum + scan.total_findings, 0)}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-lg flex items-center justify-center">
                                    <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all duration-200 hover:shadow-lg">
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">Total Dependency Chains</p>
                                    <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">5</p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 rounded-lg flex items-center justify-center">
                                    <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all duration-200 hover:shadow-lg">
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">Scans Remaining</p>
                                    <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">∞</p>
                                </div>
                                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-500/20 rounded-lg flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Scan Configuration */}
                <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 mb-8 shadow-lg">
                    <div className="p-6">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Launch Scan</h2>
                        <p className="text-slate-600 dark:text-slate-300 text-base mb-6 leading-relaxed">
                            Connect your GitHub repository or provide a website URL for comprehensive security analysis. Both fields are optional - you can scan without them.
                        </p>

                        {/* GitHub Connect Button */}
                        <div className="mb-6">
                            <Button className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white">
                                <Github className="h-4 w-4 mr-2" />
                                Connect GitHub Account
                            </Button>
                        </div>

                        {/* Input Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    <Github className="h-4 w-4 inline mr-2" />
                                    GitHub Repository (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://github.com/username/repository"
                                    value={githubRepo}
                                    onChange={(e) => setGithubRepo(e.target.value)}
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    Connect your GitHub account or paste repository URL for SAST and GitLeaks analysis
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    <Globe className="h-4 w-4 inline mr-2" />
                                    Website URL (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://example.com"
                                    value={websiteUrl}
                                    onChange={(e) => setWebsiteUrl(e.target.value)}
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    Provide your website URL for DAST (Dynamic Application Security Testing)
                                </p>
                            </div>
                        </div>

                        {/* Tools Selection */}
                        <div className="mb-4">
                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Security Tools</h4>
                            <div className="flex flex-wrap gap-2">
                                {tools.map((tool) => {
                                    const Icon = tool.icon
                                    const isSelected = selectedTools.includes(tool.id)

                                    return (
                                        <button
                                            key={tool.id}
                                            onClick={() => toggleTool(tool.id)}
                                            className={`inline-flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isSelected
                                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-600'
                                                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600'
                                                }`}
                                        >
                                            <Icon className="h-4 w-4" />
                                            <span>{tool.name}</span>
                                            {isSelected && <CheckCircle className="h-4 w-4" />}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Scan Button */}
                        <div className="flex justify-center">
                            <Button
                                onClick={startScan}
                                disabled={isScanning || selectedTools.length === 0}
                                className={`bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3 text-lg font-semibold ${isScanning ? 'animate-pulse' : ''
                                    }`}
                            >
                                {isScanning ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Scanning...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="h-5 w-5 mr-2" />
                                        Spawn Quick Scan
                                    </>
                                )}
                            </Button>
                        </div>

                        {selectedTools.length === 0 && (
                            <p className="text-center text-slate-500 text-sm mt-2">
                                Please select at least one security tool to start scanning
                            </p>
                        )}

                        {/* Progress Bar */}
                        {isScanning && (
                            <div className="mt-6">
                                <div className="flex justify-between text-sm text-slate-400 mb-2">
                                    <span>Scan Progress</span>
                                    <span>{scanProgress}%</span>
                                </div>
                                <div className="w-full bg-slate-700 rounded-full h-3">
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-300 ease-out animate-pulse"
                                        style={{ width: `${scanProgress}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>

                {/* Recent Scans */}
                <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 shadow-lg">
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recent Scans</h2>
                            <div className="flex space-x-2">
                                <Button
                                    variant={scanFilter === "all" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setScanFilter("all")}
                                    className={scanFilter === "all" ? "bg-green-600 hover:bg-green-700 text-white" : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}
                                >
                                    All
                                </Button>
                                <Button
                                    variant={scanFilter === "in_progress" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setScanFilter("in_progress")}
                                    className={scanFilter === "in_progress" ? "bg-blue-600 hover:bg-blue-700 text-white" : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}
                                >
                                    In Progress
                                </Button>
                                <Button
                                    variant={scanFilter === "completed" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setScanFilter("completed")}
                                    className={scanFilter === "completed" ? "bg-green-600 hover:bg-green-700 text-white" : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}
                                >
                                    Completed
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {filteredScans.map((scan) => {
                                const StatusIcon = getStatusIcon(scan.status)
                                const statusColor = getStatusColor(scan.status)

                                return (
                                    <Card key={scan._id} className={`bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-colors relative overflow-hidden ${scan.status === 'in_progress' ? 'animate-pulse' : ''}`}>
                                        {scan.status === 'in_progress' && (
                                            <>
                                                {/* Progress Fill Effect */}
                                                <div
                                                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-400/10 dark:to-cyan-400/10 transition-all duration-1000 ease-out"
                                                    style={{ width: `${scan.progress_percentage}%` }}
                                                ></div>

                                                {/* Wave Effect */}
                                                <div className="absolute inset-0 overflow-hidden">
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent dark:via-blue-400/20 animate-wave"></div>
                                                </div>
                                            </>
                                        )}
                                        <div className="p-4 relative z-10">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center space-x-3">
                                                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${scan.status === 'completed' ? 'bg-green-100 dark:bg-green-500/20' : 'bg-blue-100 dark:bg-blue-500/20'
                                                        }`}>
                                                        <StatusIcon className={`h-3 w-3 ${statusColor}`} />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-slate-900 dark:text-white font-semibold text-sm">
                                                            Scan {scan.session_id.slice(0, 8)}...
                                                        </h3>
                                                        <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400 mb-2">
                                                            <span>Created: {new Date(scan.scan_date).toLocaleDateString('en-US', {
                                                                weekday: 'short',
                                                                month: 'short',
                                                                day: '2-digit',
                                                                year: '2-digit',
                                                                hour: '2-digit',
                                                                minute: '2-digit',
                                                                second: '2-digit',
                                                                hour12: true
                                                            })}</span>
                                                            {scan.completed_at && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>Completed: {new Date(scan.completed_at).toLocaleDateString('en-US', {
                                                                        weekday: 'short',
                                                                        month: 'short',
                                                                        day: '2-digit',
                                                                        year: '2-digit',
                                                                        hour: '2-digit',
                                                                        minute: '2-digit',
                                                                        second: '2-digit',
                                                                        hour12: true
                                                                    })}</span>
                                                                </>
                                                            )}
                                                            {scan.status === 'in_progress' && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span className="text-blue-600 dark:text-blue-400">In Progress</span>
                                                                </>
                                                            )}
                                                        </div>
                                                        <div className="flex flex-wrap gap-1">
                                                            {scan.scan_type.map((type) => (
                                                                <span key={type} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                                                                    {type}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center space-x-3">
                                                    {scan.status === 'in_progress' && (
                                                        <div className="flex items-center space-x-2">
                                                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                                            <span className="text-blue-600 dark:text-blue-400 text-xs font-medium">
                                                                {scan.progress_percentage}% - {scan.current_step}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex items-center space-x-1">
                                                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                                        <span className="text-purple-600 dark:text-purple-400 text-xs font-medium">
                                                            Context: {scan.context_window_usage_percentage}%
                                                        </span>
                                                    </div>

                                                    {scan.status === 'completed' && (
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => router.push(`/report/${scan.session_id}`)}
                                                            className="border-green-600 dark:border-green-400 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 text-xs px-2 py-1"
                                                        >
                                                            <FileText className="h-3 w-3 mr-1" />
                                                            View Report
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-4 gap-2 mb-3">
                                                <div className="text-center">
                                                    <p className="text-slate-500 dark:text-slate-400 text-xs">Findings</p>
                                                    <p className="text-slate-900 dark:text-white font-semibold text-sm">{scan.total_findings}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-slate-500 dark:text-slate-400 text-xs">Duration</p>
                                                    <p className="text-slate-900 dark:text-white font-semibold text-sm">{formatDuration(scan.duration_seconds)}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-slate-500 dark:text-slate-400 text-xs">Groups</p>
                                                    <p className="text-slate-900 dark:text-white font-semibold text-sm">{scan.total_groups}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-slate-500 dark:text-slate-400 text-xs">API Calls</p>
                                                    <p className="text-slate-900 dark:text-white font-semibold text-sm">{scan.api_calls_count}</p>
                                                </div>
                                            </div>

                                            {scan.status === 'completed' && scan.severity_distribution && (
                                                <div className="mb-3">
                                                    <div className="flex flex-wrap gap-1">
                                                        {Object.entries(scan.severity_distribution).map(([severity, count]) => (
                                                            <span key={severity} className={`px-2 py-1 rounded text-xs font-medium ${severity === 'CRITICAL' ? 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400' :
                                                                severity === 'HIGH' ? 'bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400' :
                                                                    severity === 'MEDIUM' ? 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
                                                                        'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400'
                                                                }`}>
                                                                {severity}: {count}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}


                                            <p className="text-slate-600 dark:text-slate-400 text-xs">{scan.summary}</p>
                                        </div>
                                    </Card>
                                )
                            })}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default ExpressScanPage
