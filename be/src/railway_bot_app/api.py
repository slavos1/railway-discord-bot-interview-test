from __future__ import annotations

from datetime import datetime
from typing import Any

from fastapi import APIRouter, FastAPI, WebSocket, WebSocketDisconnect
from loguru import logger
from pydantic import BaseModel

MAX_ITEMS = 999

app = FastAPI()
api_router = APIRouter(prefix="/api")


class Message(BaseModel):
    id: int
    ts: datetime | str
    content: str | Any | None
    author: str | None = None
    is_human: bool = True


class Ok(BaseModel):
    status: str = "ok"
    count: int


items: list[Message] = []
connections: set[WebSocket] = set()


@api_router.get("/items")
async def _get_messages() -> list[Message]:
    return items


@api_router.post("/item")
async def _add_message(item: Message) -> Ok:
    items.append(item)
    del items[:-MAX_ITEMS]
    logger.info("putting new item {}; #connections={}", item, len(connections))
    payload = item.model_dump(mode="json")
    for connection in tuple(connections):
        try:
            await connection.send_json(payload)
        except WebSocketDisconnect:
            connections.discard(connection)
    return Ok(count=len(items))


@api_router.websocket("/ws")
async def _websocket_endpoint(ws: WebSocket):
    await ws.accept()
    connections.add(ws)

    try:
        while True:
            await ws.receive_text()
    except WebSocketDisconnect:
        pass
    finally:
        connections.discard(ws)


app.include_router(api_router)
