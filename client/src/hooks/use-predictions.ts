import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useHistory() {
  return useQuery({
    queryKey: [api.predictions.history.path],
    queryFn: async () => {
      const res = await fetch(api.predictions.history.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.predictions.history.responses[200].parse(await res.json());
    },
  });
}

export function useAnalytics() {
  return useQuery({
    queryKey: [api.predictions.analytics.path],
    queryFn: async () => {
      const res = await fetch(api.predictions.analytics.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch analytics");
      return api.predictions.analytics.responses[200].parse(await res.json());
    },
  });
}

export function usePredict() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (text: string) => {
      const payload = api.predictions.detect.input.parse({ text });
      const res = await fetch(api.predictions.detect.path, {
        method: api.predictions.detect.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to analyze text");
      }
      
      return api.predictions.detect.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.predictions.history.path] });
      queryClient.invalidateQueries({ queryKey: [api.predictions.analytics.path] });
    },
    onError: (error: Error) => {
      toast({ title: "Analysis Error", description: error.message, variant: "destructive" });
    },
  });
}
