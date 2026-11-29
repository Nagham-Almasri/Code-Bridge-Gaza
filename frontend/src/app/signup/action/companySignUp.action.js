"use server";

import { success } from "zod";


export async function handleCompanySignup(formData) {
  try {
 
  const data = await fetch(`${process?.env?.API}company/add-company`, {
    method:'POST', 
    body: JSON.stringify(formData), 
    headers: {
          "Content-Type": "application/json",
        }
  })
  const payload = await data.json()

   
    if(payload?.message === 'Company created and is waiting for admin approval'){
    return {
        success: true,
        email: payload?.company.email,
        message : payload?.message
      };
    }
    else if (!data.ok){
        return {success :false ,message : payload?.message[0]} ;
    }

  } catch (error) {
  toast.error(error?.message)
  }
}
