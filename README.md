📄 ResumeRAG — Resumé Search & Job Match

ResumeRAG is a lightweight system designed to help recruiters and organizations manage resumés efficiently. It allows uploading multiple resumés, parsing them into structured data, embedding for semantic search, answering recruiter queries with snippet evidence, and matching candidates against job descriptions with deterministic rankings.

🎯 Objectives

Enable bulk and single resumé uploads.

Provide search and filtering with pagination support.

Support semantic Q&A across resumés with snippet evidence.

Match candidates against job descriptions with evidence of skills and missing requirements.

Ensure privacy with PII redaction for non-recruiters.

🖥️ Must-Have Pages

/upload → Upload one or multiple resumés (supports ZIP bulk uploads).

/search → Search through all resumés with filters and pagination.

/jobs → Create and manage job descriptions.

/candidates/:id → View candidate details, parsed skills, and experiences.

🔗 Core API Endpoints
Resumés

POST /api/resumes → Upload resumés (single file or ZIP bulk upload).

GET /api/resumes?limit=&offset=&q= → List resumés with pagination and optional query filter.

GET /api/resumes/:id → Retrieve candidate details (PII redacted unless recruiter role).

Query (Ask)

POST /api/ask {query, k} → Ask questions like “Who has AWS experience?” and get structured answers with snippet evidence.

Jobs

POST /api/jobs → Create a new job description.

GET /api/jobs/:id → Retrieve job details.

Matching

POST /api/jobs/:id/match {top_n} → Match candidates to a specific job with:

Evidence of matched skills/experience.

Missing requirements for transparency.

✅ Constraints

Deterministic Rankings → Same input must always return the same order.

PII Redaction → Remove email, phone, and personal details unless recruiter role is verified.

ZIP Bulk Upload → System must handle multiple resumés in one compressed file.

Pagination → Must return consistent, accurate pages without overlaps or missing records.

Schema-Compliant Responses → Especially for /ask and /match.

🔍 Judge/Testing Criteria

At least 3 resumés uploaded and processed successfully.

/ask → Returns valid structured output with snippet evidence.

/match → Provides top candidates, with both matched and missing requirements clearly listed.

Pagination → Works correctly with limit & offset parameters.

⚙️ Suggested Technology Stack

Backend: Node.js / Express OR Python FastAPI

Database: PostgreSQL / MongoDB

Search & Embeddings: OpenAI / Cohere / Hugging Face

Resume Parsing: PDF/Docx parsing libraries or APIs like Affinda

Frontend: React / Next.js with Tailwind (optional)

📌 Workflow

Upload Resumés

Single PDF/DOCX or ZIP bulk upload.

Files parsed into structured JSON.

Search & Explore

Recruiters search across resumés.

Pagination ensures scalability.

Ask Questions

Semantic queries answered with snippet-level evidence.

Manage Jobs

Recruiters post job descriptions.

Each job is stored and retrievable by ID.

Match Candidates

Compare candidate embeddings with job requirements.

Return top matches, with strengths and gaps highlighted