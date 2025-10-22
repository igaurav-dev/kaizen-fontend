import { CybersecurityLayout } from "@/components/CybersecurityLayout"
import { Card } from "@/components/ui/card"
import { Settings } from "lucide-react"

function SettingsPage() {
    return (
        <div className="flex-1 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 overflow-y-auto">
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Settings className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">Settings</h1>
                        <p className="text-slate-400 mt-1">Configure your Kaizen application preferences</p>
                    </div>
                </div>

                {/* Main Content */}
                <Card className="bg-slate-800/50 border-slate-700">
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-white mb-4">Application Settings</h2>
                        <p className="text-slate-400 mb-6">
                            Manage your Kaizen platform preferences, security settings, and notification preferences.
                        </p>
                        <p className="text-slate-500 text-sm">
                            This page is under development. Settings configuration will be available soon.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default function SettingsRoute() {
    return (
        <CybersecurityLayout>
            <SettingsPage />
        </CybersecurityLayout>
    )
}