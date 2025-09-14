import { Badge } from "@/components/ui/badge"

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SV</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Student Verification System</h1>
              <p className="text-sm text-slate-600">RFID + Face Recognition</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="text-green-700 border-green-300">
              System Online
            </Badge>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">Admin User</p>
              <p className="text-xs text-slate-600">Last login: Today</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
