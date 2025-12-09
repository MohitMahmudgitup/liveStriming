import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllAgency, getAllAgencyList, updateAgencyStatus } from "../api/api";
import { toast } from "react-toastify";

export const useGetAgency = () => {
  return useQuery({
    queryKey: ["agencies"],
    queryFn: getAllAgency,
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useGetAllAgency = () => {
  return useQuery({
    queryKey: ["agencies-list"],
    queryFn: getAllAgencyList,
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpdateAgency = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
      reason,
      acceptedBy,
    }: {
      id: string;
      status: "accept" | "reject";
      reason: string;
      acceptedBy: string;
    }) => updateAgencyStatus(id, status, reason,acceptedBy),

    onSuccess: () => {
      toast.success("Status updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["agencies"] });
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });
};
