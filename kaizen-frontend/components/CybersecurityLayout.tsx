"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Drawer } from "@/components/Drawer"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function CybersecurityLayout({ children }: { children: React.ReactNode }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const router = useRouter()
    const pathname = usePathname()

    const handleMenuClick = () => {
        setIsMobileMenuOpen(true)
    }

    const handleOptionSelect = (option: string) => {
        setIsMobileMenuOpen(false) // Close mobile menu when option is selected

        // Navigate to the appropriate route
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
                router.push('/')
                break
        }
    }

    // Determine the current selected option based on the pathname
    const getCurrentOption = () => {
        switch (pathname) {
            case '/express-scan':
                return 'express-scan'
            case '/advance-scan':
                return 'advance-scan'
            case '/settings':
                return 'settings'
            case '/docs':
                return 'docs'
            default:
                return 'express-scan' // Default to express-scan
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Navigation Bar */}
            <Navbar onMenuClick={handleMenuClick} />

            {/* Main Layout */}
            <div className="flex h-[calc(100vh-4rem)]">
                {/* Desktop Sidebar */}
                <div className="hidden lg:block">
                    <Drawer
                        selectedOption={getCurrentOption()}
                        onOptionSelect={handleOptionSelect}
                    />
                </div>

                {/* Mobile Sidebar */}
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                    <SheetContent side="left" className="w-80 p-0 bg-gradient-to-b from-slate-900 to-slate-800 border-blue-800/30">
                        <Drawer
                            selectedOption={getCurrentOption()}
                            onOptionSelect={handleOptionSelect}
                        />
                    </SheetContent>
                </Sheet>

                {/* Main Content Area - This will render the page content */}
                <div className="flex-1 overflow-hidden bg-slate-50 dark:bg-slate-900">
                    {children}
                </div>
            </div>
        </div>
    )
}
