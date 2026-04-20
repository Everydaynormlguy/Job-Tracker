import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Input, Label, Select } from "../components/ui/Field.jsx";
import { useJobs } from "../hooks/useJobs.js";
import { useReminderMutations, useReminders } from "../hooks/useReminders.js";
import { formatDate } from "../lib/utils.js";

export const Reminders = () => {
  const { data: jobs = [] } = useJobs();
  const { data: reminders = [] } = useReminders();
  const { createReminder, deleteReminder } = useReminderMutations();
  const [form, setForm] = useState({
    jobId: "",
    date: "",
    type: "Follow up"
  });

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    await createReminder.mutateAsync(form);
    setForm({ jobId: "", date: "", type: "Follow up" });
  };

  return (
    <>
      <PageHeader
        eyebrow="Momentum"
        title="Reminders"
        description="Schedule follow-ups, prep blocks, and post-interview thank-you notes."
      />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-xl font-semibold">Add reminder</h2>
          <form className="mt-5 grid gap-4" onSubmit={submit}>
            <div>
              <Label>Application</Label>
              <Select value={form.jobId} onChange={update("jobId")} required>
                <option value="">Choose a job</option>
                {jobs.map((job) => (
                  <option key={job._id} value={job._id}>
                    {job.company} - {job.role}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Type</Label>
              <Select value={form.type} onChange={update("type")}>
                <option>Follow up</option>
                <option>Interview prep</option>
                <option>Send thank you</option>
                <option>Custom</option>
              </Select>
            </div>
            <div>
              <Label>Date and time</Label>
              <Input type="datetime-local" value={form.date} onChange={update("date")} required />
            </div>
            <Button disabled={createReminder.isPending || !jobs.length}>
              <Plus size={18} />
              Save reminder
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Upcoming</h2>
          <div className="mt-5 grid gap-3">
            {reminders.length ? (
              reminders.map((reminder) => (
                <div key={reminder._id} className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold">{reminder.type}</p>
                    <p className="text-sm text-white/52">
                      {reminder.jobId?.company} - {reminder.jobId?.role} - {formatDate(reminder.date)}
                    </p>
                    {reminder.sentAt ? <p className="mt-1 text-xs text-teal-100">Triggered</p> : null}
                  </div>
                  <Button variant="ghost" className="text-rose-100" onClick={() => deleteReminder.mutate(reminder._id)}>
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-white/15 p-6 text-white/55">No reminders yet.</p>
            )}
          </div>
        </Card>
      </div>
    </>
  );
};
