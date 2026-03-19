import {redirect} from "react-router-dom";
import type {Role} from "../lib/types.ts";

//TODO: change depending on how data is stored in local storage
const getCurrentRole: () => (Role | null) = () => {
  const raw = localStorage.getItem("role");
  if(raw === "admin" || raw === "manager" || raw === "viewer") {
    return raw;
  }
  return null;
}

export const requireRole = (allow: Role[]) => {
  return () => {
    const role = getCurrentRole();
    if(!role) throw redirect("/");
    if(!allow.includes(role)) throw redirect("/");
    return null;
  }
}