from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Pipeline(BaseModel):
    nodes: list[Any]
    edges: list[Any]


def is_dag(nodes: list, edges: list) -> bool:
    """Return True if the graph formed by nodes/edges is a directed acyclic graph."""
    # Build adjacency list
    node_ids = {n["id"] for n in nodes}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}

    for edge in edges:
        src = edge.get("source")
        tgt = edge.get("target")
        if src in adj:
            adj[src].append(tgt)

    # DFS cycle detection (3-colour: 0=white, 1=grey, 2=black)
    colour: dict[str, int] = {nid: 0 for nid in node_ids}

    def dfs(node: str) -> bool:
        colour[node] = 1
        for nbr in adj.get(node, []):
            if nbr not in colour:
                continue
            if colour[nbr] == 1:
                return False  # back-edge → cycle
            if colour[nbr] == 0 and not dfs(nbr):
                return False
        colour[node] = 2
        return True

    for nid in node_ids:
        if colour[nid] == 0:
            if not dfs(nid):
                return False
    return True


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag = is_dag(pipeline.nodes, pipeline.edges)
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": dag}
