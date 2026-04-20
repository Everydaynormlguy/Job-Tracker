import { FileUp, Trash2 } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Input, Label } from "../components/ui/Field.jsx";
import { useResumeMutations, useResumes } from "../hooks/useResumes.js";
import { formatDate } from "../lib/utils.js";

export const Resumes = () => {
  const { data: resumes = [] } = useResumes();
  const { uploadResume, deleteResume } = useResumeMutations();
  const [versionName, setVersionName] = useState("");
  const [file, setFile] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    if (!file) return;
    await uploadResume.mutateAsync({ versionName: versionName || file.name, file });
    setVersionName("");
    setFile(null);
    event.target.reset();
  };

  return (
    <>
      <PageHeader
        eyebrow="Documents"
        title="Resume Manager"
        description="Upload resume versions and attach them to applications to learn which one performs best."
      />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-xl font-semibold">Upload a resume</h2>
          <form className="mt-5 grid gap-4" onSubmit={submit}>
            <div>
              <Label>Version name</Label>
              <Input value={versionName} onChange={(event) => setVersionName(event.target.value)} placeholder="Frontend v2" />
            </div>
            <div>
              <Label>File</Label>
              <Input type="file" accept=".pdf,.doc,.docx" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            </div>
            <Button disabled={uploadResume.isPending || !file}>
              <FileUp size={18} />
              {uploadResume.isPending ? "Uploading..." : "Upload resume"}
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Resume versions</h2>
          <div className="mt-5 grid gap-3">
            {resumes.length ? (
              resumes.map((resume) => (
                <div key={resume._id} className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <a className="truncate font-semibold text-teal-100" href={resume.fileUrl} target="_blank" rel="noreferrer">
                      {resume.versionName}
                    </a>
                    <p className="text-sm text-white/52">{resume.originalName} - {formatDate(resume.createdAt)}</p>
                  </div>
                  <Button variant="ghost" className="text-rose-100" onClick={() => deleteResume.mutate(resume._id)}>
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-white/15 p-6 text-white/55">No resumes uploaded yet.</p>
            )}
          </div>
        </Card>
      </div>
    </>
  );
};
