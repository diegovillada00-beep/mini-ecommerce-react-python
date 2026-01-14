from fastapi import FastAPI
from database import engine, SessionLocal
from models import Base, Product, Cart
import json
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.get("/products")
def get_products():
    db = SessionLocal()
    products = db.query(Product).all()

    if not products:
        demo = [
            Product(name="Camiseta", price=50),
            Product(name="Zapatos", price=120),
            Product(name="Gorra", price=30),
        ]
        db.add_all(demo)
        db.commit()
        products = db.query(Product).all()

    return products

@app.post("/cart")
def save_cart(cart: dict):
    db = SessionLocal()
    new_cart = Cart(data=json.dumps(cart))
    db.add(new_cart)
    db.commit()

    return {"message": "Carrito guardado correctamente"}