'use server'

import { createClient } from "@/app/lib/supabase/server"
import { redirect } from "next/navigation"

export async function subscribeWithEmail(formData: FormData) {
  const supabase = await createClient()
  const email = formData.get("email") as string
  const creatorId = formData.get("creatorId") as string
  const actualUrl = formData.get("actualUrl") as string

  if (!email || !creatorId) return { error: "Missing fields" }

  const { error } = await supabase.from("subscribers").insert({
    creator_id: creatorId,
    email: email,
    status: "active"
  })

  if (error) return { error: error.message }

  // بعد ما يحفظ الإيميل، بنحوله عالصفحة العامة عشان يفتح اللينك
  redirect(`/success?url=${encodeURIComponent(actualUrl)}`)
}
