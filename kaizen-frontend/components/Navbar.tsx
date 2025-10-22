"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Zap, Lock, Eye, Search, Sun, Moon } from "lucide-react"

interface NavbarProps {
    onMenuClick: () => void
}

export function Navbar({ onMenuClick }: NavbarProps) {
    const [isDarkMode, setIsDarkMode] = useState(true)

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }

    return (
        <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo and Brand */}
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shadow-lg">
                            <Zap className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                                Kaizen
                            </h1>
                            <p className="text-xs text-blue-600 dark:text-blue-300 font-medium">
                                Continuous Improvement
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium">System Secure</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                            <Lock className="h-4 w-4" />
                            <span className="text-sm font-medium">256-bit SSL</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                            <Eye className="h-4 w-4" />
                            <span className="text-sm font-medium">Monitoring Active</span>
                        </div>
                    </div>

                    {/* Right side - Theme toggle and Mobile menu */}
                    <div className="flex items-center space-x-4">
                        {/* Theme Toggle */}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={toggleTheme}
                            className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            {isDarkMode ? (
                                <Sun className="h-4 w-4" />
                            ) : (
                                <Moon className="h-4 w-4" />
                            )}
                        </Button>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={onMenuClick}
                                className="text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                <Menu className="h-6 w-6" />
                            </Button>
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                <Search className="h-4 w-4 mr-2" />
                                Quick Scan
                            </Button>
                            <Button
                                size="sm"
                                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg"
                            >
                                Emergency
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}
