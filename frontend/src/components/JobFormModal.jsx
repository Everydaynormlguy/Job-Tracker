import { useEffect, useState } from "react";
import { useResumes } from "../hooks/useResumes.js";
import { Button } from "./ui/Button.jsx";
import { Input, Label, Select, Textarea } from "./ui/Field.jsx";
import { Modal } from "./ui/Modal.jsx";

const emptyForm = {
  company: "",
  role: "",
  status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  notes: "",
  resumeId: ""
};

export const JobFormModal = ({ open, onClose, job, onSubmit, isPending }) => {
  const { data: resumes = [] } = useResumes();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (job) {
      setForm({
        company: job.company || "",
        role: job.role || "",
        status: job.status || "Applied",
        appliedDate: job.appliedDate ? job.appliedDate.slice(0, 10) : emptyForm.appliedDate,
        notes: job.notes || "",
        resumeId: job.resumeId?._id || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [job, open]);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, resumeId: form.resumeId || null });
  };

  return (
    <Modal title={job ? "Edit application" : "Add application"} open={open} onClose={onClose}>
      <form className="grid gap-4" onSubmit={submit}>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Company</Label>
            <Input value={form.company} onChange={update("company")} placeholder="Acme Corp" required />
          </div>
          <div>
            <Label>Role</Label>
            <Input value={form.role} onChange={update("role")} placeholder="Frontend Engineer" required />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <Label>Status</Label>
            <Select value={form.status} onChange={update("status")}>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </Select>
          </div>
          <div>
            <Label>Applied date</Label>
            <Input type="date" value={form.appliedDate} onChange={update("appliedDate")} />
          </div>
          <div>
            <Label>Resume</Label>
            <Select value={form.resumeId} onChange={update("resumeId")}>
              <option value="">No resume</option>
              {resumes.map((resume) => (
                <option key={resume._id} value={resume._id}>
                  {resume.versionName}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div>
          <Label>Notes</Label>
          <Textarea value={form.notes} onChange={update("notes")} placeholder="Recruiter, salary range, next step..." />
        </div>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={isPending}>{isPending ? "Saving..." : "Save application"}</Button>
        </div>
      </form>
    </Modal>
  );
};
