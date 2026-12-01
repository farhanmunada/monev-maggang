"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { calculateTelemetry } from "@/lib/telemetry";

import BentoGreeting from "@/components/dashboard/BentoGreeting";
import WeekStrip from "@/components/dashboard/WeekStrip";
import BentoTelemetry from "@/components/dashboard/BentoTelemetry";
import RecentLogsWidget from "@/components/dashboard/RecentLogsWidget";
import ActiveTasksWidget from "@/components/dashboard/ActiveTasksWidget";

export default function Dashboard() {
  const [telemetry, setTelemetry] = useState(null);
  const [allLogs, setAllLogs] = useState([]);
  const [recentLogs, setRecentLogs] = useState([]);
  const [activeTasks, setActiveTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [logsRes, tasksRes] = await Promise.all([
        supabase
          .from("daily_logs")
          .select("id, date, attendance, learning, obstacle, activities ( * )")
          .order("date", { ascending: false }),
        supabase
          .from("notes")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (logsRes.error) throw logsRes.error;
      if (tasksRes.error) throw tasksRes.error;

      const logs = logsRes.data || [];
      const notes = tasksRes.data || [];

      const tel = calculateTelemetry(logs, notes);
      setTelemetry(tel);
      setAllLogs(logs);

      setRecentLogs(logs.slice(0, 3));
      const tasks = notes.filter((n) => n.type === "task" && n.status !== "done").slice(0, 3);
      setActiveTasks(tasks);
    } catch (error) {
      console.error("Error fetching dashboard telemetry:", error);
      toast.error("Gagal memuat data metrik dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCompleteTask = async (id) => {
    try {
      setActiveTasks((prev) => prev.filter((t) => t.id !== id));
      const { error } = await supabase
        .from("notes")
        .update({ status: "done" })
        .eq("id", id);

      if (error) throw error;
      toast.success("Task ditandai selesai");
      fetchDashboardData();
    } catch (error) {
      console.error("Error completing task:", error);
      toast.error("Gagal memperbarui status task");
      fetchDashboardData();
    }
  };

  return (
    <div className="space-y-5 pb-28 md:pb-16">
      {/* Row 1: Asymmetric Bento Hero (7 cols) + Week Strip & Attendance (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7">
          <BentoGreeting telemetry={telemetry} />
        </div>
        <div className="lg:col-span-5">
          <WeekStrip logs={allLogs} telemetry={telemetry} />
        </div>
      </div>

      {/* Row 2: Activity Highlight 3D (4 cols) + Recent Logs (4 cols) + Active Tasks (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-4">
          <BentoTelemetry telemetry={telemetry} />
        </div>
        <div className="lg:col-span-4">
          <RecentLogsWidget logs={recentLogs} loading={loading} />
        </div>
        <div className="lg:col-span-4">
          <ActiveTasksWidget
            tasks={activeTasks}
            loading={loading}
            telemetry={telemetry}
            onCompleteTask={handleCompleteTask}
          />
        </div>
      </div>
    </div>
  );
}
