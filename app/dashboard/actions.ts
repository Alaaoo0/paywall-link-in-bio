'use server'

import { createClient } from "@/app/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function addLink(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return { error: "Unauthorized" }

  const title = formData.get("title") as string
  const url = formData.get("url") as string
  const price = parseFloat(formData.get("price") as string) || 0
  const is_paywalled = formData.get("is_paywalled") === "on"

  const { error } = await supabase.from("links").insert({
    title,
    url,
    price,
    is_paywalled,
    user_id: user.id
  })

  if (error) return { error: error.message }
  
  revalidatePath("/dashboard")
  return { success: true }
}

export async function deleteLink(formData: FormData) {
  const supabase = await createClient()
  const id = formData.get("id") as string
  
  await supabase.from("links").delete().eq("id", id)
  revalidatePath("/dashboard")
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath("/")
}
