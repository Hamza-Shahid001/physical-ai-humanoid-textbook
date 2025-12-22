# Implementation Specification: Physical AI & Humanoid Robotics

## Repository Structure
```
repo-root/
├─ specs/
│  ├─ sp.constitution.md
│  ├─ sp.specify.md
│  ├─ sp.clearify.md
│  ├─ sp.plan.md
│  ├─ sp.tasks.md
│  └─ sp.implement.md
├─ book/
│  ├─ intro/
│  ├─ chapter-1/
│  ├─ chapter-2/
│  ├─ chapter-3/
│  ├─ chapter-4/
│  ├─ chapter-5/
│  └─ chapter-6/
├─ docusaurus/
│  ├─ docs/
│  ├─ sidebars.js
│  └─ docusaurus.config.js
├─ rag/
│  ├─ ingestion/
│  ├─ indexing/
│  ├─ api/
│  └─ schemas/
└─ deployment/
   ├─ github-pages/
   └─ service-config/
```

## Docusaurus Implementation Flow
- Initialize documentation structure aligned with chapter hierarchy
- Map each chapter and subchapter to a documentation page
- Configure navigation and versioning rules
- Integrate static assets and cross-references
- Validate documentation build output

## Spec → Markdown → Deployment Pipeline
```
Specifications
     ↓
Chapter Markdown Authoring
     ↓
Docusaurus Content Assembly
     ↓
Static Site Build
     ↓
GitHub Pages Deployment
```
- Specifications act as source-of-truth constraints
- Markdown content must conform to scope and terminology specs
- Deployment pipeline produces immutable static artifacts

## RAG System Architecture
```
User Query
   ↓
Frontend Chat UI
   ↓
FastAPI Gateway
   ↓
Query Router / Guardrails
   ↓
Vector Retrieval (Qdrant)
   ↓
Context Assembly
   ↓
OpenAI Agent
   ↓
Constrained Response
```

## FastAPI + OpenAI Agents Flow
- FastAPI exposes a single conversational endpoint
- Incoming queries are validated against scope rules
- Retrieved context is injected into the agent prompt
- Agent generates responses strictly from retrieved content
- Responses are returned with references to source sections

## Qdrant + Neon Data Responsibilities
### Qdrant
- Store vector embeddings of book content
- Support semantic similarity search
- Maintain metadata for chapters, sections, and weeks

### Neon
- Store structured metadata and ingestion state
- Track document versions and indexing status
- Persist conversation session metadata

## “Answer from Selection Only” Mode
- Responses are limited to retrieved content segments
- No external knowledge augmentation is permitted
- If no relevant content is retrieved, the system responds with insufficiency notice
- Mode is enforced at the query routing and prompt construction layers

## Security & Rate-Limiting Considerations
- Enforce API authentication for chatbot access
- Apply rate limits per user or session
- Sanitize user inputs before processing
- Log query activity for monitoring and auditing

## Evaluation & Success Criteria
- Complete coverage of all planned chapters and subchapters
- Successful static deployment of the documentation site
- Chatbot responses remain within book scope
- Accurate retrieval of relevant sections for queries
- Stable performance under expected query load

