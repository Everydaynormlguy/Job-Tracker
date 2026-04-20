import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";

export const useJobs = () =>
  useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const { data } = await api.get("/jobs");
      return data;
    }
  });

export const useJobMutations = () => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["jobs"] });
    queryClient.invalidateQueries({ queryKey: ["analytics"] });
    queryClient.invalidateQueries({ queryKey: ["insights"] });
  };

  return {
    createJob: useMutation({
      mutationFn: async (payload) => (await api.post("/jobs", payload)).data,
      onSuccess: invalidate
    }),
    updateJob: useMutation({
      mutationFn: async ({ id, ...payload }) => (await api.patch(`/jobs/${id}`, payload)).data,
      onSuccess: invalidate
    }),
    deleteJob: useMutation({
      mutationFn: async (id) => api.delete(`/jobs/${id}`),
      onSuccess: invalidate
    })
  };
};

export const useAnalytics = () =>
  useQuery({
    queryKey: ["analytics"],
    queryFn: async () => (await api.get("/jobs/analytics")).data
  });

export const useInsights = () =>
  useQuery({
    queryKey: ["insights"],
    queryFn: async () => (await api.get("/jobs/insights")).data.insights
  });
