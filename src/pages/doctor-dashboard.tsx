import { useState } from "react";
import { useLocation } from "wouter";
import {
  useListAppointments,
  getListAppointmentsQueryKey,
  useUpdateAppointmentStatus,
  useGetDoctorStats,
  getGetDoctorStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { getAuthUser, removeAuthToken, removeAuthUser } from "@/lib/auth";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  CalendarDays, Search, LogOut, CheckCircle, XCircle, Clock, Users, Activity
} from "lucide-react";

interface DoctorDashboardProps {
  doctorName?: string;
}

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

export default function DoctorDashboard({ doctorName }: DoctorDashboardProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const user = getAuthUser();

  const resolvedDoctor = doctorName ?? user?.doctorName ?? "";

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  const params = {
    doctor: resolvedDoctor,
    ...(filterStatus !== "all" ? { status: filterStatus } : {}),
    ...(filterDate ? { date: filterDate } : {}),
    ...(search ? { search } : {}),
  };

  const { data: appointments, isLoading } = useListAppointments(params, {
    query: { queryKey: getListAppointmentsQueryKey(params) },
  });

  const { data: stats } = useGetDoctorStats(
    { doctor: resolvedDoctor },
    { query: { queryKey: getGetDoctorStatsQueryKey({ doctor: resolvedDoctor }) } }
  );

  const updateStatus = useUpdateAppointmentStatus();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate(
      { id, data: { status } },
      {
        onSuccess: () => {
          toast({ title: "Status updated", description: `Appointment marked as ${status}` });
          queryClient.invalidateQueries({ queryKey: getListAppointmentsQueryKey(params) });
          queryClient.invalidateQueries({ queryKey: getGetDoctorStatsQueryKey({ doctor: resolvedDoctor }) });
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
              <p className="font-semibold text-sm text-foreground">{resolvedDoctor}</p>
              <p className="text-xs text-muted-foreground">Doctor Dashboard</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <div className="container py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Today" value={stats?.todayCount ?? 0} icon={CalendarDays} color="text-primary" />
          <StatCard label="Total" value={stats?.totalAppointments ?? 0} icon={Users} color="text-blue-600" />
          <StatCard label="Pending" value={stats?.pendingCount ?? 0} icon={Clock} color="text-yellow-600" />
          <StatCard label="Completed" value={stats?.completedCount ?? 0} icon={CheckCircle} color="text-green-600" />
        </div>

        {/* Monthly Chart */}
        {stats?.monthlyTrend && stats.monthlyTrend.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Monthly Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={stats.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(185 85% 25%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  data-testid="input-search"
                  className="pl-9"
                  placeholder="Search patient name or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger data-testid="select-filter-status" className="w-full sm:w-40">
                  <SelectValue placeholder="Filter status" />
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
                data-testid="input-filter-date"
                type="date"
                className="w-full sm:w-44"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
              {(filterStatus !== "all" || filterDate || search) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setFilterStatus("all"); setFilterDate(""); setSearch(""); }}
                >
                  Clear
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Appointments
              {appointments && (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({appointments.length} total)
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
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Patient</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Age/Gender</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Phone</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date & Time</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Symptoms</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt) => (
                      <tr key={appt.id} data-testid={`row-appointment-${appt.id}`} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 font-medium">{appt.patientName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{appt.age} / {appt.gender}</td>
                        <td className="px-4 py-3 text-muted-foreground">{appt.phone}</td>
                        <td className="px-4 py-3">
                          <div className="font-medium">{formatDate(appt.appointmentDate)}</div>
                          <div className="text-xs text-muted-foreground">{appt.appointmentTime}</div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{appt.symptoms}</td>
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
                                  data-testid={`button-accept-${appt.id}`}
                                  size="sm"
                                  variant="outline"
                                  className="h-7 px-2 text-xs border-green-300 text-green-700 hover:bg-green-50"
                                  onClick={() => handleStatusChange(appt.id, "accepted")}
                                  disabled={updateStatus.isPending}
                                >
                                  <CheckCircle className="h-3 w-3 mr-1" /> Accept
                                </Button>
                                <Button
                                  data-testid={`button-reject-${appt.id}`}
                                  size="sm"
                                  variant="outline"
                                  className="h-7 px-2 text-xs border-red-300 text-red-700 hover:bg-red-50"
                                  onClick={() => handleStatusChange(appt.id, "rejected")}
                                  disabled={updateStatus.isPending}
                                >
                                  <XCircle className="h-3 w-3 mr-1" /> Reject
                                </Button>
                              </>
                            )}
                            {appt.status === "accepted" && (
                              <Button
                                data-testid={`button-complete-${appt.id}`}
                                size="sm"
                                variant="outline"
                                className="h-7 px-2 text-xs border-primary text-primary hover:bg-primary/10"
                                onClick={() => handleStatusChange(appt.id, "completed")}
                                disabled={updateStatus.isPending}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" /> Complete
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
        <div className={`bg-muted h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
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
