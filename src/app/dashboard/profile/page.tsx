"use client"

import Card from "../_components/ui/Card"
import Button from "../_components/ui/Button"

export default function ProfilePage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-[#17203A]">Profile & Settings</h1>
        <p className="text-sm text-[#64748B]">Manage your account settings, plans, and workspace preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Card */}
        <Card className="md:col-span-1 bg-white border border-slate-100 hover:shadow-sm cursor-default flex flex-col items-center text-center p-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#5B4BFF] to-[#8B5CF6] flex items-center justify-center text-white text-2xl font-bold shadow-md shadow-[#5B4BFF]/20 mb-4">
            U
          </div>
          <h2 className="text-lg font-bold text-[#17203A]">User</h2>
          <p className="text-xs text-[#64748B] mt-1">student@focusflow.ai</p>
          <span className="inline-flex mt-4 items-center rounded-full bg-[#F5F3FF] px-3 py-1 text-xs font-semibold text-[#8B5CF6] border border-[#EDE9FE]">
            Free Plan
          </span>
        </Card>

        {/* Plan Details Card */}
        <Card className="md:col-span-2 bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
          <h2 className="text-lg font-bold text-[#17203A] mb-4">Plan Details</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
              <span className="text-sm text-[#64748B]">Current Plan</span>
              <span className="text-sm font-semibold text-[#17203A]">Free Student Tier</span>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
              <span className="text-sm text-[#64748B]">AI Notes Generation</span>
              <span className="text-sm font-semibold text-[#17203A]">50 / month</span>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
              <span className="text-sm text-[#64748B]">Active Spaces Limit</span>
              <span className="text-sm font-semibold text-[#17203A]">3 Spaces</span>
            </div>
            <div className="flex justify-between items-center py-2.5">
              <span className="text-sm text-[#64748B]">Drive Backups</span>
              <span className="text-sm font-semibold text-[#10B981]">Connected</span>
            </div>
            <div className="pt-2">
              <Button className="w-full sm:w-auto text-xs py-2.5">Upgrade to Pro</Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Preferences Section */}
      <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
        <h2 className="text-lg font-bold text-[#17203A] mb-4">Workspace Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <div>
              <p className="text-sm font-semibold text-[#17203A]">Privacy-First Mode</p>
              <p className="text-xs text-[#64748B] mt-0.5">Encrypt note content before saving to storage.</p>
            </div>
            <div className="w-11 h-6 bg-[#5B4BFF] rounded-full flex items-center p-0.5 cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full translate-x-5 transition-transform duration-200" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <div>
              <p className="text-sm font-semibold text-[#17203A]">Weekly Progress Email</p>
              <p className="text-xs text-[#64748B] mt-0.5">Receive summary reports of your study focus hours and metrics.</p>
            </div>
            <div className="w-11 h-6 bg-slate-200 rounded-full flex items-center p-0.5 cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full transition-transform duration-200" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-semibold text-[#17203A]">Auto-Organize Tasks</p>
              <p className="text-xs text-[#64748B] mt-0.5">Let AI group matching tasks automatically under active workspaces.</p>
            </div>
            <div className="w-11 h-6 bg-[#5B4BFF] rounded-full flex items-center p-0.5 cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full translate-x-5 transition-transform duration-200" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
