import { toast } from "react-toastify";
import type { IFormInput } from "../Components/Form/AddUserForm";
import api from "../Interceptor/interceptor";

export const createAdmins = async (data: IFormInput) => {
  try {
    const res = await api.post("/auth/registration/new/admin/Account", data);
    return res.data;
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
      toast.error(error.message || "Fetch To Create Admin Account");
    }
  }
};


export const getAllAgency = async () => {
  const res = await api.get("/agency/all");  
  return res.data.data;
};
export const getAllAgencyList = async () => {
  const res = await api.get("/agency");  
  return res.data.data;
};


export const updateAgencyStatus = async (id: string, status: "accept" | "reject", reason:string, acceptedBy:string) => {
    const res = await api.patch(`/agency/update-status/${id}/${status}`,{ reason, acceptedBy});
    return res.data;
};