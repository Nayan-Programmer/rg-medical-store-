import { useState } from "react";
import { useLocation } from "wouter";
import {
  useListAppointments,
  getListAppointmentsQueryKey,
  useUpdateAppointmentStatus,
  useGetAdminStats,
  getGetAdminStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { removeAuthToken, removeAuthUser } from "@/lib/auth";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  CalendarDays, Search, LogOut, CheckCircle, XCircle, Clock, Users, Activity, TrendingUp
} from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

const PIE_COLORS = ["hsl(185 85% 25%)", "hsl(195 75% 35%)", "hsl(165 60% 45%)", "hsl(0 84% 60%)"];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDoctor, setFilterDoctor] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  const params = {
    ...(filterStatus !== "all" ? { status: filterStatus } : {}),
    ...(filterDoctor !== "all" ? { doctor: filterDoctor } : {}),
    ...(filterDate ? { date: filterDate } : {}),
    ...(search ? { search } : {}),
  };

  const { data: appointments, isLoading } = useListAppointments(params, {
    query: { queryKey: getListAppointmentsQueryKey(params) },
  });

  const { data: stats } = useGetAdminStats({
    query: { queryKey: getGetAdminStatsQueryKey() },
  });

  const updateStatus = useUpdateAppointmentStatus();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate(
      { id, data: { status } },
      {
        onSuccess: () => {
          toast({ title: "Status updated", description: `Appointment marked as ${status}` });
          queryClient.invalidateQueries({ queryKey: getListAppointmentsQueryKey(params) });
          queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
        },
        onError: () => {
          toast({ title: "Update failed", variant: "destructive" });
        },
      }
    );
  };

  const handleLogout = () => {
    removeAuthToken();
    removeAuthUser();
    setLocation("/login");
  };

  const pieData = stats ? [
    { name: "Pending", value: stats.pendingCount },
    { name: "Accepted", value: stats.acceptedCount },
    { name: "Completed", value: stats.completedCount },
    { name: "Rejected", value: stats.rejectedCount },
  ].filter(d => d.value > 0) : [];

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <p className="font-semibold text-sm text-foreground">Admin Dashboard</p>
              <p className="text-xs text-muted-foreground">RG Medicare Centre</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout-admin">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <div className="container py-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <StatCard label="Total" value={stats?.totalAppointments ?? 0} icon={Users} color="text-primary" />
          <StatCard label="Today" value={stats?.todayCount ?? 0} icon={CalendarDays} color="text-blue-600" />
          <StatCard label="Pending" value={stats?.pendingCount ?? 0} icon={Clock} color="text-yellow-600" />
          <StatCard label="Accepted" value={stats?.acceptedCount ?? 0} icon={TrendingUp} color="text-blue-500" />
          <StatCard label="Completed" value={stats?.completedCount ?? 0} icon={CheckCircle} color="text-green-600" />
          <StatCard label="Rejected" value={stats?.rejectedCount ?? 0} icon={XCircle} color="text-red-500" />
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Monthly Trend */}
          {stats?.monthlyTrend && stats.monthlyTrend.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Monthly Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={stats.monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(185 85% 25%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {/* Status Breakdown */}
          {pieData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                      {pieData.map((_entry, index) => (
                        <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Doctor Breakdown */}
        {stats?.doctorBreakdown && stats.doctorBreakdown.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {stats.doctorBreakdown.map((d) => (
              <Card key={d.doctor}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary h-9 w-9 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-sm">{d.doctor}</span>
                  </div>
                  <span className="text-2xl font-bold text-primary">{d.count}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  data-testid="input-admin-search"
                  className="pl-9"
                  placeholder="Search by patient name or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={filterDoctor} onValueChange={setFilterDoctor}>
                <SelectTrigger data-testid="select-filter-doctor" className="w-full sm:w-52">
                  <SelectValue placeholder="All Doctors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  <SelectItem value="Dr. Himani Agrawal">Dr. Himani Agrawal</SelectItem>
                  <SelectItem value="Dr. Ankit Gupta">Dr. Ankit Gupta</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger data-testid="select-filter-admin-status" className="w-full sm:w-40">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Input
                data-testid="input-admin-filter-date"
                type="date"
                className="w-full sm:w-44"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
              {(filterStatus !== "all" || filterDoctor !== "all" || filterDate || search) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterDoctor("all");
                    setFilterDate("");
                    setSearch("");
                  }}
                >
                  Clear All
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              All Appointments
              {appointments && (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({appointments.length} records)
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 text-center text-muted-foreground">Loading appointments...</div>
            ) : !appointments?.length ? (
              <div className="p-6 text-center text-muted-foreground">No appointments found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">#</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Patient</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Doctor</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date & Time</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Phone</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Symptoms</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt) => (
                      <tr key={appt.id} data-testid={`row-admin-appt-${appt.id}`} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-muted-foreground text-xs">{appt.id}</td>
                        <td className="px-4 py-3 font-medium">{appt.patientName}</td>
                        <td className="px-4 py-3 text-muted-foreground text-xs">{appt.doctor}</td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-xs">{formatDate(appt.appointmentDate)}</div>
                          <div className="text-xs text-muted-foreground">{appt.appointmentTime}</div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-xs">{appt.phone}</td>
                        <td className="px-4 py-3 text-muted-foreground text-xs max-w-[150px] truncate">{appt.symptoms}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_COLORS[appt.status] ?? ""}`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            {appt.status === "pending" && (
                              <>
                                <Button
                                  data-testid={`button-admin-accept-${appt.id}`}
                                  size="sm"
                                  variant="outline"
                                  className="h-6 px-2 text-xs border-green-300 text-green-700 hover:bg-green-50"
                                  onClick={() => handleStatusChange(appt.id, "accepted")}
                                  disabled={updateStatus.isPending}
                                >
                                  Accept
                                </Button>
                                <Button
                                  data-testid={`button-admin-reject-${appt.id}`}
                                  size="sm"
                                  variant="outline"
                                  className="h-6 px-2 text-xs border-red-300 text-red-700 hover:bg-red-50"
                                  onClick={() => handleStatusChange(appt.id, "rejected")}
                                  disabled={updateStatus.isPending}
                                >
                                  Reject
                                </Button>
                              </>
                            )}
                            {appt.status === "accepted" && (
                              <Button
                                data-testid={`button-admin-complete-${appt.id}`}
                                size="sm"
                                variant="outline"
                                className="h-6 px-2 text-xs border-primary text-primary hover:bg-primary/10"
                                onClick={() => handleStatusChange(appt.id, "completed")}
                                disabled={updateStatus.isPending}
                              >
                                Done
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.FC<{ className?: string }>; color: string }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`bg-muted h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${color}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    });
  } catch {
    return dateStr;
  }
}
