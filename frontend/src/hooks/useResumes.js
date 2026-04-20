import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";

export const useResumes = () =>
  useQuery({
    queryKey: ["resumes"],
    queryFn: async () => (await api.get("/resumes")).data
  });

export const useResumeMutations = () => {
  const queryClient = useQueryClient();

  return {
    uploadResume: useMutation({
      mutationFn: async ({ versionName, file }) => {
        const formData = new FormData();
        formData.append("versionName", versionName);
        formData.append("resume", file);
        return (await api.post("/resumes", formData)).data;
      },
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ["resumes"] })
    }),
    deleteResume: useMutation({
      mutationFn: async (id) => api.delete(`/resumes/${id}`),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["resumes"] });
        queryClient.invalidateQueries({ queryKey: ["jobs"] });
      }
    })
  };
};
