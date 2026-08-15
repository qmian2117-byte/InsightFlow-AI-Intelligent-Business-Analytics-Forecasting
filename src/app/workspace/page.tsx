"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Building2, UserPlus, Shield, Trash2, Mail, Users, Plus, Check, RefreshCw, AlertTriangle } from "lucide-react";

export default function WorkspacePage() {
  const { user, switchOrganization } = useAuth();

  const [workspaces, setWorkspaces] = useState<any[]>([]);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [members, setMembers] = useState<any[]>([]);
  const [receivedInvitations, setReceivedInvitations] = useState<any[]>([]);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"Admin" | "Manager" | "Analyst" | "Viewer">("Analyst");
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteSuccessMsg, setInviteSuccessMsg] = useState("");

  const activeOrg = user?.organization || "Acme Corp (Production)";

  // Synchronize with localStorage
  React.useEffect(() => {
    if (!user) return;

    // 1. Workspaces
    const savedWorkspaces = localStorage.getItem("insightflow_workspaces");
    let currentWorkspaces = savedWorkspaces ? JSON.parse(savedWorkspaces) : [];
    if (currentWorkspaces.length === 0) {
      currentWorkspaces = [
        { id: "org_01", name: "Acme Corp (Production)", plan: "Enterprise", role: "Owner" },
        { id: "org_02", name: "Acme Staging", plan: "Business", role: "Admin" },
        { id: "org_03", name: "Marketing Analytics Unit", plan: "Starter", role: "Manager" },
      ];
      localStorage.setItem("insightflow_workspaces", JSON.stringify(currentWorkspaces));
    }
    setWorkspaces(currentWorkspaces);

    // 2. Members
    const savedMembers = localStorage.getItem(`insightflow_members_${activeOrg}`);
    let currentMembers = savedMembers ? JSON.parse(savedMembers) : [];
    if (currentMembers.length === 0) {
      if (activeOrg === "Acme Corp (Production)") {
        currentMembers = [
          { id: "m1", name: "Jane Doe", email: "jane.doe@acmecorp.com", role: "Owner", status: "Active" },
          { id: "m2", name: "Alex Smith", email: "alex@acmecorp.com", role: "Admin", status: "Active" },
          { id: "m3", name: "Sarah Lin", email: "sarah.lin@acmecorp.com", role: "Analyst", status: "Active" },
          { id: "m4", name: "Michael Vance", email: "michael@acmecorp.com", role: "Viewer", status: "Pending Invite" },
        ];
      } else {
        currentMembers = [
          {
            id: `m_${Date.now()}`,
            name: user.name || user.email.split("@")[0],
            email: user.email,
            role: "Owner",
            status: "Active"
          }
        ];
      }
      localStorage.setItem(`insightflow_members_${activeOrg}`, JSON.stringify(currentMembers));
    }
    setMembers(currentMembers);

    // 3. Received invitations
    const savedInvites = localStorage.getItem("insightflow_invitations");
    const allInvites = savedInvites ? JSON.parse(savedInvites) : [];
    const userInvites = allInvites.filter((inv: any) => inv.email.toLowerCase() === user.email.toLowerCase() && inv.status === "Pending");
    setReceivedInvitations(userInvites);
  }, [user, activeOrg]);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !user) return;

    setIsSendingInvite(true);
    try {
      await fetch("/api/workspace/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail, role: inviteRole, organizationId: activeOrg }),
      });
    } catch (err) {
      console.warn("API route simulation fallback active");
    }

    const newMember = {
      id: `m_${Date.now()}`,
      name: inviteEmail.split("@")[0].replace(".", " "),
      email: inviteEmail.trim(),
      role: inviteRole,
      status: "Pending Invite",
    };
    const updatedMembers = [...members, newMember];
    setMembers(updatedMembers);
    localStorage.setItem(`insightflow_members_${activeOrg}`, JSON.stringify(updatedMembers));

    const savedInvites = localStorage.getItem("insightflow_invitations");
    const allInvites = savedInvites ? JSON.parse(savedInvites) : [];
    const newInvite = {
      id: `inv_${Date.now()}`,
      email: inviteEmail.trim().toLowerCase(),
      role: inviteRole,
      workspaceName: activeOrg,
      invitedBy: user.name || user.email,
      status: "Pending"
    };
    localStorage.setItem("insightflow_invitations", JSON.stringify([...allInvites, newInvite]));

    const recipientNotifKey = `insightflow_notifications_${inviteEmail.trim().toLowerCase()}`;
    const savedNotifs = localStorage.getItem(recipientNotifKey);
    const recipientNotifs = savedNotifs ? JSON.parse(savedNotifs) : [];
    const newNotif = {
      id: `n_inv_${Date.now()}`,
      title: "Workspace Invitation",
      message: `${user.name || user.email} invited you to join ${activeOrg} as ${inviteRole}.`,
      type: "info",
      isRead: false,
      createdAt: "Just now"
    };
    localStorage.setItem(recipientNotifKey, JSON.stringify([newNotif, ...recipientNotifs]));

    setInviteSuccessMsg(`Invitation sent to ${inviteEmail}!`);
    setInviteEmail("");
    setIsSendingInvite(false);
    setTimeout(() => setInviteSuccessMsg(""), 4000);
  };

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkspaceName.trim()) return;

    const newOrg = {
      id: `org_${Date.now()}`,
      name: newWorkspaceName,
      plan: "Starter",
      role: "Owner",
    };
    const updatedWorkspaces = [...workspaces, newOrg];
    setWorkspaces(updatedWorkspaces);
    localStorage.setItem("insightflow_workspaces", JSON.stringify(updatedWorkspaces));

    switchOrganization(newWorkspaceName);
    setNewWorkspaceName("");
    setShowCreateModal(false);
  };

  const handleRoleChange = (memberId: string, newRole: string) => {
    const updatedMembers = members.map((m) => (m.id === memberId ? { ...m, role: newRole as any } : m));
    setMembers(updatedMembers);
    localStorage.setItem(`insightflow_members_${activeOrg}`, JSON.stringify(updatedMembers));
  };

  const handleDeleteMember = (memberId: string) => {
    const updatedMembers = members.filter((m) => m.id !== memberId);
    setMembers(updatedMembers);
    localStorage.setItem(`insightflow_members_${activeOrg}`, JSON.stringify(updatedMembers));
  };

  const handleAcceptInvite = (inviteId: string) => {
    if (!user) return;

    const savedInvites = localStorage.getItem("insightflow_invitations");
    const allInvites = savedInvites ? JSON.parse(savedInvites) : [];
    const invite = allInvites.find((inv: any) => inv.id === inviteId);

    if (!invite) return;

    const updatedInvites = allInvites.map((inv: any) => 
      inv.id === inviteId ? { ...inv, status: "Accepted" } : inv
    );
    localStorage.setItem("insightflow_invitations", JSON.stringify(updatedInvites));

    const savedWorkspaces = localStorage.getItem("insightflow_workspaces");
    const currentWorkspaces = savedWorkspaces ? JSON.parse(savedWorkspaces) : [];
    
    const hasWorkspace = currentWorkspaces.some((ws: any) => ws.name === invite.workspaceName);
    let newWorkspaces = currentWorkspaces;
    if (!hasWorkspace) {
      newWorkspaces = [
        ...currentWorkspaces,
        {
          id: `org_new_${Date.now()}`,
          name: invite.workspaceName,
          plan: "Business",
          role: invite.role
        }
      ];
      localStorage.setItem("insightflow_workspaces", JSON.stringify(newWorkspaces));
      setWorkspaces(newWorkspaces);
    }

    const savedMembers = localStorage.getItem(`insightflow_members_${invite.workspaceName}`);
    let orgMembers = savedMembers ? JSON.parse(savedMembers) : [];
    
    const userIndex = orgMembers.findIndex((m: any) => m.email.toLowerCase() === user.email.toLowerCase());
    if (userIndex > -1) {
      orgMembers[userIndex].status = "Active";
      orgMembers[userIndex].role = invite.role;
    } else {
      orgMembers.push({
        id: `m_member_${Date.now()}`,
        name: user.name || user.email.split("@")[0],
        email: user.email,
        role: invite.role,
        status: "Active"
      });
    }
    localStorage.setItem(`insightflow_members_${invite.workspaceName}`, JSON.stringify(orgMembers));

    setReceivedInvitations(receivedInvitations.filter((inv: any) => inv.id !== inviteId));
    switchOrganization(invite.workspaceName);

    const userNotifKey = `insightflow_notifications_${user.email.toLowerCase()}`;
    const userNotifsRaw = localStorage.getItem(userNotifKey);
    const userNotifs = userNotifsRaw ? JSON.parse(userNotifsRaw) : [];
    const successNotif = {
      id: `n_accept_${Date.now()}`,
      title: "Workspace Joined",
      message: `You successfully joined ${invite.workspaceName} as ${invite.role}.`,
      type: "success",
      isRead: false,
      createdAt: "Just now"
    };
    localStorage.setItem(userNotifKey, JSON.stringify([successNotif, ...userNotifs]));
  };

  const handleDeclineInvite = (inviteId: string) => {
    if (!user) return;

    const savedInvites = localStorage.getItem("insightflow_invitations");
    const allInvites = savedInvites ? JSON.parse(savedInvites) : [];

    const updatedInvites = allInvites.map((inv: any) => 
      inv.id === inviteId ? { ...inv, status: "Declined" } : inv
    );
    localStorage.setItem("insightflow_invitations", JSON.stringify(updatedInvites));

    setReceivedInvitations(receivedInvitations.filter((inv: any) => inv.id !== inviteId));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Workspace & Team Permissions
            </h1>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Manage multi-workspace teams, assign role-based permissions (Owner, Admin, Manager, Analyst, Viewer), and switch active organizations.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/30"
        >
          <Plus className="h-4 w-4" />
          <span>Create New Workspace</span>
        </button>
      </div>

      {/* Received Invitations Card */}
      {receivedInvitations.length > 0 && (
        <div className="p-6 rounded-2xl border border-blue-500/30 bg-blue-500/5 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Mail className="h-4 w-4 text-blue-400" />
            <span>Pending Workspace Invitations ({receivedInvitations.length})</span>
          </h2>
          <div className="divide-y divide-slate-800 text-xs">
            {receivedInvitations.map((inv) => (
              <div key={inv.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-white">
                    Invited to join <span className="text-blue-400">{inv.workspaceName}</span>
                  </p>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Role: <strong>{inv.role}</strong> • Invited by {inv.invitedBy}
                  </p>
                </div>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => handleAcceptInvite(inv.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors shadow-sm"
                  >
                    Accept & Switch
                  </button>
                  <button
                    onClick={() => handleDeclineInvite(inv.id)}
                    className="px-3 py-1.5 rounded-lg border border-slate-850 text-slate-400 hover:bg-slate-800 transition-colors"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Workspaces Selector */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Users className="h-4 w-4 text-blue-500" />
          <span>Your Associated Workspaces</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {workspaces.map((ws) => (
            <div
              key={ws.id}
              onClick={() => switchOrganization(ws.name)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                user?.organization === ws.name
                  ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 ring-1 ring-blue-500"
                  : "border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-gray-900 dark:text-white truncate">{ws.name}</span>
                {user?.organization === ws.name && (
                  <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-slate-400 mt-2">
                <span>Plan: <strong className="text-gray-700 dark:text-slate-200">{ws.plan}</strong></span>
                <span className="px-2 py-0.5 rounded bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-slate-300 font-medium">
                  {ws.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Member Card */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <UserPlus className="h-4 w-4 text-blue-500" />
          <span>Invite Team Member to {user?.organization || "Workspace"}</span>
        </h2>

        {inviteSuccessMsg && (
          <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
            <Check className="h-4 w-4" />
            <span>{inviteSuccessMsg}</span>
          </div>
        )}

        <form onSubmit={handleInvite} className="flex flex-col sm:flex-row items-center gap-3 text-xs">
          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com"
            className="flex-1 w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white outline-none focus:border-blue-500"
            required
          />

          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as any)}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white font-medium"
          >
            <option value="Admin">Admin (Full Control)</option>
            <option value="Manager">Manager (Edit & Export)</option>
            <option value="Analyst">Analyst (Query & Insights)</option>
            <option value="Viewer">Viewer (Read-Only)</option>
          </select>

          <button
            type="submit"
            disabled={isSendingInvite}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{isSendingInvite ? "Sending..." : "Send Invite"}</span>
          </button>
        </form>
      </div>

      {/* Team Members List */}
      <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white">Active Team Members ({members.length})</h3>
          <span className="text-xs text-gray-400 font-mono">Row Level Isolation & Role Enforcement Active</span>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
          {members.map((mem) => (
            <div key={mem.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center border border-slate-700">
                  {mem.name.split(" ").map((n: string) => n[0]).join("")}
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">{mem.name}</p>
                  <p className="text-gray-400 dark:text-slate-500 text-[11px]">{mem.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <select
                  value={mem.role}
                  onChange={(e) => handleRoleChange(mem.id, e.target.value)}
                  disabled={mem.role === "Owner"}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-800 bg-slate-900 text-white cursor-pointer ${
                    mem.role === "Owner" ? "opacity-75 cursor-not-allowed" : ""
                  }`}
                >
                  <option value="Owner">Owner</option>
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Analyst">Analyst</option>
                  <option value="Viewer">Viewer</option>
                </select>

                <span className={`text-[11px] font-semibold ${mem.status === "Active" ? "text-emerald-500" : "text-amber-500"}`}>
                  {mem.status}
                </span>

                {mem.role !== "Owner" && (
                  <button
                    onClick={() => handleDeleteMember(mem.id)}
                    className="p-1 text-gray-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Workspace Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-slate-800 bg-slate-900 text-white space-y-4 shadow-2xl">
            <h3 className="text-base font-bold">Create New Workspace</h3>
            <p className="text-xs text-slate-400">Organize teams, datasets, and reports under a separate tenant organization.</p>

            <form onSubmit={handleCreateWorkspace} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1.5">Workspace Name</label>
                <input
                  type="text"
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  placeholder="e.g. Finance Analytics Unit"
                  className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:bg-slate-800 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
