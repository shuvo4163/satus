import { useState, useEffect } from "react";
import { PerformanceEntry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Plus, Download, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import EditableTable from "@/components/EditableTable";
import DashboardHeader from "@/components/DashboardHeader";
import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
  const [entries, setEntries] = useState<PerformanceEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { hasPermission } = useAuth();

  // Load entries from localStorage on mount
  useEffect(() => {
    const loadEntries = () => {
      try {
        const stored = localStorage.getItem("msbd_entries");
        if (stored) {
          setEntries(JSON.parse(stored));
        }
      } catch (error) {
        console.error("Failed to load entries:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadEntries();
  }, []);

  const handleAddEntry = () => {
    const newEntry: PerformanceEntry = {
      id: crypto.randomUUID(),
      link: "",
      title: "",
      views: undefined,
      reach: undefined,
      engagement: undefined,
      voiceArtist: "",
      scriptWriter: "",
      videoEditor: "",
      topicSelector: "",
      mojoReporter: "",
      jelaReporter: "",
      photoCard: "",
      seo: "",
      websiteNews: "",
      createdAt: new Date().toISOString(),
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem("msbd_entries", JSON.stringify(updatedEntries));
    
    toast({
      title: "Entry Added",
      description: "New performance entry has been created",
    });
  };

  const handleUpdateEntry = (id: string, updates: Partial<PerformanceEntry>) => {
    const updatedEntries = entries.map((entry) =>
      entry.id === id ? { ...entry, ...updates } : entry
    );
    setEntries(updatedEntries);
    localStorage.setItem("msbd_entries", JSON.stringify(updatedEntries));
  };

  const handleDeleteEntry = (id: string) => {
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem("msbd_entries", JSON.stringify(updatedEntries));
    
    toast({
      title: "Entry Deleted",
      description: "Performance entry has been removed",
    });
  };

  const handleExportToExcel = async () => {
    try {
      const { exportToExcel } = await import("@/lib/exportToExcel");
      exportToExcel(entries);
      toast({
        title: "Export Successful",
        description: "Excel file has been downloaded",
      });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Failed",
        description: "Could not generate Excel file",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="max-w-screen-2xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Performance Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Track and manage team performance metrics
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleExportToExcel}
              variant="outline"
              className="gap-2"
              data-testid="button-export"
            >
              <Download className="w-4 h-4" />
              Export to Excel
            </Button>
            <Button onClick={handleAddEntry} className="gap-2" data-testid="button-add-entry">
              <Plus className="w-4 h-4" />
              Add New Entry
            </Button>
          </div>
        </div>

        <EditableTable
          entries={entries}
          onUpdateEntry={handleUpdateEntry}
          onDeleteEntry={handleDeleteEntry}
          canDelete={hasPermission("delete")}
        />
      </div>
    </div>
  );
}
