import { Link, useParams } from "wouter";
import { useGetAppointment, getGetAppointmentQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, CalendarDays, Clock, User, Phone, Stethoscope } from "lucide-react";

export default function Success() {
  const { id } = useParams<{ id: string }>();
  const appointmentId = parseInt(id ?? "0", 10);

  const { data: appointment, isLoading } = useGetAppointment(appointmentId, {
    query: { enabled: !!appointmentId, queryKey: getGetAppointmentQueryKey(appointmentId) },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/50 py-12">
        <div className="container max-w-xl">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-muted-foreground">Loading appointment details...</div>
            </div>
          ) : appointment ? (
            <div className="space-y-6">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">Appointment Confirmed!</h1>
                <p className="text-muted-foreground">
                  Your appointment has been successfully booked. Please arrive 10 minutes early.
                </p>
              </div>

              <Card className="shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b">
                    <span className="text-sm text-muted-foreground">Appointment ID</span>
                    <span data-testid="text-appointment-id" className="font-bold text-primary text-lg">
                      #{appointment.id}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <DetailRow icon={User} label="Patient Name" value={appointment.patientName} />
                    <DetailRow icon={Phone} label="Mobile Number" value={appointment.phone} />
                    <DetailRow icon={Stethoscope} label="Doctor" value={appointment.doctor} />
                    <DetailRow icon={CalendarDays} label="Date" value={formatDate(appointment.appointmentDate)} />
                    <DetailRow icon={Clock} label="Time" value={appointment.appointmentTime} />
                    <div className="flex items-center gap-3 pt-2 border-t">
                      <div className="text-sm text-muted-foreground">Status</div>
                      <span
                        data-testid="status-appointment"
                        className="ml-auto inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800 capitalize"
                      >
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/book">Book Another</Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Appointment not found.</p>
              <Button asChild className="mt-4">
                <Link href="/">Go Home</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.FC<{ className?: string }>, label: string, value: string | number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="ml-auto text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  } catch {
    return dateStr;
  }
}
