"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Zap,
    Search,
    Settings,
    FileText,
    User,
    LogOut,
    UserCircle,
    ChevronDown
} from "lucide-react"

interface DrawerProps {
    selectedOption: string
    onOptionSelect: (option: string) => void
}

const mainOptions = [
    {
        id: "express-scan",
        label: "Express Scan",
        icon: Zap,
        description: "Quick security scan",
        color: "from-green-500 to-emerald-500"
    },
    {
        id: "advance-scan",
        label: "Advance Scan",
        icon: Search,
        description: "Comprehensive security analysis",
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: "settings",
        label: "Settings",
        icon: Settings,
        description: "Configure application settings",
        color: "from-purple-500 to-violet-500"
    },
    {
        id: "docs",
        label: "Docs",
        icon: FileText,
        description: "Documentation and guides",
        color: "from-orange-500 to-red-500"
    }
]

export function Drawer({ selectedOption, onOptionSelect }: DrawerProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    return (
        <div className="w-80 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 h-full overflow-y-auto flex flex-col">
            <div className="p-6 flex-1">
                <div className="flex items-center space-x-3 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <Zap className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Kaizen</h2>
                </div>

                <div className="space-y-2">
                    {mainOptions.map((option) => {
                        const Icon = option.icon
                        const isSelected = selectedOption === option.id

                        return (
                            <Card
                                key={option.id}
                                className={`cursor-pointer transition-all duration-200 hover:scale-[1.02] ${isSelected
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400 shadow-lg shadow-blue-500/20'
                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600'
                                    }`}
                                onClick={() => onOptionSelect(option.id)}
                            >
                                <div className="p-4">
                                    <div className="flex items-start space-x-3">
                                        <div className={`w-10 h-10 bg-gradient-to-br ${option.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                            <Icon className="h-5 w-5 text-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-semibold text-sm ${isSelected ? 'text-blue-700 dark:text-blue-200' : 'text-slate-900 dark:text-white'
                                                }`}>
                                                {option.label}
                                            </h3>
                                            <p className={`text-xs mt-1 ${isSelected ? 'text-blue-600 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'
                                                }`}>
                                                {option.description}
                                            </p>
                                        </div>
                                        {isSelected && (
                                            <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse"></div>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                </div>
            </div>

            {/* Profile Section */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-700 mt-auto">
                <div
                    className="flex items-center space-x-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 p-3 rounded-lg transition-colors relative"
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                    <UserCircle className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    <div className="flex-1">
                        <p className="text-slate-900 dark:text-white font-semibold">John Doe</p>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">john.doe@kaizen.com</p>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-slate-600 dark:text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />

                    {isProfileOpen && (
                        <Card className="absolute bottom-full left-0 w-full mb-2 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-lg z-10">
                            <div className="p-2 space-y-1">
                                <Button variant="ghost" className="w-full justify-start text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
                                    <User className="h-4 w-4 mr-2" />
                                    Profile
                                </Button>
                                <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Logout
                                </Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}