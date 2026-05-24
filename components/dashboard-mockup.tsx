import { Bot, Users, BarChart3, FileCheck, Globe, TrendingUp, CheckCircle } from "lucide-react"

export function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-5xl">
      {/* World Map Background */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 1000 500" className="w-full h-full">
          <ellipse cx="500" cy="250" rx="450" ry="200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
          <ellipse cx="500" cy="250" rx="350" ry="150" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
          <ellipse cx="500" cy="250" rx="250" ry="100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
        </svg>
      </div>

      {/* Main Dashboard Container */}
      <div className="relative rounded-3xl border border-border/50 bg-white/80 backdrop-blur-sm p-4 shadow-2xl">
        {/* Browser-like Header */}
        <div className="flex items-center gap-2 pb-4 border-b border-border/50">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#BC1824]/60" />
            <div className="h-3 w-3 rounded-full bg-[#FFA628]/60" />
            <div className="h-3 w-3 rounded-full bg-green-400/60" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-6 rounded-full bg-muted/50 flex items-center px-3">
              <span className="text-xs text-muted-foreground">app.inexport.id/dashboard</span>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {/* AI Export Assistant Card */}
          <div className="col-span-1 md:col-span-2 rounded-2xl bg-gradient-to-br from-[#BC1824]/5 to-[#FFA628]/5 p-4 border border-[#BC1824]/10">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground text-sm font-heading">AI Export Assistant</h4>
                <p className="text-xs text-muted-foreground mt-1">Your intelligent export companion</p>
                <div className="mt-3 p-3 rounded-lg bg-white border border-border/50">
                  <p className="text-xs text-foreground">{'"Bagaimana cara memulai ekspor kopi ke Singapura?"'}</p>
                </div>
                <div className="mt-2 p-3 rounded-lg bg-[#BC1824]/5 border border-[#BC1824]/10">
                  <p className="text-xs text-muted-foreground">Untuk mengekspor kopi ke Singapura, Anda perlu mempersiapkan...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Export Readiness Card */}
          <div className="rounded-2xl bg-white p-4 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-[#FFA628]" />
              <h4 className="font-semibold text-foreground text-sm font-heading">Export Readiness</h4>
            </div>
            <div className="relative h-24 flex items-center justify-center">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="35" fill="none" stroke="#E4E4E7" strokeWidth="6" />
                <circle cx="40" cy="40" r="35" fill="none" stroke="url(#progressGradient)" strokeWidth="6" strokeDasharray="176" strokeDashoffset="44" strokeLinecap="round" />
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#BC1824" />
                    <stop offset="100%" stopColor="#FFA628" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute text-xl font-bold text-foreground font-heading">75%</span>
            </div>
            <p className="text-center text-xs text-muted-foreground">Almost Ready!</p>
          </div>

          {/* Buyer Matching Card */}
          <div className="rounded-2xl bg-white p-4 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-[#BC1824]" />
              <h4 className="font-semibold text-foreground text-sm font-heading">Buyer Matches</h4>
            </div>
            <div className="space-y-2">
              {[
                { name: "Singapore Foods Co.", match: "95%", country: "SG" },
                { name: "Malaysia Trade Ltd.", match: "88%", country: "MY" },
                { name: "Thailand Import", match: "82%", country: "TH" },
              ].map((buyer, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded bg-muted flex items-center justify-center text-xs font-medium">
                      {buyer.country}
                    </div>
                    <span className="text-xs text-foreground truncate max-w-[100px]">{buyer.name}</span>
                  </div>
                  <span className="text-xs font-medium text-[#BC1824]">{buyer.match}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Market Insight Card */}
          <div className="rounded-2xl bg-white p-4 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="h-4 w-4 text-[#FFA628]" />
              <h4 className="font-semibold text-foreground text-sm font-heading">Market Insights</h4>
            </div>
            <div className="flex items-end gap-1 h-20">
              {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t gradient-primary opacity-70"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
              <span>Jan</span>
              <span>Jul</span>
            </div>
          </div>

          {/* Document Checklist */}
          <div className="rounded-2xl bg-white p-4 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <FileCheck className="h-4 w-4 text-green-500" />
              <h4 className="font-semibold text-foreground text-sm font-heading">Documents</h4>
            </div>
            <div className="space-y-2">
              {[
                { name: "Commercial Invoice", done: true },
                { name: "Packing List", done: true },
                { name: "Certificate of Origin", done: false },
                { name: "Bill of Lading", done: false },
              ].map((doc, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className={`h-3.5 w-3.5 ${doc.done ? "text-green-500" : "text-muted-foreground/30"}`} />
                  <span className={`text-xs ${doc.done ? "text-foreground" : "text-muted-foreground"}`}>{doc.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Routes Indicator */}
        <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-[#BC1824]/5 to-[#FFA628]/5 border border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#BC1824]" />
              <span className="text-sm font-medium text-foreground font-heading">Active Export Routes</span>
            </div>
            <div className="flex gap-2">
              {["🇸🇬", "🇲🇾", "🇹🇭", "🇯🇵", "🇦🇺"].map((flag, i) => (
                <span key={i} className="text-lg">{flag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
