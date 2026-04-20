import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";

export const useReminders = () =>
  useQuery({
    queryKey: ["reminders"],
    queryFn: async () => (await api.get("/reminders")).data
  });

export const useReminderMutations = () => {
  const queryClient = useQueryClient();

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["reminders"] });

  return {
    createReminder: useMutation({
      mutationFn: async (payload) => (await api.post("/reminders", payload)).data,
      onSuccess: invalidate
    }),
    updateReminder: useMutation({
      mutationFn: async ({ id, ...payload }) => (await api.patch(`/reminders/${id}`, payload)).data,
      onSuccess: invalidate
    }),
    deleteReminder: useMutation({
      mutationFn: async (id) => api.delete(`/reminders/${id}`),
      onSuccess: invalidate
    })
  };
};
