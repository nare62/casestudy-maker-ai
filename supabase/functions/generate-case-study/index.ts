// Supabase Edge Function. Store OPENAI_API_KEY as a Supabase secret; never put it in Vite.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts"
import OpenAI from "https://esm.sh/openai@4.77.0"
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" }
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors })
  try {
    const apiKey = Deno.env.get("OPENAI_API_KEY")
    if (!apiKey) return new Response(JSON.stringify({ error: "AI is not configured. Add OPENAI_API_KEY to Supabase secrets." }), { status: 503, headers: { ...cors, "Content-Type": "application/json" } })
    const input = await req.json()
    if (!input.topic?.trim()) return new Response(JSON.stringify({ error: "Topic is required." }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } })
    const client = new OpenAI({ apiKey })
    const prompt = `Create a detailed academic/professional case study. Return ONLY valid JSON: {"sections":[{"title":"...","content":"..."}]}. Topic: ${input.topic}. Subject: ${input.subject}. Academic level: ${input.level}. Target length: approximately ${input.pages} A4 pages. Writing style: ${input.style}. Additional instructions: ${input.instructions || "None"}. Student: ${input.student || "Not provided"}. College: ${input.college || "Not provided"}. Department: ${input.department || input.subject}. Include these sections as appropriate: Abstract, Introduction, Problem Statement, Objectives, detailed topic explanation with useful subheadings, Methodology/Working Principle, diagrams or flowchart descriptions using readable text/ASCII when helpful, applications and real-world examples, advantages and limitations, Results and Discussion, Conclusion, References. Adapt structure to the subject. Be specific and avoid repetition or fabricated measurements. Do not invent citations, URLs, paper titles or sources; in References clearly mark suggestions that need verification. Use clear, original content suitable for the stated level. Each section content must be plain text with line breaks where useful.`
    const completion = await client.chat.completions.create({ model: "gpt-4o-mini", temperature: 0.5, response_format: { type: "json_object" }, messages: [{ role: "system", content: "You are an expert academic case-study writing assistant. Be accurate, structured and transparent about uncertain claims." }, { role: "user", content: prompt }] })
    const result = JSON.parse(completion.choices[0].message.content || "{}")
    if (!Array.isArray(result.sections)) throw new Error("AI returned an invalid document structure.")
    return new Response(JSON.stringify(result), { headers: { ...cors, "Content-Type": "application/json" } })
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message || "Generation failed." }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } })
  }
})
