import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function useAuth() {
  const context = useContext(AuthContext);
  return context;
}
