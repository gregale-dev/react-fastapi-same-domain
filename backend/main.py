from fastapi import FastAPI, Query
from pydantic import BaseModel

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
REVISION = "api-v1"


@app.get("/healthz")
def healthz():
    return {"status": "ok"}


@app.get("/api")
def api_root():
    return {"service": "fastapi"}


@app.get("/api/message")
def get_message(name: str = Query(default="Gregale", max_length=40)):
    return {"message": f"Hello, {name}, from FastAPI", "revision": REVISION}


class Echo(BaseModel):
    text: str


@app.post("/api/echo")
def echo(body: Echo):
    return {"text": body.text}
