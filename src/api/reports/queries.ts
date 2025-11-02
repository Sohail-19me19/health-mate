import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createHealthReportAction } from "./actions";
import { HealthReportInput } from "./dto";
import { HealthReport } from "@prisma/client";

export const useCreateHealthReport = () => {
  const queryClient = useQueryClient();

  return useMutation<HealthReport, Error, HealthReportInput>({
    mutationKey: ["create-health-report"],
    mutationFn: async (data) => createHealthReportAction(data),
    onSuccess: () => {
      // Invalidate and refetch reports list
      queryClient.invalidateQueries({ queryKey: ["get-health-reports"] });
    },
  });
};

export const useGetHealthReports = () =>
  useQuery<HealthReport[]>({
    queryKey: ["get-health-reports"],
    queryFn: async () => {
      const res = await fetch("/api/health-reports");
      if (!res.ok) throw new Error("Failed to fetch reports");
      return res.json();
    },
  });

export const useGetHealthReport = (id: string) =>
  useQuery<HealthReport>({
    queryKey: ["get-health-report", id],
    queryFn: async () => {
      const res = await fetch(`/api/health-reports/${id}`);
      if (!res.ok) throw new Error("Failed to fetch report");
      return res.json();
    },
    enabled: !!id,
  });