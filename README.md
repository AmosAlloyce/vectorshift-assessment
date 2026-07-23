<div align="center">

# VectorShift Pipeline Builder

**A visual drag-and-drop pipeline editor with live DAG analysis**

[![Frontend](https://img.shields.io/badge/Frontend-React%2018-61dafb?style=flat-square&logo=react)](https://reactflow.dev)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com)

[**→ Open Live App**](https://vectorshift-assessment-o7zl.vercel.app)

</div>

---

## What is this?

A browser-based pipeline builder where you drag nodes onto a canvas, wire them together, and submit the graph to a backend that tells you how many nodes and edges you have — and whether the pipeline is a valid **Directed Acyclic Graph (DAG)**.

Built as the VectorShift Frontend Technical Assessment.

---

## Using the App

### 1. Drag a node onto the canvas

The toolbar at the top contains **9 node types**. Click and drag any of them onto the dark canvas.

| Node | What it represents |
|---|---|
| **Input** | Data entering the pipeline (text or file) |
| **Output** | Final result of the pipeline |
| **LLM** | A language model call (GPT-4o, Claude, etc.) |
| **Text** | A text template with dynamic variables |
| **Filter** | Routes data through pass / fail paths |
| **Transform** | Applies an operation (uppercase, reverse, parse JSON…) |
| **Merge** | Combines two streams into one |
| **API Call** | Makes an HTTP request |
| **Conditional** | Branches on a true / false condition |

### 2. Connect nodes

Hover over a node — colored dots appear on its edges. **Drag from a dot on one node to a dot on another** to create a connection (edge).

- Dots on the **right** side = outputs (sources)
- Dots on the **left** side = inputs (targets)

### 3. Edit node fields

Click inside any node to edit its fields — names, types, model selectors, URLs, and conditions are all editable directly on the canvas.

### 4. Use variables in the Text node

In a **Text** node, type `{{variableName}}` anywhere in the text field. A new input handle will appear on the left side of the node automatically — one per unique variable name. You can then wire other nodes into those handles.

> Example: typing `Summarise {{document}} in {{language}}` creates two handles: `document` and `language`.

### 5. Submit the pipeline

Click **Submit Pipeline** at the bottom. The graph is sent to the backend, which responds with an alert showing:

```
Pipeline Analysis
─────────────────
Nodes:  4
Edges:  3
Is DAG: ✅ Yes
```

A pipeline is a **DAG** when there are no cycles — i.e. data flows in one direction with no loops. If you connect nodes in a circle, `Is DAG` will show ❌ No.

---

## Project Structure

```
vectorshift-assessment/
├── frontend/                  # React app
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js    # Shared node abstraction
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── llmNode.js
│   │   │   ├── textNode.js    # Dynamic resize + {{variable}} handles
│   │   │   ├── filterNode.js
│   │   │   ├── transformNode.js
│   │   │   ├── mergeNode.js
│   │   │   ├── apiNode.js
│   │   │   └── conditionalNode.js
│   │   ├── ui.js              # ReactFlow canvas
│   │   ├── toolbar.js         # Draggable node palette
│   │   ├── submit.js          # Backend integration
│   │   ├── store.js           # Zustand state
│   │   └── index.css          # Full dark-mode design system
│   └── vercel.json
│
└── backend/                   # Python / FastAPI
    ├── main.py                # /pipelines/parse endpoint + DAG check
    ├── requirements.txt
    └── vercel.json
```

---

## Running Locally

**Backend**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend** (separate terminal)
```bash
cd frontend
npm install
npm start
# Opens http://localhost:3000
# Talks to http://localhost:8000 by default
```

---

## How the DAG check works

The backend receives the full node and edge list as JSON and runs a **3-colour depth-first search**:

- Every node starts **white** (unvisited)
- When DFS enters a node it turns **grey** (in progress)
- When DFS finishes a node it turns **black** (done)

If DFS ever reaches a **grey** node, it found a back-edge — a cycle — so the graph is **not** a DAG. Otherwise it is.

```python
# core of is_dag() in backend/main.py
def dfs(node):
    colour[node] = 1          # grey
    for neighbour in adj[node]:
        if colour[neighbour] == 1:
            return False      # cycle found
        if colour[neighbour] == 0:
            if not dfs(neighbour):
                return False
    colour[node] = 2          # black
    return True
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 18 |
| Graph canvas | ReactFlow 11 |
| State management | Zustand |
| Backend | FastAPI + Pydantic |
| Serverless adapter | Mangum |
| Deployment | Vercel (frontend + backend) |

---

<div align="center">
  <sub>VectorShift Frontend Technical Assessment — AmosAlloyce</sub>
</div>
