import type { Section } from '../types'
type Inputs = { topic:string; subject:string; level:string; pages:number; style:string; instructions:string; student:string; college:string; department:string }
const demo = (v:Inputs):Section[] => {
 const topic = v.topic.trim()
 return [
  {id:crypto.randomUUID(),title:'Abstract',content:`This case study examines ${topic} in the context of ${v.subject}. It presents the background, key concepts, practical approach, applications and important considerations at the ${v.level} level. The discussion is written in ${v.style.toLowerCase()} language and is intended to support structured learning and further investigation.`},
  {id:crypto.randomUUID(),title:'Introduction',content:`${topic} is an important area of study within ${v.subject}. Understanding this topic helps learners connect theoretical foundations with practical situations. This case study introduces the core ideas, explains why the topic matters and outlines how it is applied in real-world settings.\n\nThe scope of this document is to provide a clear, organised explanation. Specific examples should be checked against current textbooks, standards and trusted subject references before academic submission.`},
  {id:crypto.randomUUID(),title:'Problem Statement',content:`Learners and practitioners need a clear understanding of ${topic}, including its purpose, operating principles, benefits and limitations. The central problem addressed in this case study is how the topic can be understood and applied effectively within ${v.subject}.`},
  {id:crypto.randomUUID(),title:'Objectives',content:`1. Explain the fundamental concepts of ${topic}.\n2. Identify its key components and working principles.\n3. Examine relevant methods, use cases and practical examples.\n4. Discuss advantages, limitations and implementation challenges.\n5. Summarise findings and suggest areas for further study.`},
  {id:crypto.randomUUID(),title:'Background and Detailed Explanation',content:`## Core concept\n${topic} can be studied by first defining its purpose and the problem it is intended to address. In ${v.subject}, the topic should be understood through its underlying principles, terminology and relationship to related concepts.\n\n## Key elements\nA complete analysis considers the inputs, processes, outputs, stakeholders and constraints involved. Each element contributes to the overall behaviour and effectiveness of the subject being studied.\n\n## Practical perspective\nIn a practical setting, the concept is applied within a defined environment. The design or selection of an approach should be based on requirements, available resources, safety, cost, reliability and measurable outcomes.`},
  {id:crypto.randomUUID(),title:'Methodology / Working Principle',content:`The study follows a descriptive case-study approach:\n1. Define the topic, scope and intended outcome.\n2. Identify the relevant concepts, components and requirements.\n3. Review trusted learning materials and practical examples.\n4. Explain the process in a logical sequence.\n5. Evaluate outcomes using suitable criteria.\n6. Record limitations and recommendations.\n\nA subject-specific implementation should include verified data, diagrams or calculations where appropriate.`},
  {id:crypto.randomUUID(),title:'Applications and Real-World Examples',content:`Applications of ${topic} depend on the specific domain and context. Examples may include educational laboratories, industrial processes, business operations, public services or everyday technologies. For a strong final submission, add one documented example from a credible organisation or published case and explain the context, solution and observed outcome.`},
  {id:crypto.randomUUID(),title:'Advantages and Limitations',content:`Advantages:\n• Builds a structured understanding of the topic.\n• Helps connect theory with practical applications.\n• Supports comparison, analysis and informed decisions.\n\nLimitations:\n• Results depend on the quality and currency of source information.\n• Real-world implementation may involve cost, skills and infrastructure constraints.\n• A general explanation may not capture every local or domain-specific condition.`},
  {id:crypto.randomUUID(),title:'Results and Discussion',content:`The analysis indicates that ${topic} should be evaluated against clearly defined objectives and context-specific requirements. The most useful outcome of the study is an organised understanding of the topic, its practical relevance and the factors that influence successful application.\n\nInsert verified measurements, observations, tables or calculations here if the case study is based on an actual experiment or project. Do not present illustrative examples as measured results.`},
  {id:crypto.randomUUID(),title:'Conclusion',content:`This case study introduced ${topic} within ${v.subject}, described its main concepts and outlined a practical method for examining it. The discussion highlighted potential applications, benefits and limitations. A deeper project can extend this work through verified data, practical implementation and comparison with established references.`},
  {id:crypto.randomUUID(),title:'References and Bibliography',content:`1. Prescribed ${v.subject} textbook and course materials (add author, title, edition and year).\n2. Relevant standards, technical documentation or official publications (add exact title, organisation and URL).\n3. Peer-reviewed articles relevant to ${topic} (add authors, journal, volume, pages and year).\n\nReference note: This demo draft does not claim to have verified or consulted these sources. Replace this list with sources you have actually read and cite them consistently.`}
 ]
}
export async function generateCaseStudy(v:Inputs):Promise<{sections:Section[];demo:boolean}> {
 const base = import.meta.env.VITE_SUPABASE_URL as string | undefined
 const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
 if (base && anon && !base.includes('YOUR_PROJECT') && !anon.includes('YOUR_')) {
  try {
   const { data: { session } } = await (await import('./supabase')).supabase!.auth.getSession()
   const response = await fetch(`${base}/functions/v1/generate-case-study`, {
    method:'POST', headers:{'Content-Type':'application/json','apikey':anon,'Authorization':`Bearer ${session?.access_token || anon}`},
    body:JSON.stringify(v)
   })
   if (!response.ok) throw new Error(await response.text())
   const data = await response.json()
   if (Array.isArray(data.sections) && data.sections.length) return {sections:data.sections.map((s: any)=>({...s,id:crypto.randomUUID()})),demo:false}
  } catch (e) { console.warn('AI generation unavailable; using demo content.',e) }
 }
 return {sections:demo(v),demo:true}
}
