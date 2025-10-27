import { useState, useEffect } from "react";
import { AdminSettings } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Settings, Save } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";

export default function Admin() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<AdminSettings>({
    currentMonth: new Date().toISOString().slice(0, 7),
    employeeOfMonthMessage: "Congratulations to our top performers this month!",
  });

  useEffect(() => {
    const stored = localStorage.getItem("msbd_settings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleSaveSettings = () => {
    localStorage.setItem("msbd_settings", JSON.stringify(settings));
    toast({
      title: "Settings Saved",
      description: "Admin settings have been updated successfully",
    });
  };

  const handleResetAllData = () => {
    localStorage.removeItem("msbd_entries");
    localStorage.removeItem("msbd_settings");
    setSettings({
      currentMonth: new Date().toISOString().slice(0, 7),
      employeeOfMonthMessage: "Congratulations to our top performers this month!",
    });
    toast({
      title: "Data Reset",
      description: "All entries and settings have been cleared",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-foreground">Admin Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage application settings and data
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                <CardTitle>General Settings</CardTitle>
              </div>
              <CardDescription>Configure month and award messages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentMonth">Current Month for Awards</Label>
                <Input
                  id="currentMonth"
                  data-testid="input-current-month"
                  type="month"
                  value={settings.currentMonth}
                  onChange={(e) => setSettings({ ...settings, currentMonth: e.target.value })}
                  className="h-12"
                />
                <p className="text-xs text-muted-foreground">
                  Set the month for which Employee of the Month awards will be calculated
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Employee of the Month Message</Label>
                <Textarea
                  id="message"
                  data-testid="input-award-message"
                  value={settings.employeeOfMonthMessage}
                  onChange={(e) => setSettings({ ...settings, employeeOfMonthMessage: e.target.value })}
                  placeholder="Enter custom award message"
                  className="min-h-32 resize-none"
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Customize the message displayed on the rankings page
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {settings.employeeOfMonthMessage.length} characters
                  </span>
                </div>
              </div>

              <Button onClick={handleSaveSettings} className="w-full gap-2" data-testid="button-save-settings">
                <Save className="w-4 h-4" />
                Save Settings
              </Button>
            </CardContent>
          </Card>

          <Card className="border-destructive/50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-destructive" />
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
              </div>
              <CardDescription>Irreversible actions that affect all data</CardDescription>
            </CardHeader>
            <CardContent>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full gap-2" data-testid="button-reset-data">
                    <Trash2 className="w-4 h-4" />
                    Reset All Data
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete all performance
                      entries and reset settings to defaults.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleResetAllData}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      data-testid="button-confirm-reset"
                    >
                      Reset Everything
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
