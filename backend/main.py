from fastapi import FastAPI

app = FastAPI(title="Microservice compteur")

counter = 0


@app.get("/counter")
def get_counter():
    return {"value": counter}


@app.post("/counter/increment")
def increment():
    global counter
    counter += 1
    return {"value": counter}


@app.post("/counter/decrement")
def decrement():
    global counter
    counter -= 1
    return {"value": counter}